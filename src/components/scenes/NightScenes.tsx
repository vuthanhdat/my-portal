import { RAIN_DROPS, RAIN_RIPPLES, SCENE_CONTAINER_STYLE, STARS } from './sceneData'

export function AuroraScene({ isDark }: { isDark: boolean }) {
  return (
    <div
      style={SCENE_CONTAINER_STYLE}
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

export function CyberScene({ isDark }: { isDark: boolean }) {
  const gridColor = isDark ? 'rgba(34, 211, 238, 0.2)' : 'rgba(79, 70, 229, 0.16)'
  return (
    <div
      style={SCENE_CONTAINER_STYLE}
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

export function RainScene({ isDark }: { isDark: boolean }) {
  return (
    <div
      style={SCENE_CONTAINER_STYLE}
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
