import type { ChannelBuildContext } from './buffers'

export function buildWhiteNoiseChannel(b: ChannelBuildContext): void {
  const { ctx, channelGain, loopNoise } = b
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
}

export function buildBrownNoiseChannel(b: ChannelBuildContext): void {
  const { ctx, channelGain, loopNoise } = b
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
}

export function buildFurinChannel(b: ChannelBuildContext): void {
  const { ctx, channelGain, getBuffer, createPanPool, sendToReverb, scheduleLoop } = b
  const chimeBus = ctx.createGain()
  chimeBus.gain.value = 0.88
  chimeBus.connect(channelGain)
  sendToReverb(chimeBus, 0.52)
  const furinPans = createPanPool(chimeBus, [-0.5, -0.25, 0, 0.25, 0.5])
  const pitches = [1174.66, 1318.51, 1567.98, 1760.0, 2093.0, 2349.32]

  scheduleLoop(
    () => {
      const now = ctx.currentTime
      const hits = Math.random() < 0.5 ? 2 : Math.random() < 0.25 ? 3 : 1
      const panned = furinPans.random()

      for (let h = 0; h < hits; h++) {
        const t = now + h * (0.16 + Math.random() * 0.26)
        const f0 = pitches[Math.floor(Math.random() * pitches.length)] * (0.996 + Math.random() * 0.008)
        const vel = (h === 0 ? 1 : 0.68) * (0.75 + Math.random() * 0.3)

        const tap = ctx.createBufferSource()
        tap.buffer = getBuffer('white')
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
    },
    2600,
    6800,
    350,
  )
}

export function buildCafeChannel(b: ChannelBuildContext): void {
  const { ctx, channelGain, loopNoise, getBuffer, createPanPool, sendToReverb, scheduleLoop } = b
  const cafeBus = ctx.createGain()
  cafeBus.gain.value = 1.0
  cafeBus.connect(channelGain)
  sendToReverb(cafeBus, 0.42)
  const cafePans = createPanPool(cafeBus, [-0.36, -0.18, 0, 0.18, 0.36])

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

  // Vinyl dust
  scheduleLoop(
    () => {
      const now = ctx.currentTime
      const tick = ctx.createBufferSource()
      tick.buffer = getBuffer('white')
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

  // Mellow Vintage Rhodes Jazz Chords (Fmaj9 -> Em7 -> Dm9 -> Cmaj9)
  const jazzVoicings = [
    [174.61, 261.63, 329.63, 392.0, 440.0],
    [164.81, 246.94, 293.66, 392.0, 493.88],
    [146.83, 261.63, 329.63, 349.23, 440.0],
    [130.81, 246.94, 293.66, 329.63, 392.0],
  ]
  let chordIdx = 0

  scheduleLoop(
    () => {
      const now = ctx.currentTime
      const chord = jazzVoicings[chordIdx % jazzVoicings.length]
      chordIdx++

      chord.forEach((freq, i) => {
        const t = now + i * 0.042
        const panned = cafePans.at(i)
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
    },
    4200,
    5600,
    300,
  )

  // Porcelain cup double clink & distant steam puff
  scheduleLoop(
    () => {
      const now = ctx.currentTime
      const panned = cafePans.random()

      if (Math.random() < 0.78) {
        const base = 2450 + Math.random() * 650
        ;[
          { delay: 0, vel: 1 },
          { delay: 0.068, vel: 0.45 },
        ].forEach((bounce) => {
          const t = now + bounce.delay
          ;[1, 1.46].forEach((ratio, rIdx) => {
            const osc = ctx.createOscillator()
            const env = ctx.createGain()
            osc.type = 'sine'
            osc.frequency.setValueAtTime(base * ratio, t)
            const amp = (rIdx === 0 ? 0.032 : 0.018) * bounce.vel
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
        const steam = ctx.createBufferSource()
        steam.buffer = getBuffer('white')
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
}

export function buildTrainChannel(b: ChannelBuildContext): void {
  const { ctx, channelGain, loopNoise, getBuffer, createPanPool, scheduleLoop } = b
  const coach = loopNoise('brown')
  const coachLp = ctx.createBiquadFilter()
  coachLp.type = 'lowpass'
  coachLp.frequency.value = 155
  const coachGain = ctx.createGain()
  coachGain.gain.value = 0.52
  coach.connect(coachLp)
  coachLp.connect(coachGain)
  coachGain.connect(channelGain)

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

  scheduleLoop(
    () => {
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

        const click = ctx.createBufferSource()
        click.buffer = getBuffer('pink')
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
    },
    1850,
    1980,
    250,
  )
}

export function buildAmbientChannel(b: ChannelBuildContext): void {
  const { ctx, channelGain, startOsc, panNode, sendToReverb } = b
  const padFilter = ctx.createBiquadFilter()
  padFilter.type = 'lowpass'
  padFilter.frequency.value = 620
  padFilter.Q.value = 0.7

  const padGain = ctx.createGain()
  padGain.gain.value = 0.18
  padFilter.connect(padGain)
  padGain.connect(channelGain)
  sendToReverb(padGain, 0.65)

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
    osc.connect(vGain)
    vGain.connect(panNode(v.pan, padFilter))
  })
}

export function buildBinauralChannel(b: ChannelBuildContext): void {
  const { ctx, channelGain, startOsc, panNode } = b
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
  leftGain.connect(panNode(-1, channelGain))
  oscRight.connect(rightGain)
  rightGain.connect(panNode(1, channelGain))
  oscSub.connect(subGain)
  subGain.connect(channelGain)
}
