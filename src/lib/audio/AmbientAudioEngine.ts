import {
  createNoiseBuffer,
  createReverbImpulse,
  type ChannelBuildContext,
  type NoiseKind,
} from './buffers'
import {
  buildAmbientChannel,
  buildBinauralChannel,
  buildBrownNoiseChannel,
  buildCafeChannel,
  buildFurinChannel,
  buildTrainChannel,
  buildWhiteNoiseChannel,
} from './musicChannels'
import {
  buildCricketsChannel,
  buildFireChannel,
  buildOceanChannel,
  buildRainChannel,
  buildStreamChannel,
  buildThunderChannel,
  buildWindChannel,
} from './natureChannels'
import { SOUND_CHANNELS, type SoundChannelId, type SoundMix } from './types'

interface ActiveChannelNodes {
  gain: GainNode
  stop: () => void
}

const CHANNEL_BUILDERS: Record<SoundChannelId, (ctx: ChannelBuildContext) => void> = {
  rain: buildRainChannel,
  thunder: buildThunderChannel,
  ocean: buildOceanChannel,
  stream: buildStreamChannel,
  wind: buildWindChannel,
  fire: buildFireChannel,
  crickets: buildCricketsChannel,
  furin: buildFurinChannel,
  cafe: buildCafeChannel,
  train: buildTrainChannel,
  brown: buildBrownNoiseChannel,
  white: buildWhiteNoiseChannel,
  ambient: buildAmbientChannel,
  binaural: buildBinauralChannel,
}

export class AmbientAudioEngine {
  private ctx: AudioContext | null = null
  private masterGain: GainNode | null = null
  private compressor: DynamicsCompressorNode | null = null
  private reverbNode: ConvolverNode | null = null
  private channels = new Map<SoundChannelId, ActiveChannelNodes>()
  private buffers = new Map<NoiseKind, AudioBuffer>()
  private activeLevels: Partial<Record<SoundChannelId, number>> = {}
  private playing = false

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      this.ctx = new AudioCtx()

      this.compressor = this.ctx.createDynamicsCompressor()
      this.compressor.threshold.value = -14
      this.compressor.knee.value = 18
      this.compressor.ratio.value = 3.5
      this.compressor.attack.value = 0.015
      this.compressor.release.value = 0.25

      this.masterGain = this.ctx.createGain()
      this.masterGain.gain.value = 0.75

      this.reverbNode = this.ctx.createConvolver()
      this.reverbNode.buffer = createReverbImpulse(this.ctx)
      const reverbReturn = this.ctx.createGain()
      reverbReturn.gain.value = 0.85
      this.reverbNode.connect(reverbReturn)
      reverbReturn.connect(this.compressor)

      this.compressor.connect(this.masterGain)
      this.masterGain.connect(this.ctx.destination)
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume()
    }
    return this.ctx
  }

  private getBuffer(type: NoiseKind): AudioBuffer {
    const ctx = this.ensureContext()
    const cached = this.buffers.get(type)
    if (cached) return cached
    const buf = createNoiseBuffer(ctx, type, 7)
    this.buffers.set(type, buf)
    return buf
  }

  private isChannelAudible(id: SoundChannelId): boolean {
    return this.playing && (this.activeLevels[id] ?? 0) > 0.01
  }

  private startChannel(id: SoundChannelId): ActiveChannelNodes {
    const ctx = this.ensureContext()
    const channelGain = ctx.createGain()
    channelGain.gain.setValueAtTime(0.0001, ctx.currentTime)
    channelGain.connect(this.compressor!)

    const stoppers: (() => void)[] = []

    const panNode = (pan: number, dest: AudioNode): AudioNode => {
      if (typeof ctx.createStereoPanner === 'function') {
        const p = ctx.createStereoPanner()
        p.pan.value = Math.max(-1, Math.min(1, pan))
        p.connect(dest)
        return p
      }
      return dest
    }

    const buildCtx: ChannelBuildContext = {
      ctx,
      channelGain,
      getBuffer: (type) => this.getBuffer(type),
      panNode,
      sendToReverb: (source, amount) => {
        if (!this.reverbNode || amount <= 0) return
        const send = ctx.createGain()
        send.gain.value = amount
        source.connect(send)
        send.connect(this.reverbNode)
      },
      createPanPool: (dest, pans = [-0.75, -0.38, 0, 0.38, 0.75]) => {
        const nodes = pans.map((p) => panNode(p, dest))
        stoppers.push(() => {
          nodes.forEach((n) => {
            if (n !== dest) {
              try {
                n.disconnect()
              } catch {
                // Ignore
              }
            }
          })
        })
        return {
          random: () => nodes[Math.floor(Math.random() * nodes.length)],
          at: (idx) => nodes[Math.max(0, Math.min(nodes.length - 1, idx))],
        }
      },
      loopNoise: (type, playbackRate = 1) => {
        const src = ctx.createBufferSource()
        src.buffer = this.getBuffer(type)
        src.loop = true
        src.playbackRate.value = playbackRate
        src.start(ctx.currentTime, Math.random() * 5)
        stoppers.push(() => {
          try {
            src.stop()
            src.disconnect()
          } catch {
            // Ignore
          }
        })
        return src
      },
      startOsc: (type, freq, detune = 0) => {
        const osc = ctx.createOscillator()
        osc.type = type
        osc.frequency.value = freq
        osc.detune.value = detune
        osc.start()
        stoppers.push(() => {
          try {
            osc.stop()
            osc.disconnect()
          } catch {
            // Ignore
          }
        })
        return osc
      },
      scheduleLoop: (fn, minMs, maxMs, initialDelayMs = 300) => {
        let disposed = false
        let timerId = 0
        const run = () => {
          if (disposed) return
          if (this.isChannelAudible(id) && document.visibilityState !== 'hidden') {
            fn()
          }
          timerId = window.setTimeout(run, minMs + Math.random() * (maxMs - minMs))
        }
        timerId = window.setTimeout(run, initialDelayMs)
        stoppers.push(() => {
          disposed = true
          window.clearTimeout(timerId)
        })
      },
    }

    CHANNEL_BUILDERS[id](buildCtx)

    const node: ActiveChannelNodes = {
      gain: channelGain,
      stop: () => {
        stoppers.forEach((fn) => fn())
        try {
          channelGain.disconnect()
        } catch {
          // Ignore
        }
      },
    }
    this.channels.set(id, node)
    return node
  }

  public setMasterVolume(volume: number): void {
    if (!this.ctx || !this.masterGain) return
    this.masterGain.gain.setTargetAtTime(
      Math.max(0, Math.min(1, volume)),
      this.ctx.currentTime,
      0.06,
    )
  }

  public syncMix(mix: SoundMix, isPlaying: boolean, masterVolume: number): void {
    this.playing = isPlaying
    this.activeLevels = { ...mix }

    const hasAnyActive =
      isPlaying && SOUND_CHANNELS.some((ch) => (mix[ch.id] ?? 0) > 0.01)

    if (!hasAnyActive) {
      if (this.ctx && this.masterGain) {
        const now = this.ctx.currentTime
        this.channels.forEach((ch) => {
          ch.gain.gain.cancelScheduledValues(now)
          ch.gain.gain.setTargetAtTime(0.0001, now, 0.08)
        })
      }
      return
    }

    const ctx = this.ensureContext()
    this.setMasterVolume(masterVolume)
    const now = ctx.currentTime

    for (const { id } of SOUND_CHANNELS) {
      const targetVol = Math.max(0, Math.min(1, mix[id] ?? 0))
      const existing = this.channels.get(id)

      if (targetVol > 0.01) {
        const ch = existing ?? this.startChannel(id)
        ch.gain.gain.cancelScheduledValues(now)
        ch.gain.gain.setTargetAtTime(targetVol * 0.78, now, 0.12)
      } else if (existing) {
        existing.gain.gain.cancelScheduledValues(now)
        existing.gain.gain.setTargetAtTime(0.0001, now, 0.1)
      }
    }
  }

  public playChime(): void {
    const ctx = this.ensureContext()
    const now = ctx.currentTime
    const chimeBus = ctx.createGain()
    chimeBus.gain.value = 1.0
    chimeBus.connect(this.compressor!)
    const reverbSend = ctx.createGain()
    reverbSend.gain.value = 0.55
    chimeBus.connect(reverbSend)
    reverbSend.connect(this.reverbNode!)

    const notes = [523.25, 659.25, 1046.5]
    notes.forEach((freq, idx) => {
      const t = now + idx * 0.16
      ;[
        { ratio: 1, amp: 0.15 / (idx + 1), decay: 2.8 },
        { ratio: 2.76, amp: 0.035 / (idx + 1), decay: 1.2 },
      ].forEach((p) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'sine'
        osc.frequency.setValueAtTime(freq * p.ratio, t)
        gain.gain.setValueAtTime(0.0001, t)
        gain.gain.linearRampToValueAtTime(p.amp, t + 0.018)
        gain.gain.exponentialRampToValueAtTime(0.0001, t + p.decay)
        osc.connect(gain)
        gain.connect(chimeBus)
        osc.onended = () => gain.disconnect()
        osc.start(t)
        osc.stop(t + p.decay + 0.1)
      })
    })

    window.setTimeout(() => {
      try {
        chimeBus.disconnect()
        reverbSend.disconnect()
      } catch {
        // Ignore
      }
    }, 3600)
  }

  public dispose(): void {
    this.playing = false
    this.channels.forEach((ch) => ch.stop())
    this.channels.clear()
    if (this.ctx) {
      void this.ctx.close()
      this.ctx = null
      this.masterGain = null
      this.compressor = null
      this.reverbNode = null
    }
  }
}
