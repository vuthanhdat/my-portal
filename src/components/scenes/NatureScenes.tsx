import { FLOATING_MOTES, SAKURA_PETALS, SCENE_CONTAINER_STYLE } from './sceneData'

export function PaperScene() {
  return (
    <div
      style={SCENE_CONTAINER_STYLE}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute inset-0 editorial-paper-dots" />
      <div className="absolute inset-0 paper-grain" />
    </div>
  )
}

export function SummerScene({ isDark }: { isDark: boolean }) {
  return (
    <div
      style={SCENE_CONTAINER_STYLE}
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

export function SunsetScene({ isDark }: { isDark: boolean }) {
  return (
    <div
      style={SCENE_CONTAINER_STYLE}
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

export function SakuraScene({ isDark }: { isDark: boolean }) {
  return (
    <div
      style={SCENE_CONTAINER_STYLE}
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
