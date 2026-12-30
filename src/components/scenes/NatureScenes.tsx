import {
  FLOATING_MOTES,
  SAKURA_PETALS,
  SCENE_CONTAINER_STYLE,
  SUMMER_BIRDS,
  SUMMER_SPARKLES,
} from './sceneData'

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
      {/* Sunlit coastal sky gradient */}
      <div
        className={`absolute inset-0 ${
          isDark
            ? 'bg-gradient-to-b from-[#03131c] via-[#06222c] to-[#083038]'
            : 'bg-gradient-to-b from-[#bfeaff] via-[#def8ff] to-[#e9fdf3]'
        }`}
      />

      {/* Diagonal warm sunbeams */}
      <div
        className="absolute -top-24 right-[4%] w-[520px] h-[680px] rotate-[24deg] opacity-60 dark:opacity-25"
        style={{
          background: isDark
            ? 'linear-gradient(180deg, rgba(45,212,191,0.22) 0%, rgba(56,189,248,0.06) 52%, transparent 82%)'
            : 'linear-gradient(180deg, rgba(254,240,138,0.45) 0%, rgba(255,255,255,0.24) 48%, transparent 80%)',
        }}
      />
      <div
        className="absolute -top-32 right-[18%] w-[360px] h-[620px] rotate-[34deg] opacity-45 dark:opacity-20"
        style={{
          background: isDark
            ? 'linear-gradient(180deg, rgba(56,189,248,0.18) 0%, transparent 75%)'
            : 'linear-gradient(180deg, rgba(255,255,255,0.55) 0%, rgba(254,249,195,0.18) 45%, transparent 78%)',
        }}
      />

      {/* Radiant summer sun / tropical moon */}
      <div className="absolute top-[9%] right-[12%] sm:right-[15%] flex items-center justify-center">
        <div
          className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full will-change-transform animate-sun-pulse"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(45,212,191,0.22) 0%, rgba(56,189,248,0.08) 46%, transparent 72%)'
              : 'radial-gradient(circle, rgba(253,224,71,0.36) 0%, rgba(251,191,36,0.14) 44%, transparent 72%)',
          }}
        />
        <div className="absolute w-44 h-44 sm:w-56 sm:h-56 rounded-full border border-amber-200/45 dark:border-teal-300/15 will-change-transform animate-sun-pulse" />
        <div
          className="w-20 h-20 sm:w-28 sm:h-28 rounded-full will-change-transform animate-sun-pulse"
          style={{
            background: isDark
              ? 'radial-gradient(circle at 35% 35%, #ecfeff 0%, #5eead4 55%, #0d9488 100%)'
              : 'radial-gradient(circle at 38% 35%, #ffffff 0%, #fef08a 52%, #fbbf24 100%)',
            boxShadow: isDark
              ? '0 0 55px rgba(45, 212, 191, 0.42)'
              : '0 0 65px rgba(251, 191, 36, 0.55)',
          }}
        />
      </div>

      {/* Fluffy drifting summer cumulus clouds */}
      <svg
        viewBox="0 0 360 120"
        className="absolute top-[11%] left-[5%] w-56 sm:w-72 opacity-75 dark:opacity-15 will-change-transform animate-cloud-drift"
        fill={isDark ? '#5eead4' : '#ffffff'}
      >
        <path d="M52,96 C26,96 10,82 14,64 C17,50 32,42 46,44 C56,22 82,12 108,20 C124,6 154,6 172,22 C194,16 220,28 228,48 C252,48 272,62 270,80 C268,92 256,96 240,96 Z" />
      </svg>
      <svg
        viewBox="0 0 320 110"
        className="absolute top-[22%] left-[38%] w-48 sm:w-64 opacity-55 dark:opacity-12 will-change-transform animate-cloud-drift"
        style={{ animationDelay: '-12s', animationDuration: '34s' }}
        fill={isDark ? '#38bdf8' : '#ffffff'}
      >
        <path d="M44,88 C22,88 10,76 14,60 C18,48 30,42 44,44 C56,26 82,20 104,30 C122,18 150,22 162,40 C184,38 204,52 204,70 C204,82 192,88 176,88 Z" />
      </svg>

      {/* Gliding coastal seabirds */}
      {SUMMER_BIRDS.map((b, idx) => (
        <svg
          key={idx}
          viewBox="0 0 36 16"
          className="absolute will-change-transform animate-cloud-drift opacity-45 dark:opacity-30"
          style={{
            left: b.left,
            top: b.top,
            width: `${Math.round(32 * b.scale)}px`,
            animationDelay: b.delay,
            animationDuration: b.duration,
          }}
          fill="none"
        >
          <path
            d="M2,12 Q10,2 18,9 Q26,2 34,12"
            stroke={isDark ? '#99f6e4' : '#0369a1'}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      ))}

      {/* Swaying tropical palm fronds (top-right & top-left edge) */}
      <svg
        viewBox="0 0 420 340"
        className="absolute -top-6 -right-8 w-[300px] sm:w-[420px] opacity-[0.16] dark:opacity-[0.18] text-teal-700 dark:text-teal-300 will-change-transform animate-wave-sway"
        fill="currentColor"
      >
        <path d="M420,0 C340,22 268,68 210,136 C254,118 305,108 358,108 C285,144 226,192 184,252 C238,232 296,222 362,226 C306,262 262,298 232,338 L420,340 Z" />
        <path
          d="M350,0 C272,18 202,54 148,108 C192,94 242,86 292,88 C222,122 164,166 122,220 C172,204 228,196 286,200 L420,120 L420,0 Z"
          opacity="0.55"
        />
      </svg>

      {/* Distant tropical headland / island silhouette */}
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="absolute bottom-[98px] sm:bottom-[132px] left-0 w-full h-20 sm:h-28"
      >
        <path
          d="M0,160 L0,118 C140,86 270,96 410,132 C540,152 670,156 860,154 C1040,150 1190,104 1340,94 C1390,90 1420,98 1440,106 L1440,160 Z"
          fill={isDark ? 'rgba(13, 148, 136, 0.16)' : 'rgba(14, 165, 233, 0.16)'}
        />
      </svg>

      {/* Bobbing white sailboat on the horizon */}
      <svg
        viewBox="0 0 64 64"
        className="absolute bottom-[106px] sm:bottom-[142px] left-[22%] sm:left-[26%] w-10 h-10 sm:w-12 sm:h-12 opacity-65 dark:opacity-45 will-change-transform animate-boat-bob"
        fill="none"
      >
        <path d="M31,10 L31,44 L14,44 Z" fill={isDark ? '#ccfbf1' : '#ffffff'} />
        <path d="M34,15 L49,44 L34,44 Z" fill={isDark ? '#5eead4' : '#e0f2fe'} />
        <path d="M10,47 L54,47 L47,54 L17,54 Z" fill={isDark ? '#0f766e' : '#0284c7'} />
      </svg>

      {/* Multi-layered turquoise ocean waves */}
      <svg
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        className="absolute bottom-0 -left-[3%] w-[106%] h-36 sm:h-48 will-change-transform animate-wave-sway"
      >
        <path
          d="M0,108 C240,152 460,64 720,108 C980,152 1200,72 1440,112 L1440,240 L0,240 Z"
          fill={isDark ? 'rgba(14, 116, 144, 0.34)' : 'rgba(56, 189, 248, 0.28)'}
        />
      </svg>
      <svg
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        className="absolute bottom-0 -left-[3%] w-[106%] h-32 sm:h-44 will-change-transform animate-wave-sway-reverse"
      >
        <path
          d="M0,136 C280,92 540,174 820,130 C1080,88 1280,154 1440,134 L1440,240 L0,240 Z"
          fill={isDark ? 'rgba(13, 148, 136, 0.32)' : 'rgba(45, 212, 191, 0.32)'}
        />
      </svg>
      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="absolute bottom-0 -left-[3%] w-[106%] h-24 sm:h-32 will-change-transform animate-wave-sway"
        style={{ animationDuration: '11s' }}
      >
        <path
          d="M0,144 C260,176 520,112 780,148 C1040,182 1260,124 1440,148 L1440,220 L0,220 Z"
          fill={isDark ? 'rgba(6, 78, 89, 0.55)' : 'rgba(20, 184, 166, 0.22)'}
        />
        <path
          d="M0,144 C260,176 520,112 780,148 C1040,182 1260,124 1440,148"
          fill="none"
          stroke={isDark ? 'rgba(153, 246, 228, 0.25)' : 'rgba(255, 255, 255, 0.65)'}
          strokeWidth="2.5"
        />
      </svg>

      {/* Sunlit / bioluminescent glints sparkling on the ocean */}
      {SUMMER_SPARKLES.map((s, idx) => (
        <span
          key={idx}
          className="absolute h-[2.5px] rounded-full will-change-transform animate-water-glint"
          style={{
            left: s.left,
            bottom: s.bottom,
            width: `${s.size}px`,
            animationDelay: s.delay,
            animationDuration: s.duration,
            background: isDark
              ? 'linear-gradient(90deg, transparent, rgba(153,246,228,0.85), transparent)'
              : 'linear-gradient(90deg, transparent, rgba(255,255,255,0.95), transparent)',
          }}
        />
      ))}

      {/* Rising sunlit breeze motes */}
      {FLOATING_MOTES.map((m, idx) => (
        <span
          key={idx}
          className="absolute rounded-full bg-white/85 dark:bg-teal-300/50 will-change-transform animate-mote"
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
