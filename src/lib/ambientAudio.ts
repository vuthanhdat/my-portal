import type { SceneTheme } from './themes'

export type SoundChannelId =
  | 'rain'
  | 'thunder'
  | 'ocean'
  | 'stream'
  | 'wind'
  | 'fire'
  | 'furin'
  | 'crickets'
  | 'cafe'
  | 'train'
  | 'brown'
  | 'white'
  | 'ambient'
  | 'binaural'

export interface SoundChannelMeta {
  id: SoundChannelId
  label: string
  hint: string
}

export const SOUND_CHANNELS: SoundChannelMeta[] = [
  { id: 'rain', label: 'Mưa rơi', hint: 'Mưa rào êm kèm tiếng hạt mưa rơi tách tách' },
  { id: 'thunder', label: 'Sấm xa', hint: 'Tiếng sấm rền vang vọng nhiều tầng từ xa' },
  { id: 'ocean', label: 'Sóng biển', hint: 'Sóng vỗ bờ trào bọt và rút êm tự nhiên' },
  { id: 'stream', label: 'Suối chảy', hint: 'Dòng nước róc rách qua khe đá' },
  { id: 'wind', label: 'Gió nhẹ', hint: 'Gió thoảng tự nhiên và tiếng lá xào xạc' },
  { id: 'fire', label: 'Lửa trại', hint: 'Lửa bập bùng ấm áp và củi nổ tí tách' },
  { id: 'furin', label: 'Chuông gió', hint: 'Chuông gió thủy tinh Fūrin ngân vang' },
  { id: 'crickets', label: 'Dế đêm hè', hint: 'Dế chuông Suzumushi ngân dài trong đêm' },
  { id: 'cafe', label: 'Quán cà phê', hint: 'Jazz Kissaten Nhật: Rhodes êm, đĩa than & tách sứ' },
  { id: 'train', label: 'Tàu điện đêm', hint: 'Nhịp tàu Densha gatan-goton êm dịu' },
  { id: 'brown', label: 'Brown noise', hint: 'Âm trầm nhung sâu lắng giúp tập trung' },
  { id: 'white', label: 'White noise', hint: 'Âm nền sáng mịn, lọc chống mỏi tai' },
  { id: 'ambient', label: 'Ambient pad', hint: 'Hòa âm không gian stereo sâu & thư giãn' },
  { id: 'binaural', label: 'Sóng Alpha', hint: 'Sóng não 10Hz tập trung sâu (đeo tai nghe)' },
]

export type SoundMix = Record<SoundChannelId, number>

export const EMPTY_SOUND_MIX: SoundMix = {
  rain: 0,
  thunder: 0,
  ocean: 0,
  stream: 0,
  wind: 0,
  fire: 0,
  furin: 0,
  crickets: 0,
  cafe: 0,
  train: 0,
  brown: 0,
  white: 0,
  ambient: 0,
  binaural: 0,
}

export function getThemePresetMix(scene: SceneTheme): SoundMix {
  switch (scene) {
    case 'rain':
      return { ...EMPTY_SOUND_MIX, rain: 0.65, thunder: 0.38, brown: 0.18 }
    case 'summer':
      return { ...EMPTY_SOUND_MIX, ocean: 0.62, wind: 0.25, furin: 0.32 }
    case 'kyoto':
      return { ...EMPTY_SOUND_MIX, crickets: 0.45, stream: 0.38, furin: 0.3 }
    case 'fuji':
      return { ...EMPTY_SOUND_MIX, wind: 0.36, stream: 0.42, furin: 0.34 }
    case 'sakura':
      return { ...EMPTY_SOUND_MIX, wind: 0.34, furin: 0.44, ambient: 0.32 }
    case 'anime-sky':
      return { ...EMPTY_SOUND_MIX, train: 0.48, wind: 0.26, ambient: 0.32 }
    case 'hanabi':
      return { ...EMPTY_SOUND_MIX, crickets: 0.42, ocean: 0.42, wind: 0.22 }
    case 'saturn':
      return { ...EMPTY_SOUND_MIX, ambient: 0.52, wind: 0.26, brown: 0.2 }
    case 'cosmos':
    case 'aurora':
    case 'cyber':
      return { ...EMPTY_SOUND_MIX, ambient: 0.54, binaural: 0.34, brown: 0.22 }
    case 'tet':
    case 'tet-night':
      return { ...EMPTY_SOUND_MIX, fire: 0.52, crickets: 0.28, ambient: 0.26 }
    case 'sunset':
      return { ...EMPTY_SOUND_MIX, ocean: 0.46, cafe: 0.4, wind: 0.2 }
    case 'manga':
      return { ...EMPTY_SOUND_MIX, cafe: 0.58, rain: 0.34 }
    case 'paper':
    default:
      return { ...EMPTY_SOUND_MIX, cafe: 0.54, rain: 0.36 }
  }
}

interface ActiveChannelNodes {
  gain: GainNode
  stop: () => void
}

function createNoiseBuffer(
  ctx: AudioContext,
  type: 'white' | 'pink' | 'brown',
  seconds = 7,
): AudioBuffer {
  const sampleRate = ctx.sampleRate
  const length = Math.floor(sampleRate * seconds)
  const buffer = ctx.createBuffer(2, length, sampleRate)

  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch)
    if (type === 'white') {
      for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.38
      }
    } else if (type === 'pink') {
      let b0 = 0
      let b1 = 0
      let b2 = 0
      let b3 = 0
      let b4 = 0
      let b5 = 0
      let b6 = 0
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1
        b0 = 0.99886 * b0 + white * 0.0555179
        b1 = 0.99332 * b1 + white * 0.0750759
        b2 = 0.969 * b2 + white * 0.153852
        b3 = 0.8665 * b3 + white * 0.3104856
        b4 = 0.55 * b4 + white * 0.5329522
        b5 = -0.7616 * b5 - white * 0.016898
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.058
        b6 = white * 0.115926
      }
    } else {
      let lastOut = 0
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1
        lastOut = (lastOut + 0.02 * white) / 1.02
        data[i] = lastOut * 2.1
      }
    }

    // Crossfade loop boundary (last 2048 samples) to eliminate any seam click
    const fadeLen = Math.min(2048, Math.floor(length / 8))
    for (let i = 0; i < fadeLen; i++) {
      const t = i / fadeLen
      const endIdx = length - fadeLen + i
      data[endIdx] = data[endIdx] * (1 - t) + data[i] * t
    }
  }

  return buffer
}

/**
 * Generates a natural stereo acoustic space impulse response (1.9s warm damped hall)
 * so chimes, jazz chords, thunder, water droplets, and crickets sit in real air.
 */
function createReverbImpulse(ctx: AudioContext): AudioBuffer {
  const sampleRate = ctx.sampleRate
  const duration = 1.9
  const length = Math.floor(sampleRate * duration)
  const impulse = ctx.createBuffer(2, length, sampleRate)

  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch)
    let lp = 0
    for (let i = 0; i < length; i++) {
      const t = i / length
      const white = Math.random() * 2 - 1
      // Progressive high-frequency air absorption over time
      const damp = 0.22 + 0.65 * (1 - t)
      lp = lp + damp * (white - lp)
      // Pre-delay + smooth exponential decay
      const env = Math.pow(1 - t, 2.8) * (i < sampleRate * 0.012 ? i / (sampleRate * 0.012) : 1)
      data[i] = lp * env * 0.48
    }
  }
  return impulse
}

export class AmbientAudioEngine {
  private ctx: AudioContext | null = null
  private masterGain: GainNode | null = null
  private compressor: DynamicsCompressorNode | null = null
  private reverbNode: ConvolverNode | null = null
  private channels = new Map<SoundChannelId, ActiveChannelNodes>()
  private buffers = new Map<string, AudioBuffer>()
  private activeLevels: Partial<Record<SoundChannelId, number>> = {}
  private playing = false

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      this.ctx = new AudioCtx()

      // Smooth glue compressor to keep multi-channel mixes clear & distortion-free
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

  private getBuffer(type: 'white' | 'pink' | 'brown'): AudioBuffer {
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

  private panNode(ctx: AudioContext, pan: number, dest: AudioNode): AudioNode {
    if (typeof ctx.createStereoPanner === 'function') {
      const p = ctx.createStereoPanner()
      p.pan.value = Math.max(-1, Math.min(1, pan))
      p.connect(dest)
      return p
    }
    return dest
  }

  private sendToReverb(source: AudioNode, amount: number): void {
    if (!this.ctx || !this.reverbNode || amount <= 0) return
    const send = this.ctx.createGain()
    send.gain.value = amount
    source.connect(send)
    send.connect(this.reverbNode)
  }

  private startChannel(id: SoundChannelId): ActiveChannelNodes {
    const ctx = this.ensureContext()
    const channelGain = ctx.createGain()
    channelGain.gain.setValueAtTime(0.0001, ctx.currentTime)
    channelGain.connect(this.compressor!)

    const stoppers: (() => void)[] = []

    const createPanPool = (dest: AudioNode, pans = [-0.75, -0.38, 0, 0.38, 0.75]) => {
      const nodes = pans.map((p) => this.panNode(ctx, p, dest))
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
        at: (idx: number) => nodes[Math.max(0, Math.min(nodes.length - 1, idx))],
      }
    }

    const loopNoise = (type: 'white' | 'pink' | 'brown', playbackRate = 1) => {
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
    }

    const startOsc = (type: OscillatorType, freq: number, detune = 0) => {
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
    }

    const scheduleLoop = (
      fn: () => void,
      minMs: number,
      maxMs: number,
      initialDelayMs = 300,
    ) => {
      let disposed = false
      let timerId = 0
      const run = () => {
        if (disposed) return
        if (this.isChannelAudible(id) && document.visibilityState !== 'hidden') {
          fn()
        }
        const nextMs = minMs + Math.random() * (maxMs - minMs)
        timerId = window.setTimeout(run, nextMs)
      }
      timerId = window.setTimeout(run, initialDelayMs)
      stoppers.push(() => {
        disposed = true
        window.clearTimeout(timerId)
      })
    }

    if (id === 'white') {
      // Silky studio pink-tilted white noise: clear & airy without ear fatigue
      const pinkLayer = loopNoise('pink')
      const whiteLayer = loopNoise('white')

      const whiteLp = ctx.createBiquadFilter()
      whiteLp.type = 'lowpass'
      whiteLp.frequency.value = 6200
      const whiteHp = ctx.createBiquadFilter()
      whiteHp.type = 'highpass'
      whiteHp.frequency.value = 180
      const whiteGain = ctx.createGain()
      whiteGain.gain.value = 0.24

      const pinkGain = ctx.createGain()
      pinkGain.gain.value = 0.68

      pinkLayer.connect(pinkGain)
      pinkGain.connect(channelGain)

      whiteLayer.connect(whiteHp)
      whiteHp.connect(whiteLp)
      whiteLp.connect(whiteGain)
      whiteGain.connect(channelGain)
    } else if (id === 'brown') {
      // Velvet contoured Brown Noise (removes sub-45Hz speaker boom, keeps deep warmth)
      const src = loopNoise('brown')
      const hp = ctx.createBiquadFilter()
      hp.type = 'highpass'
      hp.frequency.value = 48
      const lp = ctx.createBiquadFilter()
      lp.type = 'lowpass'
      lp.frequency.value = 480
      const warmth = ctx.createBiquadFilter()
      warmth.type = 'peaking'
      warmth.frequency.value = 135
      warmth.Q.value = 0.8
      warmth.gain.value = 3.5

      src.connect(hp)
      hp.connect(warmth)
      warmth.connect(lp)
      lp.connect(channelGain)
    } else if (id === 'rain') {
      // 3-layer realistic rainfall:
      // 1) Steady rain canopy (warm mid wash, no mud)
      const canopy = loopNoise('pink')
      const canopyHp = ctx.createBiquadFilter()
      canopyHp.type = 'highpass'
      canopyHp.frequency.value = 260
      const canopyLp = ctx.createBiquadFilter()
      canopyLp.type = 'lowpass'
      canopyLp.frequency.value = 2200
      const canopyGain = ctx.createGain()
      canopyGain.gain.value = 0.62
      canopy.connect(canopyHp)
      canopyHp.connect(canopyLp)
      canopyLp.connect(canopyGain)
      canopyGain.connect(channelGain)

      // 2) Fine mist / roof air texture
      const mist = loopNoise('pink', 1.08)
      const mistBp = ctx.createBiquadFilter()
      mistBp.type = 'bandpass'
      mistBp.frequency.value = 3100
      mistBp.Q.value = 0.85
      const mistGain = ctx.createGain()
      mistGain.gain.value = 0.22
      mist.connect(mistBp)
      mistBp.connect(mistGain)
      mistGain.connect(channelGain)

      // 3) Distinct close raindrops pattering on leaves/eaves in stereo
      const dropBus = ctx.createGain()
      dropBus.gain.value = 0.9
      dropBus.connect(channelGain)
      this.sendToReverb(dropBus, 0.22)
      const dropPans = createPanPool(dropBus)

      scheduleLoop(
        () => {
          const now = ctx.currentTime
          const drops = 1 + Math.floor(Math.random() * 3)
          for (let d = 0; d < drops; d++) {
            const t = now + Math.random() * 0.14
            const src = ctx.createBufferSource()
            src.buffer = this.getBuffer('white')
            const bp = ctx.createBiquadFilter()
            bp.type = 'bandpass'
            bp.frequency.setValueAtTime(1400 + Math.random() * 2400, t)
            bp.Q.value = 4.5 + Math.random() * 5

            const env = ctx.createGain()
            const amp = 0.035 + Math.random() * 0.065
            env.gain.setValueAtTime(0.0001, t)
            env.gain.linearRampToValueAtTime(amp, t + 0.003)
            env.gain.exponentialRampToValueAtTime(0.0001, t + 0.026 + Math.random() * 0.02)

            src.connect(bp)
            bp.connect(env)
            env.connect(dropPans.random())
            src.onended = () => {
              env.disconnect()
              bp.disconnect()
            }
            src.start(t, Math.random() * 4)
            src.stop(t + 0.06)
          }
        },
        75,
        160,
        100,
      )
    } else if (id === 'thunder') {
      // Multi-peal rolling distant thunder with stereo echo & reverb
      const thunderBus = ctx.createGain()
      thunderBus.gain.value = 1.0
      thunderBus.connect(channelGain)
      this.sendToReverb(thunderBus, 0.55)
      const thunderPans = createPanPool(thunderBus)

      const triggerThunder = () => {
        const now = ctx.currentTime
        const panned = thunderPans.random()

        // Sub-peals rolling across 4.5–6.5 seconds
        const pealCount = 2 + Math.floor(Math.random() * 2)
        for (let p = 0; p < pealCount; p++) {
          const offset = p * (0.55 + Math.random() * 0.85)
          const start = now + offset
          const dur = 3.2 + Math.random() * 2.2

          const src = ctx.createBufferSource()
          src.buffer = this.getBuffer('brown')
          src.loop = true

          const lp = ctx.createBiquadFilter()
          lp.type = 'lowpass'
          const startFreq = p === 0 ? 240 + Math.random() * 120 : 140 + Math.random() * 70
          lp.frequency.setValueAtTime(startFreq, start)
          lp.frequency.exponentialRampToValueAtTime(46, start + dur)

          const env = ctx.createGain()
          const peak = (p === 0 ? 0.85 : 0.52) * (0.75 + Math.random() * 0.35)
          env.gain.setValueAtTime(0.0001, start)
          env.gain.linearRampToValueAtTime(peak, start + 0.12 + p * 0.22)
          env.gain.exponentialRampToValueAtTime(peak * 0.35, start + dur * 0.45)
          env.gain.exponentialRampToValueAtTime(0.0001, start + dur)

          src.connect(lp)
          lp.connect(env)
          env.connect(panned)
          src.onended = () => {
            env.disconnect()
            lp.disconnect()
          }
          src.start(start, Math.random() * 4)
          src.stop(start + dur + 0.1)
        }
      }
      scheduleLoop(triggerThunder, 8000, 15500, 700)
    } else if (id === 'ocean') {
      // Realistic shoreline: deep ocean swell + stereo breaking waves & receding foam
      const deep = loopNoise('brown')
      const deepLp = ctx.createBiquadFilter()
      deepLp.type = 'lowpass'
      deepLp.frequency.value = 190
      const deepGain = ctx.createGain()
      deepGain.gain.value = 0.45
      deep.connect(deepLp)
      deepLp.connect(deepGain)
      deepGain.connect(channelGain)

      // Dual stereo wave generators slightly out of phase for wide 3D beach feel
      const waveConfigs = [
        { pan: -0.45, rate: 0.095, baseFreq: 480, sweep: 780 },
        { pan: 0.45, rate: 0.118, baseFreq: 540, sweep: 860 },
      ]
      waveConfigs.forEach((cfg, idx) => {
        const src = loopNoise('pink', 0.96 + idx * 0.06)
        const lp = ctx.createBiquadFilter()
        lp.type = 'lowpass'
        lp.frequency.value = cfg.baseFreq
        lp.Q.value = 0.6

        const surfGain = ctx.createGain()
        surfGain.gain.value = 0.32

        const lfo = startOsc('sine', cfg.rate)
        const ampDepth = ctx.createGain()
        ampDepth.gain.value = 0.24
        const freqDepth = ctx.createGain()
        freqDepth.gain.value = cfg.sweep

        lfo.connect(ampDepth)
        ampDepth.connect(surfGain.gain)
        lfo.connect(freqDepth)
        freqDepth.connect(lp.frequency)

        const target = this.panNode(ctx, cfg.pan, channelGain)
        src.connect(lp)
        lp.connect(surfGain)
        surfGain.connect(target)
      })
    } else if (id === 'stream') {
      // Mountain brook: dual rippling water bands + realistic resonant noise droplets
      const flowA = loopNoise('pink')
      const bpA = ctx.createBiquadFilter()
      bpA.type = 'bandpass'
      bpA.frequency.value = 620
      bpA.Q.value = 1.4
      const lfoA = startOsc('sine', 0.28)
      const depthA = ctx.createGain()
      depthA.gain.value = 170
      lfoA.connect(depthA)
      depthA.connect(bpA.frequency)

      const flowAGain = ctx.createGain()
      flowAGain.gain.value = 0.38
      flowA.connect(bpA)
      bpA.connect(flowAGain)
      flowAGain.connect(this.panNode(ctx, -0.3, channelGain))

      const flowB = loopNoise('pink', 1.05)
      const bpB = ctx.createBiquadFilter()
      bpB.type = 'bandpass'
      bpB.frequency.value = 1280
      bpB.Q.value = 1.6
      const lfoB = startOsc('sine', 0.43)
      const depthB = ctx.createGain()
      depthB.gain.value = 260
      lfoB.connect(depthB)
      depthB.connect(bpB.frequency)

      const flowBGain = ctx.createGain()
      flowBGain.gain.value = 0.26
      flowB.connect(bpB)
      bpB.connect(flowBGain)
      flowBGain.connect(this.panNode(ctx, 0.3, channelGain))

      // Acoustic water trickle droplets (high-Q resonant filtered noise bursts, not cartoon sine bloops)
      const dropBus = ctx.createGain()
      dropBus.gain.value = 0.95
      dropBus.connect(channelGain)
      this.sendToReverb(dropBus, 0.28)
      const streamPans = createPanPool(dropBus)

      scheduleLoop(
        () => {
          const now = ctx.currentTime
          const count = 1 + Math.floor(Math.random() * 3)
          for (let i = 0; i < count; i++) {
            const t = now + i * (0.04 + Math.random() * 0.06)
            const src = ctx.createBufferSource()
            src.buffer = this.getBuffer('pink')
            const bp = ctx.createBiquadFilter()
            bp.type = 'bandpass'
            const f0 = 780 + Math.random() * 1350
            bp.frequency.setValueAtTime(f0, t)
            bp.frequency.exponentialRampToValueAtTime(f0 * 1.28, t + 0.038)
            bp.Q.value = 14

            const env = ctx.createGain()
            env.gain.setValueAtTime(0.0001, t)
            env.gain.linearRampToValueAtTime(0.18 + Math.random() * 0.14, t + 0.006)
            env.gain.exponentialRampToValueAtTime(0.0001, t + 0.045)

            src.connect(bp)
            bp.connect(env)
            env.connect(streamPans.random())
            src.onended = () => {
              env.disconnect()
              bp.disconnect()
            }
            src.start(t, Math.random() * 4)
            src.stop(t + 0.06)
          }
        },
        110,
        340,
        150,
      )
    } else if (id === 'wind') {
      // Natural non-siren wind: dual incommensurate gust LFOs + gentle rustling leaves
      const air = loopNoise('pink')
      const airBp = ctx.createBiquadFilter()
      airBp.type = 'bandpass'
      airBp.frequency.value = 390
      airBp.Q.value = 1.15

      const airGain = ctx.createGain()
      airGain.gain.value = 0.48

      // Two non-harmonic LFO speeds so wind gusts never feel cyclic
      const lfoSlow = startOsc('sine', 0.063)
      const lfoMed = startOsc('sine', 0.147)

      const freqMod1 = ctx.createGain()
      freqMod1.gain.value = 135
      const freqMod2 = ctx.createGain()
      freqMod2.gain.value = 75
      lfoSlow.connect(freqMod1)
      lfoMed.connect(freqMod2)
      freqMod1.connect(airBp.frequency)
      freqMod2.connect(airBp.frequency)

      const ampMod = ctx.createGain()
      ampMod.gain.value = 0.24
      lfoSlow.connect(ampMod)
      ampMod.connect(airGain.gain)

      air.connect(airBp)
      airBp.connect(airGain)
      airGain.connect(channelGain)

      // Rustling leaves layer that swells softly with gusts
      const leaves = loopNoise('pink', 1.1)
      const leavesBp = ctx.createBiquadFilter()
      leavesBp.type = 'bandpass'
      leavesBp.frequency.value = 2850
      leavesBp.Q.value = 0.9
      const leavesGain = ctx.createGain()
      leavesGain.gain.value = 0.11
      const leavesMod = ctx.createGain()
      leavesMod.gain.value = 0.09
      lfoSlow.connect(leavesMod)
      leavesMod.connect(leavesGain.gain)

      leaves.connect(leavesBp)
      leavesBp.connect(leavesGain)
      leavesGain.connect(channelGain)
    } else if (id === 'fire') {
      // Cozy hearth: flickering low flame draft + procedural live wood snaps & coal sizzles
      const flame = loopNoise('brown')
      const flameHp = ctx.createBiquadFilter()
      flameHp.type = 'highpass'
      flameHp.frequency.value = 75
      const flameLp = ctx.createBiquadFilter()
      flameLp.type = 'lowpass'
      flameLp.frequency.value = 260
      const flameGain = ctx.createGain()
      flameGain.gain.value = 0.52

      const flicker = startOsc('sine', 0.32)
      const flickerDepth = ctx.createGain()
      flickerDepth.gain.value = 0.14
      flicker.connect(flickerDepth)
      flickerDepth.connect(flameGain.gain)

      flame.connect(flameHp)
      flameHp.connect(flameLp)
      flameLp.connect(flameGain)
      flameGain.connect(channelGain)

      const fireBus = ctx.createGain()
      fireBus.gain.value = 1.0
      fireBus.connect(channelGain)
      this.sendToReverb(fireBus, 0.12)
      const firePans = createPanPool(fireBus, [-0.4, -0.18, 0, 0.18, 0.4])

      // Non-repeating live wood crackles & ember snaps
      scheduleLoop(
        () => {
          const now = ctx.currentTime
          const cluster = Math.random() < 0.35 ? 2 + Math.floor(Math.random() * 3) : 1
          const panned = firePans.random()

          for (let c = 0; c < cluster; c++) {
            const t = now + c * (0.018 + Math.random() * 0.045)
            const isSharpSnap = c === 0 && Math.random() < 0.45
            const src = ctx.createBufferSource()
            src.buffer = this.getBuffer('white')

            const bp = ctx.createBiquadFilter()
            bp.type = 'bandpass'
            bp.frequency.value = isSharpSnap
              ? 2600 + Math.random() * 2200
              : 1100 + Math.random() * 1400
            bp.Q.value = isSharpSnap ? 2.4 : 1.6

            const env = ctx.createGain()
            const peak = isSharpSnap ? 0.22 + Math.random() * 0.16 : 0.08 + Math.random() * 0.08
            const decay = isSharpSnap ? 0.014 : 0.028
            env.gain.setValueAtTime(0.0001, t)
            env.gain.linearRampToValueAtTime(peak, t + 0.0015)
            env.gain.exponentialRampToValueAtTime(0.0001, t + decay)

            src.connect(bp)
            bp.connect(env)
            env.connect(panned)
            src.onended = () => {
              env.disconnect()
              bp.disconnect()
            }
            src.start(t, Math.random() * 4)
            src.stop(t + decay + 0.01)
          }
        },
        90,
        420,
        120,
      )
    } else if (id === 'furin') {
      // Authentic Edo Glass Fūrin: clapper tap + Euler-Bernoulli chime overtones + stereo hall reverb
      const chimeBus = ctx.createGain()
      chimeBus.gain.value = 0.88
      chimeBus.connect(channelGain)
      this.sendToReverb(chimeBus, 0.52)
      const furinPans = createPanPool(chimeBus, [-0.5, -0.25, 0, 0.25, 0.5])

      // Japanese In-sen / Hirajōshi high crystal bell pitches
      const pitches = [1174.66, 1318.51, 1567.98, 1760.0, 2093.0, 2349.32]

      const triggerFurin = () => {
        const now = ctx.currentTime
        const hits = Math.random() < 0.5 ? 2 : Math.random() < 0.25 ? 3 : 1
        const panned = furinPans.random()

        for (let h = 0; h < hits; h++) {
          const t = now + h * (0.16 + Math.random() * 0.26)
          const f0 = pitches[Math.floor(Math.random() * pitches.length)] * (0.996 + Math.random() * 0.008)
          const vel = (h === 0 ? 1 : 0.68) * (0.75 + Math.random() * 0.3)

          // Tiny wooden/glass clapper contact transient
          const tap = ctx.createBufferSource()
          tap.buffer = this.getBuffer('white')
          const tapBp = ctx.createBiquadFilter()
          tapBp.type = 'bandpass'
          tapBp.frequency.value = 4200
          tapBp.Q.value = 3.5
          const tapEnv = ctx.createGain()
          tapEnv.gain.setValueAtTime(0.0001, t)
          tapEnv.gain.linearRampToValueAtTime(0.035 * vel, t + 0.001)
          tapEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.009)
          tap.connect(tapBp)
          tapBp.connect(tapEnv)
          tapEnv.connect(panned)
          tap.onended = () => {
            tapEnv.disconnect()
            tapBp.disconnect()
          }
          tap.start(t, Math.random() * 3)
          tap.stop(t + 0.015)

          // Glass bell partials (inharmonic ring ratios give authentic crystal glass timbre)
          const partials = [
            { ratio: 1.0, amp: 0.13 * vel, decay: 2.9 },
            { ratio: 2.756, amp: 0.052 * vel, decay: 1.45 },
            { ratio: 5.404, amp: 0.018 * vel, decay: 0.55 },
          ]
          partials.forEach((p) => {
            if (f0 * p.ratio > 15000) return
            const osc = ctx.createOscillator()
            const env = ctx.createGain()
            osc.type = 'sine'
            osc.frequency.setValueAtTime(f0 * p.ratio, t)
            env.gain.setValueAtTime(0.0001, t)
            env.gain.linearRampToValueAtTime(p.amp, t + 0.005)
            env.gain.exponentialRampToValueAtTime(0.0001, t + p.decay)
            osc.connect(env)
            env.connect(panned)
            osc.onended = () => env.disconnect()
            osc.start(t)
            osc.stop(t + p.decay + 0.05)
          })
        }
      }
      scheduleLoop(triggerFurin, 2600, 6800, 350)
    } else if (id === 'crickets') {
      // Authentic Japanese Suzumushi ("Bell Cricket"): musical AM-modulated 4.3kHz trills ("riiin... riiin...")
      const cricketBus = ctx.createGain()
      cricketBus.gain.value = 0.9
      cricketBus.connect(channelGain)
      this.sendToReverb(cricketBus, 0.35)
      const cricketPans = createPanPool(cricketBus)

      const triggerSuzumushi = () => {
        const now = ctx.currentTime
        const distScale = 0.45 + Math.random() * 0.65
        const panned = cricketPans.random()

        const bouts = 2 + Math.floor(Math.random() * 2)
        const carrierFreq = 4250 + Math.random() * 260

        for (let b = 0; b < bouts; b++) {
          const start = now + b * 0.62
          const dur = 0.44

          const carrier = ctx.createOscillator()
          carrier.type = 'sine'
          carrier.frequency.setValueAtTime(carrierFreq, start)
          carrier.frequency.linearRampToValueAtTime(carrierFreq * 0.985, start + dur)

          // Wing-rubbing AM modulation (~38Hz shimmer)
          const mod = ctx.createOscillator()
          mod.type = 'sine'
          mod.frequency.value = 38
          const modGain = ctx.createGain()
          modGain.gain.value = 0.5
          const amNode = ctx.createGain()
          amNode.gain.value = 0.5
          mod.connect(modGain)
          modGain.connect(amNode.gain)

          const env = ctx.createGain()
          const peak = 0.052 * distScale
          env.gain.setValueAtTime(0.0001, start)
          env.gain.linearRampToValueAtTime(peak, start + 0.065)
          env.gain.setValueAtTime(peak * 0.92, start + dur - 0.11)
          env.gain.exponentialRampToValueAtTime(0.0001, start + dur)

          carrier.connect(amNode)
          amNode.connect(env)
          env.connect(panned)
          carrier.onended = () => {
            env.disconnect()
            amNode.disconnect()
            modGain.disconnect()
          }

          carrier.start(start)
          mod.start(start)
          carrier.stop(start + dur + 0.02)
          mod.stop(start + dur + 0.02)
        }
      }
      scheduleLoop(triggerSuzumushi, 1400, 3400, 250)
    } else if (id === 'cafe') {
      // Japanese Jazz Kissaten: warm room ambience + vinyl dust + mellow Rhodes jazz chords + porcelain clinks
      const cafeBus = ctx.createGain()
      cafeBus.gain.value = 1.0
      cafeBus.connect(channelGain)
      this.sendToReverb(cafeBus, 0.42)
      const cafePans = createPanPool(cafeBus, [-0.36, -0.18, 0, 0.18, 0.36])

      // 1) Subtle warm room air (kept low & velvety so it never sounds like radio static)
      const room = loopNoise('pink')
      const roomBp = ctx.createBiquadFilter()
      roomBp.type = 'bandpass'
      roomBp.frequency.value = 380
      roomBp.Q.value = 0.9
      const roomGain = ctx.createGain()
      roomGain.gain.value = 0.18
      room.connect(roomBp)
      roomBp.connect(roomGain)
      roomGain.connect(channelGain)

      // 2) Delicate vinyl dust crackle
      scheduleLoop(
        () => {
          const now = ctx.currentTime
          const tick = ctx.createBufferSource()
          tick.buffer = this.getBuffer('white')
          const hp = ctx.createBiquadFilter()
          hp.type = 'bandpass'
          hp.frequency.value = 3200 + Math.random() * 2000
          hp.Q.value = 2.5
          const env = ctx.createGain()
          env.gain.setValueAtTime(0.0001, now)
          env.gain.linearRampToValueAtTime(0.025 + Math.random() * 0.025, now + 0.001)
          env.gain.exponentialRampToValueAtTime(0.0001, now + 0.008)
          tick.connect(hp)
          hp.connect(env)
          env.connect(channelGain)
          tick.onended = () => {
            env.disconnect()
            hp.disconnect()
          }
          tick.start(now, Math.random() * 3)
          tick.stop(now + 0.014)
        },
        180,
        650,
        150,
      )

      // 3) Mellow Vintage Rhodes Jazz Chords (Fmaj9 -> Em7 -> Dm9 -> Cmaj9)
      const jazzVoicings = [
        [174.61, 261.63, 329.63, 392.0, 440.0], // Fmaj9
        [164.81, 246.94, 293.66, 392.0, 493.88], // Em7
        [146.83, 261.63, 329.63, 349.23, 440.0], // Dm9
        [130.81, 246.94, 293.66, 329.63, 392.0], // Cmaj9
      ]
      let chordIdx = 0

      const playRhodesChord = () => {
        const now = ctx.currentTime
        const chord = jazzVoicings[chordIdx % jazzVoicings.length]
        chordIdx++

        chord.forEach((freq, i) => {
          // Gentle rolled arpeggio feel
          const t = now + i * 0.042
          const panned = cafePans.at(i)

          // Warm tonebar fundamental + delicate bell tine (FM-like Rhodes chime)
          const body = ctx.createOscillator()
          body.type = 'sine'
          body.frequency.setValueAtTime(freq, t)

          const tine = ctx.createOscillator()
          tine.type = 'sine'
          tine.frequency.setValueAtTime(freq * 4, t)

          const bodyEnv = ctx.createGain()
          const noteAmp = i === 0 ? 0.055 : 0.036
          bodyEnv.gain.setValueAtTime(0.0001, t)
          bodyEnv.gain.linearRampToValueAtTime(noteAmp, t + 0.025)
          bodyEnv.gain.exponentialRampToValueAtTime(noteAmp * 0.42, t + 1.1)
          bodyEnv.gain.exponentialRampToValueAtTime(0.0001, t + 3.8)

          const tineEnv = ctx.createGain()
          tineEnv.gain.setValueAtTime(0.0001, t)
          tineEnv.gain.linearRampToValueAtTime(noteAmp * 0.18, t + 0.006)
          tineEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.24)

          body.connect(bodyEnv)
          bodyEnv.connect(panned)
          tine.connect(tineEnv)
          tineEnv.connect(panned)
          body.onended = () => bodyEnv.disconnect()
          tine.onended = () => tineEnv.disconnect()

          body.start(t)
          tine.start(t)
          body.stop(t + 3.9)
          tine.stop(t + 0.28)
        })
      }
      scheduleLoop(playRhodesChord, 4200, 5600, 300)

      // 4) Realistic porcelain cup-on-saucer double clink & occasional soft steam hiss
      scheduleLoop(
        () => {
          const now = ctx.currentTime
          const panned = cafePans.random()

          if (Math.random() < 0.78) {
            // Two-part porcelain resonance + tiny 65ms saucer settle bounce
            const bounces = [
              { delay: 0, vel: 1 },
              { delay: 0.068, vel: 0.45 },
            ]
            const base = 2450 + Math.random() * 650
            bounces.forEach((b) => {
              const t = now + b.delay
              ;[1, 1.46].forEach((ratio, rIdx) => {
                const osc = ctx.createOscillator()
                const env = ctx.createGain()
                osc.type = 'sine'
                osc.frequency.setValueAtTime(base * ratio, t)
                const amp = (rIdx === 0 ? 0.032 : 0.018) * b.vel
                env.gain.setValueAtTime(0.0001, t)
                env.gain.linearRampToValueAtTime(amp, t + 0.002)
                env.gain.exponentialRampToValueAtTime(0.0001, t + 0.11)
                osc.connect(env)
                env.connect(panned)
                osc.onended = () => env.disconnect()
                osc.start(t)
                osc.stop(t + 0.13)
              })
            })
          } else {
            // Distant espresso steam wand puff
            const steam = ctx.createBufferSource()
            steam.buffer = this.getBuffer('white')
            const bp = ctx.createBiquadFilter()
            bp.type = 'bandpass'
            bp.frequency.value = 3600
            bp.Q.value = 0.9
            const env = ctx.createGain()
            env.gain.setValueAtTime(0.0001, now)
            env.gain.linearRampToValueAtTime(0.04, now + 0.18)
            env.gain.setValueAtTime(0.035, now + 0.85)
            env.gain.exponentialRampToValueAtTime(0.0001, now + 1.35)
            steam.connect(bp)
            bp.connect(env)
            env.connect(panned)
            steam.onended = () => {
              env.disconnect()
              bp.disconnect()
            }
            steam.start(now, Math.random() * 3)
            steam.stop(now + 1.4)
          }
        },
        3600,
        8500,
        1800,
      )
    } else if (id === 'train') {
      // Japanese Densha: rolling rail glide + warm coach rumble + authentic "gatan-goton" bogie joints
      const coach = loopNoise('brown')
      const coachLp = ctx.createBiquadFilter()
      coachLp.type = 'lowpass'
      coachLp.frequency.value = 155
      const coachGain = ctx.createGain()
      coachGain.gain.value = 0.52
      coach.connect(coachLp)
      coachLp.connect(coachGain)
      coachGain.connect(channelGain)

      // Continuous steel rail rolling friction
      const rail = loopNoise('pink')
      const railBp = ctx.createBiquadFilter()
      railBp.type = 'bandpass'
      railBp.frequency.value = 420
      railBp.Q.value = 1.8
      const railGain = ctx.createGain()
      railGain.gain.value = 0.16
      rail.connect(railBp)
      railBp.connect(railGain)
      railGain.connect(channelGain)

      const trainPans = createPanPool(channelGain, [-0.25, -0.14, 0.14, 0.25])

      // Double-bogie "ga-tan ... go-ton" rail joint thumps
      const triggerJoints = () => {
        const now = ctx.currentTime
        const hits = [
          { off: 0, pitch: 108, panIdx: 0, accent: 1.0 },
          { off: 0.145, pitch: 96, panIdx: 1, accent: 0.82 },
          { off: 0.54, pitch: 104, panIdx: 2, accent: 0.92 },
          { off: 0.685, pitch: 92, panIdx: 3, accent: 0.78 },
        ]
        hits.forEach((h) => {
          const t = now + h.off
          const panned = trainPans.at(h.panIdx)

          // Low body thud
          const thud = ctx.createOscillator()
          thud.type = 'triangle'
          thud.frequency.setValueAtTime(h.pitch, t)
          thud.frequency.exponentialRampToValueAtTime(44, t + 0.085)
          const thudEnv = ctx.createGain()
          thudEnv.gain.setValueAtTime(0.0001, t)
          thudEnv.gain.linearRampToValueAtTime(0.16 * h.accent, t + 0.006)
          thudEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.095)
          thud.connect(thudEnv)
          thudEnv.connect(panned)
          thud.onended = () => thudEnv.disconnect()
          thud.start(t)
          thud.stop(t + 0.11)

          // Metallic wheel click transient
          const click = ctx.createBufferSource()
          click.buffer = this.getBuffer('pink')
          const bp = ctx.createBiquadFilter()
          bp.type = 'bandpass'
          bp.frequency.value = 720
          bp.Q.value = 2.2
          const clickEnv = ctx.createGain()
          clickEnv.gain.setValueAtTime(0.0001, t)
          clickEnv.gain.linearRampToValueAtTime(0.18 * h.accent, t + 0.004)
          clickEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.055)
          click.connect(bp)
          bp.connect(clickEnv)
          clickEnv.connect(panned)
          click.onended = () => {
            clickEnv.disconnect()
            bp.disconnect()
          }
          click.start(t, Math.random() * 3)
          click.stop(t + 0.07)
        })
      }
      scheduleLoop(triggerJoints, 1850, 1980, 250)
    } else if (id === 'ambient') {
      // Lush stereo warm ambient synth pad with hall reverb & slow harmonic shimmer
      const padFilter = ctx.createBiquadFilter()
      padFilter.type = 'lowpass'
      padFilter.frequency.value = 620
      padFilter.Q.value = 0.7

      const padGain = ctx.createGain()
      padGain.gain.value = 0.18
      padFilter.connect(padGain)
      padGain.connect(channelGain)
      this.sendToReverb(padGain, 0.65)

      const breathLfo = startOsc('sine', 0.058)
      const breathDepth = ctx.createGain()
      breathDepth.gain.value = 220
      breathLfo.connect(breathDepth)
      breathDepth.connect(padFilter.frequency)

      const voices = [
        { freq: 130.81, type: 'sine' as const, detune: 0, amp: 0.34, pan: 0 },
        { freq: 196.0, type: 'sine' as const, detune: -4, amp: 0.22, pan: -0.45 },
        { freq: 246.94, type: 'triangle' as const, detune: 5, amp: 0.15, pan: 0.45 },
        { freq: 293.66, type: 'triangle' as const, detune: -6, amp: 0.14, pan: -0.65 },
        { freq: 392.0, type: 'sine' as const, detune: 6, amp: 0.13, pan: 0.65 },
      ]

      voices.forEach((v) => {
        const osc = startOsc(v.type, v.freq, v.detune)
        const vGain = ctx.createGain()
        vGain.gain.value = v.amp
        const panned = this.panNode(ctx, v.pan, padFilter)
        osc.connect(vGain)
        vGain.connect(panned)
      })
    } else if (id === 'binaural') {
      // Pure 10Hz Alpha Binaural Focus (200Hz Left, 210Hz Right + soft 100Hz warm sub-anchor)
      const oscLeft = startOsc('sine', 200)
      const oscRight = startOsc('sine', 210)
      const oscSub = startOsc('sine', 100)

      const leftGain = ctx.createGain()
      leftGain.gain.value = 0.11
      const rightGain = ctx.createGain()
      rightGain.gain.value = 0.11
      const subGain = ctx.createGain()
      subGain.gain.value = 0.055

      oscLeft.connect(leftGain)
      leftGain.connect(this.panNode(ctx, -1, channelGain))

      oscRight.connect(rightGain)
      rightGain.connect(this.panNode(ctx, 1, channelGain))

      oscSub.connect(subGain)
      subGain.connect(channelGain)
    }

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
    const clamped = Math.max(0, Math.min(1, volume))
    this.masterGain.gain.setTargetAtTime(clamped, this.ctx.currentTime, 0.06)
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

    // Warm Japanese Rin singing-bowl triad with subtle shimmer partials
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
