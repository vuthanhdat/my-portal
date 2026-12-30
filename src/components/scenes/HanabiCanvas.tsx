import { useEffect, useRef } from 'react'

interface HanabiCanvasProps {
  isDark: boolean
}

interface TrailPoint {
  x: number
  y: number
}

interface Rocket {
  x: number
  y: number
  vx: number
  vy: number
  targetY: number
  hue: number
  trail: TrailPoint[]
}

type BurstStyle = 'kiku' | 'willow' | 'double'

interface Spark {
  x: number
  y: number
  vx: number
  vy: number
  drag: number
  gravity: number
  alpha: number
  decay: number
  hue: number
  saturation: number
  lightness: number
  size: number
  twinkle: boolean
  twinklePhase: number
  maxTrail: number
  trail: TrailPoint[]
}

interface Flash {
  x: number
  y: number
  radius: number
  maxRadius: number
  hue: number
  alpha: number
}

const HANABI_PALETTES = [
  { primary: 42, secondary: 348 }, // Warm Gold + Sakura Crimson
  { primary: 342, secondary: 46 }, // Rose Pink + Champagne Gold
  { primary: 198, secondary: 268 }, // Sky Cyan + Violet
  { primary: 28, secondary: 52 }, // Amber Orange + Lemon Gold
  { primary: 158, secondary: 45 }, // Jade Emerald + Gold
  { primary: 278, secondary: 332 }, // Lavender Purple + Rose
] as const

export function HanabiCanvas({ isDark }: HanabiCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const isDarkRef = useRef(isDark)
  isDarkRef.current = isDark

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const rockets: Rocket[] = []
    const sparks: Spark[] = []
    const flashes: Flash[] = []

    const rand = (min: number, max: number) => min + Math.random() * (max - min)

    const spawnBurst = (x: number, y: number, baseHue?: number) => {
      const palette =
        HANABI_PALETTES[Math.floor(Math.random() * HANABI_PALETTES.length)]
      const primaryHue = baseHue ?? palette.primary
      const secondaryHue = palette.secondary

      const roll = Math.random()
      const style: BurstStyle = roll < 0.36 ? 'willow' : roll < 0.7 ? 'kiku' : 'double'
      const scale = Math.min(width, height) < 640 ? 0.78 : 1

      flashes.push({
        x,
        y,
        radius: 6,
        maxRadius: (style === 'willow' ? 125 : 105) * scale,
        hue: primaryHue,
        alpha: 0.72,
      })

      if (style === 'willow') {
        // Kamuro / Golden Willow: graceful long weeping arcs
        const count = 68
        const willowHue = Math.random() < 0.75 ? rand(36, 48) : primaryHue
        for (let i = 0; i < count; i++) {
          const angle = (Math.PI * 2 * i) / count + rand(-0.08, 0.08)
          // 3D sphere projection for natural depth & curved fill
          const sphereFactor = Math.sqrt(rand(0.18, 1))
          const speed = rand(2.4, 5.2) * sphereFactor * scale
          sparks.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - rand(0.3, 0.9),
            drag: rand(0.974, 0.983),
            gravity: rand(0.052, 0.072),
            alpha: 1,
            decay: rand(0.0085, 0.013),
            hue: willowHue + rand(-6, 6),
            saturation: 95,
            lightness: rand(68, 84),
            size: rand(1.4, 2.3),
            twinkle: Math.random() < 0.65,
            twinklePhase: rand(0, Math.PI * 2),
            maxTrail: 16,
            trail: [{ x, y }],
          })
        }
      } else if (style === 'double') {
        // Botan: vibrant outer chrysanthemum + inner contrasting core ring
        const outerCount = 64
        for (let i = 0; i < outerCount; i++) {
          const angle = (Math.PI * 2 * i) / outerCount + rand(-0.06, 0.06)
          const sphereFactor = 0.65 + 0.35 * Math.sqrt(Math.random())
          const speed = rand(3.4, 5.4) * sphereFactor * scale
          sparks.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 0.35,
            drag: rand(0.966, 0.975),
            gravity: rand(0.038, 0.052),
            alpha: 1,
            decay: rand(0.011, 0.016),
            hue: primaryHue + rand(-10, 10),
            saturation: 96,
            lightness: rand(62, 74),
            size: rand(1.5, 2.4),
            twinkle: Math.random() < 0.45,
            twinklePhase: rand(0, Math.PI * 2),
            maxTrail: 12,
            trail: [{ x, y }],
          })
        }

        const innerCount = 30
        for (let i = 0; i < innerCount; i++) {
          const angle = (Math.PI * 2 * i) / innerCount + rand(-0.08, 0.08)
          const speed = rand(1.6, 2.8) * scale
          sparks.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 0.2,
            drag: rand(0.962, 0.972),
            gravity: rand(0.034, 0.046),
            alpha: 1,
            decay: rand(0.013, 0.018),
            hue: secondaryHue + rand(-8, 8),
            saturation: 95,
            lightness: rand(70, 84),
            size: rand(1.3, 2.0),
            twinkle: true,
            twinklePhase: rand(0, Math.PI * 2),
            maxTrail: 9,
            trail: [{ x, y }],
          })
        }
      } else {
        // Kiku (Classic Chrysanthemum): full spherical burst with silky curved tails
        const count = 82
        for (let i = 0; i < count; i++) {
          const angle = (Math.PI * 2 * i) / count + rand(-0.07, 0.07)
          const sphereFactor = Math.sqrt(rand(0.12, 1))
          const speed = rand(2.8, 5.6) * sphereFactor * scale
          const useSecondary = Math.random() < 0.25
          sparks.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 0.4,
            drag: rand(0.968, 0.978),
            gravity: rand(0.042, 0.058),
            alpha: 1,
            decay: rand(0.0095, 0.0145),
            hue: (useSecondary ? secondaryHue : primaryHue) + rand(-8, 8),
            saturation: 96,
            lightness: rand(64, 78),
            size: rand(1.4, 2.3),
            twinkle: Math.random() < 0.5,
            twinklePhase: rand(0, Math.PI * 2),
            maxTrail: 14,
            trail: [{ x, y }],
          })
        }
      }
    }

    const launchRocket = () => {
      const palette =
        HANABI_PALETTES[Math.floor(Math.random() * HANABI_PALETTES.length)]
      const startX = rand(width * 0.14, width * 0.86)
      const startY = height - Math.min(84, height * 0.1)
      const targetY = rand(height * 0.14, height * 0.42)
      const distance = Math.max(120, startY - targetY)
      const gravity = 0.085
      // v^2 = 2 * g * d so it arcs smoothly and slows down near apex
      const vy = -Math.sqrt(2 * gravity * distance) * rand(0.96, 1.04)
      const vx = rand(-0.9, 0.9)

      rockets.push({
        x: startX,
        y: startY,
        vx,
        vy,
        targetY,
        hue: palette.primary,
        trail: [{ x: startX, y: startY }],
      })
    }

    // Immediate opening bursts so the scene feels alive right away
    spawnBurst(width * 0.24, height * 0.24, 42)
    spawnBurst(width * 0.74, height * 0.2, 342)
    launchRocket()

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return
      const target = e.target as HTMLElement | null
      if (
        target?.closest(
          'button, a, input, textarea, select, label, [role="dialog"], .scene-card, .scene-glass-bar, .scene-plaque',
        )
      ) {
        return
      }
      if (sparks.length < 520) {
        spawnBurst(e.clientX, e.clientY)
      }
    }
    window.addEventListener('pointerdown', onPointerDown)

    let rafId = 0
    let lastTime = performance.now()
    let launchTimer = 0
    let nextLaunchInterval = 1100

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick)
      if (document.visibilityState === 'hidden') {
        lastTime = now
        return
      }

      const rawDt = now - lastTime
      lastTime = now
      // Normalize to 60fps step, capped to prevent huge jumps after tab switch
      const dt = Math.min(rawDt, 40) / 16.6667

      launchTimer += rawDt
      if (launchTimer >= nextLaunchInterval && rockets.length < 3 && sparks.length < 380) {
        launchTimer = 0
        nextLaunchInterval = rand(950, 1850)
        launchRocket()
      }

      ctx.clearRect(0, 0, width, height)

      const dark = isDarkRef.current
      const waterTop = height - (width >= 640 ? 94 : 76)

      // Additive blending in dark mode makes overlapping Hanabi sparks glow brilliantly
      ctx.globalCompositeOperation = dark ? 'lighter' : 'source-over'

      // 1. Update & draw flashes + corresponding real-time water reflection
      for (let i = flashes.length - 1; i >= 0; i--) {
        const f = flashes[i]
        f.radius += (f.maxRadius - f.radius) * 0.14 * dt
        f.alpha -= 0.032 * dt
        if (f.alpha <= 0.01) {
          flashes.splice(i, 1)
          continue
        }

        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius)
        grad.addColorStop(0, `hsla(${f.hue}, 100%, ${dark ? 88 : 62}%, ${f.alpha * (dark ? 0.55 : 0.35)})`)
        grad.addColorStop(0.45, `hsla(${f.hue}, 95%, ${dark ? 65 : 52}%, ${f.alpha * (dark ? 0.24 : 0.16)})`)
        grad.addColorStop(1, `hsla(${f.hue}, 95%, 55%, 0)`)
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2)
        ctx.fill()

        // Shimmering water reflection aligned with the firework
        const reflY = waterTop + 18 + (f.y / height) * 32
        ctx.save()
        ctx.translate(f.x, reflY)
        ctx.scale(1.45, 0.22)
        const reflGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, f.radius * 0.95)
        reflGrad.addColorStop(0, `hsla(${f.hue}, 95%, ${dark ? 70 : 52}%, ${f.alpha * (dark ? 0.42 : 0.22)})`)
        reflGrad.addColorStop(1, `hsla(${f.hue}, 95%, 55%, 0)`)
        ctx.fillStyle = reflGrad
        ctx.beginPath()
        ctx.arc(0, 0, f.radius * 0.95, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }

      // 2. Update & draw ascending rockets (curving slightly with gravity)
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i]
        r.x += r.vx * dt
        r.y += r.vy * dt
        r.vy += 0.085 * dt
        r.trail.push({ x: r.x, y: r.y })
        if (r.trail.length > 14) r.trail.shift()

        // Draw tapered rocket tail
        if (r.trail.length > 1) {
          for (let j = 1; j < r.trail.length; j++) {
            const p0 = r.trail[j - 1]
            const p1 = r.trail[j]
            const t = j / r.trail.length
            ctx.beginPath()
            ctx.moveTo(p0.x, p0.y)
            ctx.lineTo(p1.x, p1.y)
            ctx.strokeStyle = `hsla(42, 100%, ${dark ? 78 : 52}%, ${t * (dark ? 0.72 : 0.55)})`
            ctx.lineWidth = t * 2.2
            ctx.lineCap = 'round'
            ctx.stroke()
          }
        }

        // Rocket head glow
        ctx.fillStyle = dark ? 'rgba(255, 250, 220, 0.95)' : 'rgba(217, 119, 6, 0.9)'
        ctx.beginPath()
        ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2)
        ctx.fill()

        if (r.vy >= -0.75 || r.y <= r.targetY) {
          spawnBurst(r.x, r.y, r.hue)
          rockets.splice(i, 1)
        }
      }

      // 3. Update & draw curved Hanabi spark trails
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i]
        const dragPow = Math.pow(s.drag, dt)
        s.vx *= dragPow
        s.vy = s.vy * dragPow + s.gravity * dt
        s.x += s.vx * dt
        s.y += s.vy * dt
        s.alpha -= s.decay * dt

        s.trail.push({ x: s.x, y: s.y })
        if (s.trail.length > s.maxTrail) s.trail.shift()

        if (s.alpha <= 0.02 || s.y > waterTop + 20) {
          sparks.splice(i, 1)
          continue
        }

        let drawAlpha = s.alpha
        if (s.twinkle && s.alpha < 0.65) {
          s.twinklePhase += 0.45 * dt
          drawAlpha *= 0.55 + 0.45 * Math.sin(s.twinklePhase)
        }

        const lightAdjust = dark ? s.lightness : Math.max(38, s.lightness - 20)
        const opacityScale = dark ? 1 : 0.78

        // Draw smooth multi-segment curved parabolic trail
        if (s.trail.length > 1) {
          for (let j = 1; j < s.trail.length; j++) {
            const p0 = s.trail[j - 1]
            const p1 = s.trail[j]
            const t = j / s.trail.length
            ctx.beginPath()
            ctx.moveTo(p0.x, p0.y)
            ctx.lineTo(p1.x, p1.y)
            ctx.strokeStyle = `hsla(${s.hue}, ${s.saturation}%, ${lightAdjust}%, ${drawAlpha * t * t * 0.85 * opacityScale})`
            ctx.lineWidth = Math.max(0.5, s.size * t * 0.92)
            ctx.lineCap = 'round'
            ctx.stroke()
          }
        }

        // Bright incandescent spark tip
        ctx.fillStyle = `hsla(${s.hue}, 100%, ${dark ? 92 : lightAdjust}%, ${drawAlpha * opacityScale})`
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.size * 0.78, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.globalCompositeOperation = 'source-over'
    }

    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointerdown', onPointerDown)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 w-full h-full"
      aria-hidden="true"
    />
  )
}
