import type { ChannelBuildContext } from './buffers'

export function buildRainChannel(b: ChannelBuildContext): void {
  const { ctx, channelGain, loopNoise, getBuffer, createPanPool, sendToReverb, scheduleLoop } = b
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

  const dropBus = ctx.createGain()
  dropBus.gain.value = 0.9
  dropBus.connect(channelGain)
  sendToReverb(dropBus, 0.22)
  const dropPans = createPanPool(dropBus)

  scheduleLoop(
    () => {
      const now = ctx.currentTime
      const drops = 1 + Math.floor(Math.random() * 3)
      for (let d = 0; d < drops; d++) {
        const t = now + Math.random() * 0.14
        const src = ctx.createBufferSource()
        src.buffer = getBuffer('white')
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
}

export function buildThunderChannel(b: ChannelBuildContext): void {
  const { ctx, channelGain, getBuffer, createPanPool, sendToReverb, scheduleLoop } = b
  const thunderBus = ctx.createGain()
  thunderBus.gain.value = 1.0
  thunderBus.connect(channelGain)
  sendToReverb(thunderBus, 0.55)
  const thunderPans = createPanPool(thunderBus)

  scheduleLoop(
    () => {
      const now = ctx.currentTime
      const panned = thunderPans.random()
      const pealCount = 2 + Math.floor(Math.random() * 2)

      for (let p = 0; p < pealCount; p++) {
        const start = now + p * (0.55 + Math.random() * 0.85)
        const dur = 3.2 + Math.random() * 2.2

        const src = ctx.createBufferSource()
        src.buffer = getBuffer('brown')
        src.loop = true

        const lp = ctx.createBiquadFilter()
        lp.type = 'lowpass'
        lp.frequency.setValueAtTime(p === 0 ? 240 + Math.random() * 120 : 140 + Math.random() * 70, start)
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
    },
    8000,
    15500,
    700,
  )
}

export function buildOceanChannel(b: ChannelBuildContext): void {
  const { ctx, channelGain, loopNoise, startOsc, panNode } = b
  const deep = loopNoise('brown')
  const deepLp = ctx.createBiquadFilter()
  deepLp.type = 'lowpass'
  deepLp.frequency.value = 190
  const deepGain = ctx.createGain()
  deepGain.gain.value = 0.45
  deep.connect(deepLp)
  deepLp.connect(deepGain)
  deepGain.connect(channelGain)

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

    src.connect(lp)
    lp.connect(surfGain)
    surfGain.connect(panNode(cfg.pan, channelGain))
  })
}

export function buildStreamChannel(b: ChannelBuildContext): void {
  const { ctx, channelGain, loopNoise, startOsc, panNode, getBuffer, createPanPool, sendToReverb, scheduleLoop } = b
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
  flowAGain.connect(panNode(-0.3, channelGain))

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
  flowBGain.connect(panNode(0.3, channelGain))

  const dropBus = ctx.createGain()
  dropBus.gain.value = 0.95
  dropBus.connect(channelGain)
  sendToReverb(dropBus, 0.28)
  const streamPans = createPanPool(dropBus)

  scheduleLoop(
    () => {
      const now = ctx.currentTime
      const count = 1 + Math.floor(Math.random() * 3)
      for (let i = 0; i < count; i++) {
        const t = now + i * (0.04 + Math.random() * 0.06)
        const src = ctx.createBufferSource()
        src.buffer = getBuffer('pink')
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
}

export function buildWindChannel(b: ChannelBuildContext): void {
  const { ctx, channelGain, loopNoise, startOsc } = b
  const air = loopNoise('pink')
  const airBp = ctx.createBiquadFilter()
  airBp.type = 'bandpass'
  airBp.frequency.value = 390
  airBp.Q.value = 1.15
  const airGain = ctx.createGain()
  airGain.gain.value = 0.48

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
}

export function buildFireChannel(b: ChannelBuildContext): void {
  const { ctx, channelGain, loopNoise, startOsc, getBuffer, createPanPool, sendToReverb, scheduleLoop } = b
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
  sendToReverb(fireBus, 0.12)
  const firePans = createPanPool(fireBus, [-0.4, -0.18, 0, 0.18, 0.4])

  scheduleLoop(
    () => {
      const now = ctx.currentTime
      const cluster = Math.random() < 0.35 ? 2 + Math.floor(Math.random() * 3) : 1
      const panned = firePans.random()

      for (let c = 0; c < cluster; c++) {
        const t = now + c * (0.018 + Math.random() * 0.045)
        const isSharpSnap = c === 0 && Math.random() < 0.45
        const src = ctx.createBufferSource()
        src.buffer = getBuffer('white')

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
}

export function buildCricketsChannel(b: ChannelBuildContext): void {
  const { ctx, channelGain, createPanPool, sendToReverb, scheduleLoop } = b
  const cricketBus = ctx.createGain()
  cricketBus.gain.value = 0.9
  cricketBus.connect(channelGain)
  sendToReverb(cricketBus, 0.35)
  const cricketPans = createPanPool(cricketBus)

  scheduleLoop(
    () => {
      const now = ctx.currentTime
      const distScale = 0.45 + Math.random() * 0.65
      const panned = cricketPans.random()
      const bouts = 2 + Math.floor(Math.random() * 2)
      const carrierFreq = 4250 + Math.random() * 260

      for (let idx = 0; idx < bouts; idx++) {
        const start = now + idx * 0.62
        const dur = 0.44

        const carrier = ctx.createOscillator()
        carrier.type = 'sine'
        carrier.frequency.setValueAtTime(carrierFreq, start)
        carrier.frequency.linearRampToValueAtTime(carrierFreq * 0.985, start + dur)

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
    },
    1400,
    3400,
    250,
  )
}
