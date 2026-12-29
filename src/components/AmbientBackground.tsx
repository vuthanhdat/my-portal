import { useEffect, useRef } from 'react'

export type SceneTheme =
  | 'paper'
  | 'summer'
  | 'sunset'
  | 'cosmos'
  | 'aurora'
  | 'sakura'
  | 'cyber'
  | 'rain'

export interface SceneThemeMeta {
  id: SceneTheme
  preferredDark: boolean
  swatchGradient: string
  themeColorLight: string
  themeColorDark: string
}

export const SCENE_THEMES: SceneThemeMeta[] = [
  {
    id: 'paper',
    preferredDark: false,
    swatchGradient: 'linear-gradient(135deg, #f7f6f2 0%, #d6d3d1 55%, #292524 100%)',
    themeColorLight: '#f7f6f2',
    themeColorDark: '#121211',
  },
  {
    id: 'summer',
    preferredDark: false,
    swatchGradient: 'linear-gradient(135deg, #34d399 0%, #2dd4bf 48%, #38bdf8 100%)',
    themeColorLight: '#eafaf6',
    themeColorDark: '#06191d',
  },
  {
    id: 'sunset',
    preferredDark: false,
    swatchGradient: 'linear-gradient(135deg, #fbbf24 0%, #fb7185 52%, #a855f7 100%)',
    themeColorLight: '#fff1e6',
    themeColorDark: '#170c14',
  },
  {
    id: 'cosmos',
    preferredDark: true,
    swatchGradient: 'linear-gradient(135deg, #090d24 0%, #1e1b4b 55%, #f59e0b 100%)',
    themeColorLight: '#eef2ff',
    themeColorDark: '#060813',
  },
  {
    id: 'aurora',
    preferredDark: true,
    swatchGradient: 'linear-gradient(135deg, #042f2e 0%, #10b981 50%, #38bdf8 100%)',
    themeColorLight: '#e8faf4',
    themeColorDark: '#040d17',
  },
  {
    id: 'sakura',
    preferredDark: false,
    swatchGradient: 'linear-gradient(135deg, #ffe4e6 0%, #f472b6 55%, #c084fc 100%)',
    themeColorLight: '#fff5f7',
    themeColorDark: '#150d17',
  },
  {
    id: 'cyber',
    preferredDark: true,
    swatchGradient: 'linear-gradient(135deg, #090b1a 0%, #06b6d4 52%, #a855f7 100%)',
    themeColorLight: '#eef2ff',
    themeColorDark: '#070814',
  },
  {
    id: 'rain',
    preferredDark: true,
    swatchGradient: 'linear-gradient(135deg, #0f172a 0%, #38bdf8 52%, #f59e0b 100%)',
    themeColorLight: '#edf2f7',
    themeColorDark: '#0a0f1a',
  },
]

const STARS = [
  { x: 6, y: 9, r: 1.3, group: 0 },
  { x: 14, y: 21, r: 0.9, group: 1 },
  { x: 22, y: 7, r: 1.5, group: 2 },
  { x: 29, y: 31, r: 1.0, group: 0 },
  { x: 37, y: 14, r: 1.2, group: 1 },
  { x: 45, y: 6, r: 0.9, group: 2 },
  { x: 52, y: 24, r: 1.4, group: 0 },
  { x: 61, y: 11, r: 1.1, group: 1 },
  { x: 68, y: 5, r: 1.6, group: 2 },
  { x: 83, y: 9, r: 1.1, group: 0 },
  { x: 91, y: 18, r: 1.5, group: 1 },
  { x: 95, y: 34, r: 0.9, group: 2 },
  { x: 9, y: 44, r: 1.1, group: 2 },
  { x: 18, y: 58, r: 1.4, group: 0 },
  { x: 26, y: 72, r: 0.9, group: 1 },
  { x: 34, y: 49, r: 1.2, group: 2 },
  { x: 43, y: 66, r: 1.0, group: 0 },
  { x: 56, y: 53, r: 1.3, group: 1 },
  { x: 64, y: 77, r: 1.1, group: 2 },
  { x: 76, y: 62, r: 1.5, group: 0 },
  { x: 87, y: 51, r: 1.0, group: 1 },
  { x: 93, y: 73, r: 1.3, group: 2 },
  { x: 7, y: 84, r: 1.2, group: 1 },
  { x: 16, y: 92, r: 0.9, group: 2 },
  { x: 39, y: 88, r: 1.4, group: 0 },
  { x: 51, y: 94, r: 1.0, group: 1 },
  { x: 71, y: 89, r: 1.3, group: 2 },
  { x: 84, y: 85, r: 1.1, group: 0 },
  { x: 12, y: 33, r: 0.8, group: 1 },
  { x: 49, y: 38, r: 0.9, group: 2 },
  { x: 79, y: 40, r: 1.2, group: 0 },
  { x: 62, y: 36, r: 0.85, group: 1 },
]

interface PlanetSpec {
  name: string
  diameter: number
  duration: string
  initialAngle: number
  size: number
  colorClass: string
  glow: string
  hasMoon?: boolean
  hasRing?: boolean
  dashed?: boolean
}

const PLANETS: PlanetSpec[] = [
  {
    name: 'Mercury',
    diameter: 108,
    duration: '18s',
    initialAngle: 35,
    size: 5,
    colorClass: 'bg-stone-300',
    glow: '0 0 8px rgba(214,211,209,0.6)',
  },
  {
    name: 'Venus',
    diameter: 166,
    duration: '29s',
    initialAngle: 145,
    size: 7,
    colorClass: 'bg-amber-200',
    glow: '0 0 12px rgba(252,211,77,0.7)',
  },
  {
    name: 'Earth',
    diameter: 238,
    duration: '42s',
    initialAngle: 235,
    size: 8.5,
    colorClass: 'bg-sky-400',
    glow: '0 0 14px rgba(56,189,248,0.8)',
    hasMoon: true,
  },
  {
    name: 'Mars',
    diameter: 316,
    duration: '58s',
    initialAngle: 75,
    size: 6.5,
    colorClass: 'bg-rose-400',
    glow: '0 0 11px rgba(251,113,133,0.7)',
    dashed: true,
  },
  {
    name: 'Jupiter',
    diameter: 430,
    duration: '88s',
    initialAngle: 305,
    size: 13,
    colorClass: 'bg-gradient-to-br from-amber-200 via-orange-400 to-amber-700',
    glow: '0 0 18px rgba(251,146,60,0.65)',
  },
  {
    name: 'Saturn',
    diameter: 560,
    duration: '122s',
    initialAngle: 188,
    size: 11,
    colorClass: 'bg-gradient-to-br from-amber-100 via-amber-300 to-yellow-600',
    glow: '0 0 16px rgba(253,224,71,0.55)',
    hasRing: true,
  },
  {
    name: 'Uranus',
    diameter: 696,
    duration: '158s',
    initialAngle: 118,
    size: 8.5,
    colorClass: 'bg-cyan-300',
    glow: '0 0 14px rgba(103,232,249,0.6)',
    dashed: true,
  },
  {
    name: 'Neptune',
    diameter: 840,
    duration: '200s',
    initialAngle: 268,
    size: 8,
    colorClass: 'bg-indigo-400',
    glow: '0 0 14px rgba(129,140,248,0.65)',
  },
]

const FLOATING_MOTES = [
  { left: '12%', bottom: '8%', size: 6, delay: '0s', duration: '13s' },
  { left: '26%', bottom: '14%', size: 9, delay: '2.5s', duration: '16s' },
  { left: '42%', bottom: '6%', size: 5, delay: '5s', duration: '12s' },
  { left: '58%', bottom: '18%', size: 8, delay: '1.2s', duration: '15s' },
  { left: '74%', bottom: '10%', size: 7, delay: '3.8s', duration: '14s' },
  { left: '88%', bottom: '16%', size: 10, delay: '6.4s', duration: '17s' },
]

const SAKURA_PETALS = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 6.7 + 4) % 98}%`,
  size: 8 + (i % 4) * 3,
  delay: `${(i * 0.95) % 12}s`,
  duration: `${11 + (i % 5) * 2.4}s`,
}))

const RAIN_DROPS = Array.from({ length: 24 }, (_, i) => ({
  left: `${(i * 4.3 + 3) % 103}%`,
  height: 38 + (i % 4) * 16,
  delay: `${(i * 0.17) % 2.2}s`,
  duration: `${1.05 + (i % 3) * 0.25}s`,
  opacity: 0.18 + (i % 3) * 0.12,
}))

const RAIN_RIPPLES = [
  { left: '18%', bottom: '9%', delay: '0s' },
  { left: '46%', bottom: '6%', delay: '1.5s' },
  { left: '74%', bottom: '11%', delay: '2.8s' },
  { left: '86%', bottom: '5%', delay: '0.8s' },
]

const CONTAINER_STYLE = { contain: 'strict' } as const

export function AmbientBackground({
  scene,
  isDark,
}: {
  scene: SceneTheme
  isDark: boolean
}) {
  const parallaxRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scene !== 'cosmos') return
    let rafId = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        if (!parallaxRef.current) return
        const nx = (e.clientX / window.innerWidth - 0.5) * -16
        const ny = (e.clientY / window.innerHeight - 0.5) * -16
        parallaxRef.current.style.transform = `translate3d(${nx.toFixed(1)}px, ${ny.toFixed(1)}px, 0)`
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onMove)
    }
  }, [scene])

  // 1. PAPER
  if (scene === 'paper') {
    return (
      <div
        style={CONTAINER_STYLE}
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute inset-0 editorial-paper-dots" />
        <div className="absolute inset-0 paper-grain" />
      </div>
    )
  }

  // 2. SUMMER (Pre-feathered radial gradients — zero Gaussian blur lag)
  if (scene === 'summer') {
    return (
      <div
        style={CONTAINER_STYLE}
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className={`absolute inset-0 ${
            isDark
              ? 'bg-gradient-to-br from-[#041518] via-[#072227] to-[#061821]'
              : 'bg-gradient-to-br from-[#dcfbf2] via-[#ebf9ff] to-[#f1fce3]'
          }`}
        />
        <div
          className="absolute -top-28 -left-20 w-[780px] h-[560px] opacity-55 dark:opacity-25 rotate-[-14deg]"
          style={{
            background: isDark
              ? 'radial-gradient(ellipse at 30% 30%, rgba(45,212,191,0.22) 0%, rgba(45,212,191,0.05) 45%, transparent 72%)'
              : 'radial-gradient(ellipse at 30% 30%, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.25) 45%, transparent 72%)',
          }}
        />
        <div
          className="absolute -top-32 right-[2%] w-[640px] h-[640px] rounded-full will-change-transform animate-drift-a"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(20,184,166,0.22) 0%, rgba(16,185,129,0.08) 42%, transparent 70%)'
              : 'radial-gradient(circle, rgba(45,212,191,0.32) 0%, rgba(56,189,248,0.14) 42%, transparent 70%)',
          }}
        />
        <div
          className="absolute top-[28%] -left-36 w-[620px] h-[620px] rounded-full will-change-transform animate-drift-b"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(52,211,153,0.16) 0%, rgba(14,165,233,0.06) 42%, transparent 70%)'
              : 'radial-gradient(circle, rgba(110,231,183,0.34) 0%, rgba(163,230,53,0.12) 42%, transparent 70%)',
          }}
        />
        <svg
          viewBox="0 0 420 340"
          className="absolute -top-8 -right-10 w-[340px] sm:w-[440px] opacity-[0.13] dark:opacity-[0.16] text-teal-700 dark:text-teal-300 will-change-transform animate-wave-sway"
          fill="currentColor"
        >
          <path d="M420,0 C340,22 268,68 210,136 C254,118 305,108 358,108 C285,144 226,192 184,252 C238,232 296,222 362,226 C306,262 262,298 232,338 L420,340 Z" />
          <path
            d="M350,0 C272,18 202,54 148,108 C192,94 242,86 292,88 C222,122 164,166 122,220 C172,204 228,196 286,200 L420,120 L420,0 Z"
            opacity="0.55"
          />
        </svg>
        <svg
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 w-[106%] h-36 sm:h-48 will-change-transform animate-wave-sway opacity-60 dark:opacity-35"
        >
          <path
            d="M0,128 C240,182 460,72 720,124 C980,176 1200,84 1440,128 L1440,220 L0,220 Z"
            fill={isDark ? 'rgba(20, 184, 166, 0.14)' : 'rgba(45, 212, 191, 0.22)'}
          />
          <path
            d="M0,162 C280,118 540,196 820,152 C1080,110 1280,172 1440,154 L1440,220 L0,220 Z"
            fill={isDark ? 'rgba(56, 189, 248, 0.14)' : 'rgba(56, 189, 248, 0.22)'}
          />
        </svg>
        {FLOATING_MOTES.map((m, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-white/80 dark:bg-teal-300/45 will-change-transform animate-mote"
            style={{
              left: m.left,
              bottom: m.bottom,
              width: `${m.size}px`,
              height: `${m.size}px`,
              animationDelay: m.delay,
              animationDuration: m.duration,
            }}
          />
        ))}
        <div className="absolute inset-0 paper-grain" />
      </div>
    )
  }

  // 3. SUNSET
  if (scene === 'sunset') {
    return (
      <div
        style={CONTAINER_STYLE}
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className={`absolute inset-0 ${
            isDark
              ? 'bg-gradient-to-b from-[#130917] via-[#26101e] to-[#3c1722]'
              : 'bg-gradient-to-b from-[#f6e8ff] via-[#ffe2d6] to-[#ffd2b3]'
          }`}
        />
        <div
          className="absolute -top-36 left-[6%] w-[720px] h-[520px] rounded-full will-change-transform animate-drift-b"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(168,85,247,0.18) 0%, rgba(244,63,94,0.08) 44%, transparent 70%)'
              : 'radial-gradient(circle, rgba(251,113,133,0.25) 0%, rgba(192,132,252,0.12) 44%, transparent 70%)',
          }}
        />
        <div
          className="absolute bottom-[-120px] right-[0%] w-[780px] h-[600px] rounded-full will-change-transform animate-drift-a"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(249,115,22,0.3) 0%, rgba(225,29,72,0.14) 44%, transparent 70%)'
              : 'radial-gradient(circle, rgba(251,146,60,0.4) 0%, rgba(251,113,133,0.18) 44%, transparent 70%)',
          }}
        />
        <div className="absolute bottom-[68px] sm:bottom-[86px] right-[10%] sm:right-[14%] flex items-center justify-center">
          <div
            className="absolute w-80 h-80 sm:w-[420px] sm:h-[420px] rounded-full will-change-transform animate-sun-pulse"
            style={{
              background: isDark
                ? 'radial-gradient(circle, rgba(249,115,22,0.26) 0%, rgba(249,115,22,0.08) 45%, transparent 70%)'
                : 'radial-gradient(circle, rgba(251,146,60,0.34) 0%, rgba(251,146,60,0.1) 45%, transparent 70%)',
            }}
          />
          <div className="absolute w-48 h-48 sm:w-64 sm:h-64 rounded-full border border-orange-300/35 dark:border-orange-400/20 will-change-transform animate-sun-pulse" />
          <div
            className="w-28 h-28 sm:w-36 sm:h-36 rounded-full will-change-transform animate-sun-pulse"
            style={{
              background: isDark
                ? 'linear-gradient(180deg, #fde047 0%, #fb923c 48%, #e11d48 100%)'
                : 'linear-gradient(180deg, #fff7ed 0%, #fdba74 42%, #fb7185 100%)',
              boxShadow: isDark
                ? '0 0 65px rgba(249, 115, 22, 0.5)'
                : '0 0 60px rgba(251, 146, 60, 0.55)',
            }}
          />
        </div>
        <svg
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 w-full h-32 sm:h-44"
        >
          <path
            d="M0,148 C210,106 390,164 620,132 C860,98 1110,74 1440,128 L1440,240 L0,240 Z"
            fill={isDark ? 'rgba(44, 16, 29, 0.72)' : 'rgba(251, 146, 60, 0.22)'}
          />
          <path
            d="M0,184 C290,150 530,198 840,168 C1090,144 1275,162 1440,180 L1440,240 L0,240 Z"
            fill={isDark ? 'rgba(23, 10, 19, 0.9)' : 'rgba(244, 63, 94, 0.16)'}
          />
        </svg>
        {FLOATING_MOTES.map((m, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-amber-300/80 dark:bg-amber-400/55 will-change-transform animate-mote"
            style={{
              left: m.left,
              bottom: m.bottom,
              width: `${Math.max(4, m.size - 2)}px`,
              height: `${Math.max(4, m.size - 2)}px`,
              animationDelay: m.delay,
              animationDuration: m.duration,
            }}
          />
        ))}
        <div className="absolute inset-0 paper-grain" />
      </div>
    )
  }

  // 4. AURORA BOREALIS
  if (scene === 'aurora') {
    return (
      <div
        style={CONTAINER_STYLE}
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className={`absolute inset-0 ${
            isDark
              ? 'bg-gradient-to-b from-[#020913] via-[#051525] to-[#071f2a]'
              : 'bg-gradient-to-b from-[#dffaf2] via-[#e8f6ff] to-[#f4fbf8]'
          }`}
        />

        <svg className="absolute inset-0 w-full h-3/4" preserveAspectRatio="none">
          {STARS.slice(0, 22).map((s, idx) => (
            <circle
              key={idx}
              cx={`${s.x}%`}
              cy={`${s.y}%`}
              r={s.r * 0.9}
              fill={isDark ? '#e2e8f0' : '#0d9488'}
              className="animate-twinkle"
              style={{
                animationDelay: `${idx * 0.35}s`,
                opacity: isDark ? 0.65 : 0.25,
              }}
            />
          ))}
        </svg>

        {/* Soft pre-feathered Aurora Curtains (zero filter:blur needed!) */}
        <div
          className="absolute -top-28 -left-[15%] w-[130%] h-[480px] will-change-transform animate-aurora"
          style={{
            background: isDark
              ? 'radial-gradient(ellipse 75% 55% at 45% 38%, rgba(16,185,129,0.34) 0%, rgba(56,189,248,0.22) 42%, rgba(168,85,247,0.12) 66%, transparent 85%)'
              : 'radial-gradient(ellipse 75% 55% at 45% 38%, rgba(16,185,129,0.28) 0%, rgba(56,189,248,0.18) 44%, transparent 82%)',
          }}
        />
        <div
          className="absolute top-[2%] -right-[12%] w-[115%] h-[420px] will-change-transform animate-aurora"
          style={{
            animationDelay: '-6s',
            animationDuration: '21s',
            background: isDark
              ? 'radial-gradient(ellipse 68% 48% at 62% 40%, rgba(45,212,191,0.28) 0%, rgba(139,92,246,0.18) 46%, transparent 82%)'
              : 'radial-gradient(ellipse 68% 48% at 62% 40%, rgba(45,212,191,0.24) 0%, rgba(168,85,247,0.14) 46%, transparent 82%)',
          }}
        />

        <svg
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 w-full h-32 sm:h-44"
        >
          <polygon
            points="0,240 0,170 190,95 370,165 590,72 820,162 1060,84 1270,152 1440,108 1440,240"
            fill={isDark ? 'rgba(6, 24, 38, 0.75)' : 'rgba(20, 184, 166, 0.12)'}
          />
          <polygon
            points="0,240 120,155 310,195 510,124 740,196 960,118 1190,188 1440,136 1440,240"
            fill={isDark ? 'rgba(3, 12, 22, 0.94)' : 'rgba(15, 118, 110, 0.14)'}
          />
        </svg>

        <div className="absolute inset-0 paper-grain" />
      </div>
    )
  }

  // 5. SAKURA DAWN
  if (scene === 'sakura') {
    return (
      <div
        style={CONTAINER_STYLE}
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className={`absolute inset-0 ${
            isDark
              ? 'bg-gradient-to-b from-[#110a15] via-[#1c1022] to-[#261326]'
              : 'bg-gradient-to-b from-[#fff5f8] via-[#fdebf2] to-[#f4effe]'
          }`}
        />

        <div className="absolute top-[13%] right-[12%] sm:right-[16%] flex items-center justify-center">
          <div
            className="absolute w-72 h-72 rounded-full will-change-transform animate-sun-pulse"
            style={{
              background: isDark
                ? 'radial-gradient(circle, rgba(244,114,182,0.22) 0%, transparent 68%)'
                : 'radial-gradient(circle, rgba(244,114,182,0.28) 0%, transparent 68%)',
            }}
          />
          <div
            className="w-28 h-28 sm:w-36 sm:h-36 rounded-full will-change-transform animate-sun-pulse"
            style={{
              background: isDark
                ? 'radial-gradient(circle at 35% 35%, #fce7f3 0%, #f472b6 55%, #be185d 100%)'
                : 'linear-gradient(180deg, #ffe4e6 0%, #fbcfe8 55%, #f9a8d4 100%)',
              boxShadow: isDark
                ? '0 0 50px rgba(244, 114, 182, 0.38)'
                : '0 0 50px rgba(244, 114, 182, 0.42)',
            }}
          />
        </div>

        <svg
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 w-full h-36 sm:h-48"
        >
          <path
            d="M0,190 Q420,165 660,74 Q720,52 780,74 Q1020,165 1440,190 L1440,240 L0,240 Z"
            fill={isDark ? 'rgba(44, 21, 48, 0.65)' : 'rgba(244, 114, 182, 0.14)'}
          />
          <path
            d="M0,204 C360,174 720,216 1080,182 C1240,168 1360,184 1440,196 L1440,240 L0,240 Z"
            fill={isDark ? 'rgba(21, 11, 24, 0.88)' : 'rgba(192, 132, 252, 0.13)'}
          />
        </svg>

        {SAKURA_PETALS.map((p, idx) => (
          <svg
            key={idx}
            viewBox="0 0 20 20"
            className="absolute top-0 will-change-transform animate-petal"
            style={{
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          >
            <path
              d="M10,1 C15,4 18,9 14,15 C12,18 10,16 10,14 C10,16 8,18 6,15 C2,9 5,4 10,1 Z"
              fill={isDark ? 'rgba(249, 168, 212, 0.6)' : 'rgba(244, 114, 182, 0.55)'}
            />
          </svg>
        ))}

        <div className="absolute inset-0 paper-grain" />
      </div>
    )
  }

  // 6. CYBER HOLO-GRID
  if (scene === 'cyber') {
    const gridColor = isDark ? 'rgba(34, 211, 238, 0.2)' : 'rgba(79, 70, 229, 0.16)'
    return (
      <div
        style={CONTAINER_STYLE}
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className={`absolute inset-0 ${
            isDark
              ? 'bg-gradient-to-b from-[#04050e] via-[#090b1f] to-[#110c29]'
              : 'bg-gradient-to-b from-[#eef2ff] via-[#e0e7ff] to-[#fae8ff]'
          }`}
        />

        <div
          className="absolute top-[22%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[740px] h-[420px] rounded-full"
          style={{
            background: isDark
              ? 'radial-gradient(ellipse, rgba(6,182,212,0.2) 0%, rgba(168,85,247,0.12) 45%, transparent 72%)'
              : 'radial-gradient(ellipse, rgba(6,182,212,0.18) 0%, rgba(168,85,247,0.12) 45%, transparent 72%)',
          }}
        />
        <div
          className="absolute top-[28%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full border border-cyan-400/10 dark:border-cyan-400/15 will-change-transform animate-orbit"
          style={{ animationDuration: '90s' }}
        />
        <div
          className="absolute top-[28%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] rounded-full border border-dashed border-purple-400/15 dark:border-purple-400/20 will-change-transform animate-orbit"
          style={{ animationDuration: '60s' }}
        />

        <div
          className="absolute left-0 right-0 bottom-[42%] h-[1.5px]"
          style={{
            background: isDark
              ? 'linear-gradient(90deg, transparent 5%, rgba(34,211,238,0.55) 35%, rgba(217,70,239,0.65) 65%, transparent 95%)'
              : 'linear-gradient(90deg, transparent 5%, rgba(6,182,212,0.4) 50%, transparent 95%)',
            boxShadow: isDark ? '0 0 20px rgba(34,211,238,0.55)' : 'none',
          }}
        />

        <div
          className="cyber-grid-plane will-change-transform"
          style={{
            backgroundImage: `linear-gradient(to right, ${gridColor} 1px, transparent 1px), linear-gradient(to bottom, ${gridColor} 1px, transparent 1px)`,
          }}
        />

        <div className="absolute inset-0 paper-grain" />
      </div>
    )
  }

  // 7. MIDNIGHT RAIN & NEON CITY BOKEH
  if (scene === 'rain') {
    return (
      <div
        style={CONTAINER_STYLE}
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className={`absolute inset-0 ${
            isDark
              ? 'bg-gradient-to-b from-[#070b14] via-[#0d1524] to-[#111c2d]'
              : 'bg-gradient-to-b from-[#e2e8f0] via-[#edf2f7] to-[#f8fafc]'
          }`}
        />

        <div
          className="absolute top-[8%] left-[6%] w-[420px] h-[420px] rounded-full will-change-transform animate-drift-a"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(56,189,248,0.18) 0%, rgba(56,189,248,0.05) 45%, transparent 70%)'
              : 'radial-gradient(circle, rgba(56,189,248,0.2) 0%, transparent 68%)',
          }}
        />
        <div
          className="absolute top-[32%] right-[6%] w-[460px] h-[460px] rounded-full will-change-transform animate-drift-b"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(245,158,11,0.16) 0%, rgba(244,63,94,0.08) 45%, transparent 70%)'
              : 'radial-gradient(circle, rgba(251,191,36,0.18) 0%, transparent 68%)',
          }}
        />
        <div
          className="absolute bottom-[4%] left-[32%] w-[500px] h-[380px] rounded-full will-change-transform animate-drift-a"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(99,102,241,0.16) 0%, rgba(16,185,129,0.08) 45%, transparent 70%)'
              : 'radial-gradient(circle, rgba(99,102,241,0.14) 0%, transparent 68%)',
          }}
        />

        {RAIN_DROPS.map((d, idx) => (
          <span
            key={idx}
            className="absolute top-0 w-[1px] rotate-[5deg] will-change-transform animate-rain"
            style={{
              left: d.left,
              height: `${d.height}px`,
              animationDelay: d.delay,
              animationDuration: d.duration,
              background: isDark
                ? `linear-gradient(to bottom, transparent, rgba(186, 230, 253, ${d.opacity}))`
                : `linear-gradient(to bottom, transparent, rgba(71, 85, 105, ${d.opacity}))`,
            }}
          />
        ))}

        {RAIN_RIPPLES.map((r, idx) => (
          <span
            key={idx}
            className="absolute w-16 h-4 rounded-full border border-sky-300/30 dark:border-sky-300/25 will-change-transform animate-ripple"
            style={{
              left: r.left,
              bottom: r.bottom,
              animationDelay: r.delay,
            }}
          />
        ))}

        <div className="absolute inset-0 paper-grain" />
      </div>
    )
  }

  // 8. COSMOS — Living Solar System Orrery & Deep Space Observatory
  return (
    <div
      style={CONTAINER_STYLE}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 85% 75% at 72% 28%, #151e42 0%, #090d22 48%, #040610 100%)'
            : 'radial-gradient(ellipse 85% 75% at 72% 28%, #e0e7ff 0%, #eef2ff 50%, #f8fafc 100%)',
        }}
      />

      <div
        className="absolute -top-28 left-[4%] w-[620px] h-[500px] rounded-full will-change-transform animate-drift-a"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, rgba(14,165,233,0.05) 45%, transparent 70%)'
            : 'radial-gradient(circle, rgba(99,102,241,0.14) 0%, rgba(56,189,248,0.06) 45%, transparent 70%)',
        }}
      />
      <div
        className="absolute bottom-[-120px] left-[18%] w-[660px] h-[500px] rounded-full will-change-transform animate-drift-b"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(139,92,246,0.12) 0%, rgba(236,72,153,0.04) 45%, transparent 70%)'
            : 'radial-gradient(circle, rgba(168,85,247,0.11) 0%, transparent 68%)',
        }}
      />

      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
        {STARS.map((s, idx) => (
          <circle
            key={idx}
            cx={`${s.x}%`}
            cy={`${s.y}%`}
            r={s.r}
            fill={isDark ? '#f8fafc' : '#6366f1'}
            className="animate-twinkle"
            style={{
              animationDelay: `${s.group * 1.4 + (idx % 4) * 0.4}s`,
              animationDuration: `${3.6 + s.group * 1.3}s`,
              opacity: isDark ? 0.75 : 0.35,
            }}
          />
        ))}
      </svg>

      <div
        className="absolute top-[11%] right-[16%] w-28 h-[1.5px] rounded-full will-change-transform animate-comet"
        style={{
          background: isDark
            ? 'linear-gradient(90deg, rgba(255,255,255,0.95), rgba(125,211,252,0.4), transparent)'
            : 'linear-gradient(90deg, rgba(79,70,229,0.7), rgba(99,102,241,0.2), transparent)',
          animationDelay: '1.8s',
        }}
      />
      <div
        className="absolute top-[34%] right-[4%] w-24 h-[1px] rounded-full will-change-transform animate-comet"
        style={{
          background: isDark
            ? 'linear-gradient(90deg, rgba(253,224,71,0.9), rgba(255,255,255,0.3), transparent)'
            : 'linear-gradient(90deg, rgba(245,158,11,0.65), transparent)',
          animationDelay: '7.2s',
          animationDuration: '14s',
        }}
      />

      <div
        ref={parallaxRef}
        className="absolute inset-0 will-change-transform transition-transform duration-300 ease-out"
      >
        <div className="absolute top-[24%] left-[68%] sm:left-[71%] -translate-x-1/2 -translate-y-1/2 w-0 h-0 flex items-center justify-center">
          <div
            className={`absolute w-[960px] h-[1px] rotate-[-18deg] ${
              isDark ? 'bg-white/[0.04]' : 'bg-indigo-900/[0.05]'
            }`}
          />
          <div
            className={`absolute w-[1px] h-[960px] rotate-[-18deg] ${
              isDark ? 'bg-white/[0.04]' : 'bg-indigo-900/[0.05]'
            }`}
          />

          <div className="relative flex items-center justify-center">
            <div
              className="absolute w-48 h-48 rounded-full will-change-transform animate-sun-pulse"
              style={{
                background: isDark
                  ? 'radial-gradient(circle, rgba(251,191,36,0.38) 0%, rgba(249,115,22,0.12) 45%, transparent 70%)'
                  : 'radial-gradient(circle, rgba(251,191,36,0.42) 0%, rgba(251,146,60,0.12) 45%, transparent 70%)',
              }}
            />
            <div
              className="relative w-11 h-11 rounded-full will-change-transform animate-sun-pulse"
              style={{
                background:
                  'radial-gradient(circle at 35% 35%, #fef9c3 0%, #fbbf24 45%, #ea580c 100%)',
                boxShadow: isDark
                  ? '0 0 34px rgba(251, 191, 36, 0.8), 0 0 70px rgba(249, 115, 22, 0.35)'
                  : '0 0 28px rgba(245, 158, 11, 0.6)',
              }}
            />
          </div>

          {PLANETS.map((planet) => (
            <div
              key={planet.name}
              className={`absolute rounded-full border ${
                planet.dashed ? 'border-dashed' : 'border-solid'
              } ${
                isDark ? 'border-slate-300/[0.11]' : 'border-indigo-950/[0.11]'
              }`}
              style={{
                width: `${planet.diameter}px`,
                height: `${planet.diameter}px`,
              }}
            >
              <div
                className="w-full h-full"
                style={{ transform: `rotate(${planet.initialAngle}deg)` }}
              >
                <div
                  className="w-full h-full will-change-transform animate-orbit relative"
                  style={{ animationDuration: planet.duration }}
                >
                  <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                    <div
                      className={`rounded-full ${planet.colorClass}`}
                      style={{
                        width: `${planet.size}px`,
                        height: `${planet.size}px`,
                        boxShadow: planet.glow,
                      }}
                    />

                    {planet.hasRing && (
                      <div className="absolute w-[24px] h-[8px] rounded-full border-[1.5px] border-amber-200/75 dark:border-amber-200/80 rotate-[-24deg]" />
                    )}

                    {planet.hasMoon && (
                      <div
                        className="absolute w-[22px] h-[22px] rounded-full border border-white/15 will-change-transform animate-orbit"
                        style={{ animationDuration: '5.5s' }}
                      >
                        <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 w-[2.5px] h-[2.5px] rounded-full bg-slate-200 shadow-[0_0_4px_#fff]" />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute inset-0 paper-grain" />
    </div>
  )
}
