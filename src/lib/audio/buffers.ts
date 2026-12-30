export type NoiseKind = 'white' | 'pink' | 'brown'

export interface PanPool {
  random: () => AudioNode
  at: (idx: number) => AudioNode
}

export interface ChannelBuildContext {
  ctx: AudioContext
  channelGain: GainNode
  getBuffer: (type: NoiseKind) => AudioBuffer
  loopNoise: (type: NoiseKind, playbackRate?: number) => AudioBufferSourceNode
  startOsc: (type: OscillatorType, freq: number, detune?: number) => OscillatorNode
  panNode: (pan: number, dest: AudioNode) => AudioNode
  createPanPool: (dest: AudioNode, pans?: number[]) => PanPool
  sendToReverb: (source: AudioNode, amount: number) => void
  scheduleLoop: (fn: () => void, minMs: number, maxMs: number, initialDelayMs?: number) => void
}

export function createNoiseBuffer(
  ctx: AudioContext,
  type: NoiseKind,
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

    const fadeLen = Math.min(2048, Math.floor(length / 8))
    for (let i = 0; i < fadeLen; i++) {
      const t = i / fadeLen
      const endIdx = length - fadeLen + i
      data[endIdx] = data[endIdx] * (1 - t) + data[i] * t
    }
  }

  return buffer
}

export function createReverbImpulse(ctx: AudioContext): AudioBuffer {
  const sampleRate = ctx.sampleRate
  const length = Math.floor(sampleRate * 1.9)
  const impulse = ctx.createBuffer(2, length, sampleRate)

  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch)
    let lp = 0
    for (let i = 0; i < length; i++) {
      const t = i / length
      const white = Math.random() * 2 - 1
      const damp = 0.22 + 0.65 * (1 - t)
      lp = lp + damp * (white - lp)
      const env =
        Math.pow(1 - t, 2.8) * (i < sampleRate * 0.012 ? i / (sampleRate * 0.012) : 1)
      data[i] = lp * env * 0.48
    }
  }
  return impulse
}
