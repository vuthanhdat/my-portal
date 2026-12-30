import {
  KYOTO_FIREFLIES,
  MANGA_SPARKLES,
  MOMIJI_LEAVES,
  SCENE_CONTAINER_STYLE,
  STARS,
} from './sceneData'

export function FujiScene({ isDark }: { isDark: boolean }) {
  return (
    <div
      style={SCENE_CONTAINER_STYLE}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Ukiyo-e / Shinkai twilight sky */}
      <div
        className={`absolute inset-0 ${
          isDark
            ? 'bg-gradient-to-b from-[#0b0e24] via-[#1c1638] to-[#3c1b36]'
            : 'bg-gradient-to-b from-[#dbeafe] via-[#fde2e4] to-[#ffedd5]'
        }`}
      />

      {/* Twinkling twilight stars (visible in dark mode) */}
      {isDark && (
        <svg className="absolute inset-0 w-full h-1/2" preserveAspectRatio="none">
          {STARS.slice(0, 18).map((s, idx) => (
            <circle
              key={idx}
              cx={`${s.x}%`}
              cy={`${s.y}%`}
              r={s.r * 0.85}
              fill="#fef3c7"
              className="animate-twinkle"
              style={{ animationDelay: `${idx * 0.35}s`, opacity: 0.6 }}
            />
          ))}
        </svg>
      )}

      {/* Crimson Japanese sun (Hinomaru / Sunset) behind Fuji */}
      <div className="absolute bottom-[132px] sm:bottom-[168px] left-1/2 -translate-x-1/2 flex items-center justify-center">
        <div
          className="absolute w-80 h-80 sm:w-[440px] sm:h-[440px] rounded-full will-change-transform animate-sun-pulse"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(244,63,94,0.24) 0%, rgba(251,146,60,0.1) 46%, transparent 72%)'
              : 'radial-gradient(circle, rgba(251,113,133,0.34) 0%, rgba(251,191,36,0.14) 46%, transparent 72%)',
          }}
        />
        <div
          className="w-32 h-32 sm:w-44 sm:h-44 rounded-full will-change-transform animate-sun-pulse"
          style={{
            background: isDark
              ? 'linear-gradient(180deg, #fde047 0%, #fb7185 55%, #be123c 100%)'
              : 'linear-gradient(180deg, #fff1f2 0%, #fda4af 45%, #f43f5e 100%)',
            boxShadow: isDark
              ? '0 0 65px rgba(244, 63, 94, 0.4)'
              : '0 0 60px rgba(244, 63, 94, 0.32)',
          }}
        />
      </div>

      {/* Drifting mist clouds across Mt. Fuji */}
      <svg
        viewBox="0 0 420 90"
        className="absolute bottom-[148px] sm:bottom-[186px] left-[10%] w-64 sm:w-80 opacity-65 dark:opacity-15 will-change-transform animate-cloud-drift"
        fill={isDark ? '#fda4af' : '#ffffff'}
      >
        <path d="M24,68 C10,68 4,58 10,48 C18,36 42,36 58,42 C74,24 114,18 142,34 C166,26 198,34 212,48 C236,44 264,52 268,64 C270,68 258,68 242,68 Z" />
      </svg>

      {/* Iconic snow-capped Mount Fuji + Kawaguchiko Lake reflection */}
      <svg
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 w-full h-56 sm:h-72"
      >
        {/* Distant ridges */}
        <path
          d="M0,220 C240,184 440,210 640,196 C880,180 1120,168 1440,198 L1440,235 L0,235 Z"
          fill={isDark ? 'rgba(30, 27, 75, 0.72)' : 'rgba(99, 102, 241, 0.16)'}
        />

        {/* Mount Fuji main cone */}
        <path
          d="M360,235 Q560,214 676,68 Q720,58 764,68 Q880,214 1080,235 Z"
          fill={isDark ? '#1e293b' : '#475569'}
          fillOpacity={isDark ? '0.92' : '0.42'}
        />
        {/* Snow cap */}
        <path
          d="M676,68 Q720,58 764,68 L792,108 L764,98 L742,118 L720,102 L696,118 L674,98 L648,108 Z"
          fill={isDark ? '#fce7f3' : '#ffffff'}
          fillOpacity={isDark ? '0.88' : '0.92'}
        />

        {/* Lake Kawaguchiko surface */}
        <rect
          x="0"
          y="235"
          width="1440"
          height="85"
          fill={isDark ? 'rgba(15, 23, 42, 0.88)' : 'rgba(191, 219, 254, 0.55)'}
        />
        {/* Inverted reflection of Mt. Fuji in the lake */}
        <path
          d="M420,235 Q580,248 684,306 Q720,312 756,306 Q860,248 1020,235 Z"
          fill={isDark ? 'rgba(51, 65, 85, 0.42)' : 'rgba(71, 85, 105, 0.14)'}
        />
        {/* Water reflection streaks */}
        <line x1="580" y1="254" x2="860" y2="254" stroke={isDark ? 'rgba(251,113,133,0.28)' : 'rgba(255,255,255,0.65)'} strokeWidth="2" />
        <line x1="630" y1="274" x2="810" y2="274" stroke={isDark ? 'rgba(251,146,60,0.22)' : 'rgba(255,255,255,0.5)'} strokeWidth="1.5" />
      </svg>

      {/* Classic Vermilion Torii Gate on the lakeside */}
      <svg
        viewBox="0 0 180 170"
        className="absolute bottom-[28px] sm:bottom-[36px] right-[8%] sm:right-[13%] w-28 sm:w-40 opacity-85 dark:opacity-80"
        fill="none"
      >
        {/* Top curved kasagi */}
        <path
          d="M12,26 Q90,42 168,26 L162,38 Q90,52 18,38 Z"
          fill={isDark ? '#ef4444' : '#dc2626'}
        />
        <path d="M12,24 Q90,39 168,24 L168,28 Q90,43 12,28 Z" fill="#1c1917" />
        {/* Lower nuki beam */}
        <rect x="26" y="54" width="128" height="10" rx="2" fill={isDark ? '#dc2626' : '#b91c1c'} />
        {/* Center plaque */}
        <rect x="82" y="38" width="16" height="20" rx="2" fill="#1c1917" />
        {/* Pillars */}
        <rect x="44" y="38" width="12" height="114" fill={isDark ? '#dc2626' : '#b91c1c'} />
        <rect x="124" y="38" width="12" height="114" fill={isDark ? '#dc2626' : '#b91c1c'} />
        {/* Pillar stone bases */}
        <rect x="40" y="144" width="20" height="10" rx="2" fill="#292524" />
        <rect x="120" y="144" width="20" height="10" rx="2" fill="#292524" />
      </svg>

      {/* Drifting autumn Momiji (red maple) leaves */}
      {MOMIJI_LEAVES.map((leaf, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          className="absolute top-0 will-change-transform animate-petal"
          style={{
            left: leaf.left,
            width: `${leaf.size}px`,
            height: `${leaf.size}px`,
            animationDelay: leaf.delay,
            animationDuration: leaf.duration,
          }}
        >
          <path
            d="M12,2 L14,8 L20,6 L16,12 L21,15 L14.5,15.5 L15,21 L12,17.5 L9,21 L9.5,15.5 L3,15 L8,12 L4,6 L10,8 Z"
            fill={isDark ? 'rgba(251, 113, 133, 0.7)' : 'rgba(225, 29, 72, 0.52)'}
          />
        </svg>
      ))}

      <div className="absolute inset-0 paper-grain" />
    </div>
  )
}

export function KyotoScene({ isDark }: { isDark: boolean }) {
  return (
    <div
      style={SCENE_CONTAINER_STYLE}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Peaceful Kyoto night / misty dawn sky */}
      <div
        className={`absolute inset-0 ${
          isDark
            ? 'bg-gradient-to-b from-[#050811] via-[#0c161e] to-[#14201c]'
            : 'bg-gradient-to-b from-[#e6f4ee] via-[#f2f8f5] to-[#fef3e2]'
        }`}
      />

      {/* Stars */}
      <svg className="absolute inset-0 w-full h-3/4" preserveAspectRatio="none">
        {STARS.slice(0, 20).map((s, idx) => (
          <circle
            key={idx}
            cx={`${s.x}%`}
            cy={`${s.y}%`}
            r={s.r * 0.9}
            fill={isDark ? '#fef3c7' : '#0f766e'}
            className="animate-twinkle"
            style={{ animationDelay: `${idx * 0.4}s`, opacity: isDark ? 0.65 : 0.2 }}
          />
        ))}
      </svg>

      {/* Full harvest moon */}
      <div className="absolute top-[11%] left-[14%] sm:left-[18%] flex items-center justify-center">
        <div
          className="absolute w-64 h-64 rounded-full will-change-transform animate-sun-pulse"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(253,230,138,0.22) 0%, transparent 68%)'
              : 'radial-gradient(circle, rgba(251,191,36,0.22) 0%, transparent 68%)',
          }}
        />
        <div
          className="w-20 h-20 sm:w-28 sm:h-28 rounded-full"
          style={{
            background: isDark
              ? 'radial-gradient(circle at 35% 35%, #fffbeb 0%, #fde68a 60%, #d97706 100%)'
              : 'radial-gradient(circle at 35% 35%, #ffffff 0%, #fef3c7 65%, #fcd34d 100%)',
            boxShadow: isDark
              ? '0 0 48px rgba(253, 230, 138, 0.38)'
              : '0 0 36px rgba(251, 191, 36, 0.28)',
          }}
        />
      </div>

      {/* Swaying Arashiyama bamboo grove silhouettes (left & right) */}
      <svg
        viewBox="0 0 180 600"
        className="absolute bottom-0 left-0 h-[82%] w-28 sm:w-44 opacity-25 dark:opacity-35 text-emerald-900 dark:text-emerald-400 will-change-transform animate-bamboo-sway"
        fill="currentColor"
      >
        <rect x="20" y="20" width="8" height="580" rx="4" />
        <rect x="58" y="80" width="6" height="520" rx="3" opacity="0.7" />
        <rect x="96" y="140" width="5" height="460" rx="2.5" opacity="0.45" />
        <ellipse cx="44" cy="140" rx="22" ry="4" transform="rotate(-24 44 140)" />
        <ellipse cx="48" cy="240" rx="26" ry="4" transform="rotate(-18 48 240)" />
        <ellipse cx="82" cy="210" rx="20" ry="3.5" transform="rotate(18 82 210)" />
        <ellipse cx="38" cy="340" rx="24" ry="4" transform="rotate(-28 38 340)" />
      </svg>

      <svg
        viewBox="0 0 180 600"
        className="absolute bottom-0 right-0 h-[78%] w-28 sm:w-44 opacity-25 dark:opacity-35 text-emerald-900 dark:text-emerald-400 will-change-transform animate-bamboo-sway"
        style={{ animationDelay: '-3.2s' }}
        fill="currentColor"
      >
        <rect x="148" y="30" width="8" height="570" rx="4" />
        <rect x="114" y="95" width="6" height="505" rx="3" opacity="0.7" />
        <ellipse cx="126" cy="160" rx="24" ry="4" transform="rotate(24 126 160)" />
        <ellipse cx="122" cy="270" rx="26" ry="4" transform="rotate(18 122 270)" />
        <ellipse cx="96" cy="220" rx="20" ry="3.5" transform="rotate(-20 96 220)" />
      </svg>

      {/* Yasaka Five-Story Pagoda silhouette on the distant hill */}
      <svg
        viewBox="0 0 160 220"
        className="absolute bottom-[54px] sm:bottom-[68px] right-[12%] sm:right-[18%] w-24 sm:w-36 opacity-45 dark:opacity-75"
        fill={isDark ? '#0f172a' : '#1e293b'}
      >
        {/* Spire */}
        <rect x="78" y="10" width="4" height="34" />
        {/* 5 curved pagoda tiers */}
        <path d="M52,52 Q80,42 108,52 L102,60 L58,60 Z" />
        <rect x="64" y="60" width="32" height="14" />
        <path d="M44,82 Q80,70 116,82 L110,90 L50,90 Z" />
        <rect x="58" y="90" width="44" height="16" />
        <path d="M36,114 Q80,100 124,114 L116,124 L44,124 Z" />
        <rect x="52" y="124" width="56" height="18" />
        <path d="M28,150 Q80,134 132,150 L122,162 L38,162 Z" />
        <rect x="46" y="162" width="68" height="20" />
        <path d="M18,190 Q80,172 142,190 L132,204 L28,204 Z" />
        <rect x="40" y="204" width="80" height="16" />
        {/* Warm glowing pagoda windows */}
        <rect x="76" y="95" width="8" height="7" rx="1" fill="#fbbf24" fillOpacity="0.8" />
        <rect x="75" y="129" width="10" height="8" rx="1" fill="#fbbf24" fillOpacity="0.85" />
        <rect x="74" y="168" width="12" height="9" rx="1" fill="#f59e0b" fillOpacity="0.85" />
      </svg>

      {/* Rolling Kyoto hills */}
      <svg
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 w-full h-24 sm:h-32"
      >
        <path
          d="M0,118 C260,72 520,138 820,96 C1080,60 1280,102 1440,86 L1440,180 L0,180 Z"
          fill={isDark ? 'rgba(6, 20, 24, 0.92)' : 'rgba(15, 118, 110, 0.14)'}
        />
      </svg>

      {/* Floating warm Kyoto fireflies (Hotaru) */}
      {KYOTO_FIREFLIES.map((f, idx) => (
        <span
          key={idx}
          className="absolute rounded-full will-change-transform animate-firefly"
          style={{
            left: f.left,
            bottom: f.bottom,
            width: `${f.size}px`,
            height: `${f.size}px`,
            animationDelay: f.delay,
            animationDuration: f.duration,
            background: isDark ? '#fde047' : '#f59e0b',
            boxShadow: isDark
              ? '0 0 12px 3px rgba(250, 204, 21, 0.7)'
              : '0 0 10px 2px rgba(245, 158, 11, 0.45)',
          }}
        />
      ))}

      <div className="absolute inset-0 paper-grain" />
    </div>
  )
}

export function AnimeSkyScene({ isDark }: { isDark: boolean }) {
  return (
    <div
      style={SCENE_CONTAINER_STYLE}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Makoto Shinkai sky (Azure day / Kataware-doki twilight) */}
      <div
        className={`absolute inset-0 ${
          isDark
            ? 'bg-gradient-to-b from-[#070a24] via-[#1e1b4b] via-60% to-[#701a4b]'
            : 'bg-gradient-to-b from-[#7dd3fc] via-[#dbeafe] via-62% to-[#fde2e4]'
        }`}
      />

      {/* Luminous horizon glow */}
      <div
        className="absolute bottom-[-80px] left-1/2 -translate-x-1/2 w-[960px] h-[380px] rounded-full will-change-transform animate-drift-a"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse, rgba(244,114,182,0.34) 0%, rgba(251,146,60,0.18) 45%, transparent 72%)'
            : 'radial-gradient(ellipse, rgba(254,240,138,0.5) 0%, rgba(251,113,133,0.18) 45%, transparent 72%)',
        }}
      />

      {/* Stars in upper anime sky */}
      <svg className="absolute inset-0 w-full h-1/2" preserveAspectRatio="none">
        {STARS.slice(0, 22).map((s, idx) => (
          <circle
            key={idx}
            cx={`${s.x}%`}
            cy={`${s.y}%`}
            r={s.r * 0.85}
            fill={isDark ? '#f8fafc' : '#ffffff'}
            className="animate-twinkle"
            style={{ animationDelay: `${idx * 0.34}s`, opacity: isDark ? 0.72 : 0.45 }}
          />
        ))}
      </svg>

      {/* Iconic split anime comet (Tiamat style) */}
      <div className="absolute top-[14%] right-[16%] sm:right-[22%] rotate-[-24deg] opacity-90">
        <div
          className="w-56 sm:w-80 h-[3px] rounded-full"
          style={{
            background: isDark
              ? 'linear-gradient(90deg, #ffffff 0%, #38bdf8 35%, #c084fc 70%, transparent 100%)'
              : 'linear-gradient(90deg, #ffffff 0%, #60a5fa 40%, #f472b6 72%, transparent 100%)',
            boxShadow: isDark
              ? '0 0 18px rgba(56, 189, 248, 0.8)'
              : '0 0 16px rgba(96, 165, 250, 0.65)',
          }}
        />
        <div
          className="mt-1.5 ml-6 w-40 sm:w-60 h-[2px] rounded-full opacity-80"
          style={{
            background: isDark
              ? 'linear-gradient(90deg, #fef08a 0%, #f472b6 55%, transparent 100%)'
              : 'linear-gradient(90deg, #fff1f2 0%, #f472b6 55%, transparent 100%)',
          }}
        />
        <div
          className="absolute -left-2 -top-2 w-5 h-5 rounded-full will-change-transform animate-sun-pulse"
          style={{
            background: 'radial-gradient(circle, #ffffff 0%, #7dd3fc 50%, transparent 75%)',
          }}
        />
      </div>

      {/* Towering sunlit anime cumulus clouds (Nyūdōgumo) */}
      <svg
        viewBox="0 0 1440 280"
        preserveAspectRatio="none"
        className="absolute bottom-[28px] left-0 w-full h-44 sm:h-60 opacity-80 dark:opacity-25 will-change-transform animate-cloud-drift"
      >
        <path
          d="M0,280 L0,196 C48,162 112,160 156,184 C188,128 268,108 326,144 C374,98 462,108 498,162 C558,144 630,174 662,212 C730,194 812,206 864,228 C918,164 1004,138 1072,172 C1118,104 1218,86 1284,138 C1342,118 1408,146 1440,184 L1440,280 Z"
          fill={isDark ? '#c084fc' : '#ffffff'}
        />
      </svg>

      {/* Signature Japanese anime utility poles & sweeping power lines */}
      <svg
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 w-full h-28 sm:h-40 opacity-55 dark:opacity-80"
        fill="none"
      >
        {/* Distant town horizon */}
        <path
          d="M0,200 L0,164 L110,164 L110,152 L168,152 L168,168 L290,168 L290,156 L350,156 L350,170 L680,170 L680,158 L740,158 L740,168 L1080,168 L1080,150 L1160,150 L1160,166 L1440,166 L1440,200 Z"
          fill={isDark ? '#0f1024' : '#334155'}
          fillOpacity={isDark ? '0.92' : '0.28'}
        />
        {/* Left utility pole */}
        <g stroke={isDark ? '#1e1b4b' : '#475569'} strokeWidth="4">
          <line x1="160" y1="36" x2="160" y2="200" />
          <line x1="136" y1="54" x2="184" y2="54" strokeWidth="3" />
          <line x1="142" y1="74" x2="178" y2="74" strokeWidth="2.5" />
        </g>
        {/* Right utility pole */}
        <g stroke={isDark ? '#1e1b4b' : '#475569'} strokeWidth="4">
          <line x1="1260" y1="42" x2="1260" y2="200" />
          <line x1="1236" y1="60" x2="1284" y2="60" strokeWidth="3" />
          <line x1="1242" y1="80" x2="1278" y2="80" strokeWidth="2.5" />
        </g>
        {/* Sweeping catenary power lines */}
        <path
          d="M0,78 Q80,96 160,54 Q710,148 1260,60 Q1350,86 1440,70"
          stroke={isDark ? 'rgba(15, 23, 42, 0.85)' : 'rgba(51, 65, 85, 0.35)'}
          strokeWidth="1.4"
        />
        <path
          d="M0,96 Q80,114 160,74 Q710,168 1260,80 Q1350,104 1440,90"
          stroke={isDark ? 'rgba(15, 23, 42, 0.7)' : 'rgba(51, 65, 85, 0.28)'}
          strokeWidth="1.1"
        />
      </svg>

      <div className="absolute inset-0 paper-grain" />
    </div>
  )
}

export function MangaScene({ isDark }: { isDark: boolean }) {
  return (
    <div
      style={SCENE_CONTAINER_STYLE}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Crisp manga paper / neo-manga dark ink base */}
      <div
        className={`absolute inset-0 ${
          isDark
            ? 'bg-gradient-to-br from-[#0e0e14] via-[#13131d] to-[#1a1220]'
            : 'bg-gradient-to-br from-[#fdfcf8] via-[#fafaf7] to-[#fff5f9]'
        }`}
      />

      {/* Classic Manga screentone halftone corners */}
      <div
        className="absolute -top-12 -left-12 w-72 h-72 rounded-full manga-halftone opacity-[0.09] dark:opacity-[0.14] text-pink-500 dark:text-pink-400"
        style={{
          maskImage: 'radial-gradient(circle, black 10%, transparent 70%)',
          WebkitMaskImage: 'radial-gradient(circle, black 10%, transparent 70%)',
        }}
      />
      <div
        className="absolute -bottom-16 -right-12 w-80 h-80 rounded-full manga-halftone opacity-[0.09] dark:opacity-[0.14] text-sky-500 dark:text-cyan-400"
        style={{
          maskImage: 'radial-gradient(circle, black 10%, transparent 70%)',
          WebkitMaskImage: 'radial-gradient(circle, black 10%, transparent 70%)',
        }}
      />

      {/* Subtle anime speedlines (shūchūsen) around edges */}
      <svg
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full opacity-[0.05] dark:opacity-[0.08]"
        stroke={isDark ? '#f472b6' : '#18181b'}
        strokeWidth="1.2"
      >
        {Array.from({ length: 24 }, (_, i) => {
          const angle = (i * 15 * Math.PI) / 180
          const x1 = 500 + Math.cos(angle) * 380
          const y1 = 500 + Math.sin(angle) * 380
          const x2 = 500 + Math.cos(angle) * 720
          const y2 = 500 + Math.sin(angle) * 720
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />
        })}
      </svg>

      {/* Cute floating Chibi Teru Teru Bōzu (Japanese weather doll) — top left */}
      <svg
        viewBox="0 0 80 110"
        className="absolute top-[13%] left-[5%] sm:left-[7%] w-14 sm:w-16 opacity-65 dark:opacity-55 will-change-transform animate-chibi-bob"
        fill="none"
      >
        <line x1="40" y1="0" x2="40" y2="18" stroke={isDark ? '#f472b6' : '#71717a'} strokeWidth="2" />
        {/* Head */}
        <circle
          cx="40"
          cy="36"
          r="18"
          fill={isDark ? '#fdf2f8' : '#ffffff'}
          stroke={isDark ? '#f472b6' : '#27272a'}
          strokeWidth="2.4"
        />
        {/* Kawaii eyes & blush */}
        <circle cx="34" cy="35" r="2" fill="#27272a" />
        <circle cx="46" cy="35" r="2" fill="#27272a" />
        <ellipse cx="30" cy="39" rx="3" ry="1.6" fill="#f472b6" opacity="0.65" />
        <ellipse cx="50" cy="39" rx="3" ry="1.6" fill="#f472b6" opacity="0.65" />
        <path d="M37,40 Q40,43 43,40" stroke="#27272a" strokeWidth="1.8" strokeLinecap="round" />
        {/* Ribbon */}
        <path d="M28,53 Q40,57 52,53" stroke="#f43f5e" strokeWidth="3.2" strokeLinecap="round" />
        {/* Ghostly cloak */}
        <path
          d="M28,54 C24,72 18,86 16,96 Q26,90 32,96 Q40,89 48,96 Q54,90 64,96 C62,86 56,72 52,54 Z"
          fill={isDark ? '#fdf2f8' : '#ffffff'}
          stroke={isDark ? '#f472b6' : '#27272a'}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </svg>

      {/* Cute floating Chibi Cat (Neko) — bottom right */}
      <svg
        viewBox="0 0 96 88"
        className="absolute bottom-[9%] right-[5%] sm:right-[7%] w-16 sm:w-20 opacity-65 dark:opacity-55 will-change-transform animate-chibi-bob"
        style={{ animationDelay: '-2.2s' }}
        fill="none"
      >
        {/* Ears */}
        <path
          d="M24,34 L20,12 L40,24 Z"
          fill={isDark ? '#fef3c7' : '#ffffff'}
          stroke={isDark ? '#fbbf24' : '#27272a'}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M72,34 L76,12 L56,24 Z"
          fill={isDark ? '#fef3c7' : '#ffffff'}
          stroke={isDark ? '#fbbf24' : '#27272a'}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M25,28 L24,18 L34,24 Z" fill="#fda4af" />
        <path d="M71,28 L72,18 L62,24 Z" fill="#fda4af" />
        {/* Round chibi face */}
        <ellipse
          cx="48"
          cy="48"
          rx="28"
          ry="24"
          fill={isDark ? '#fef3c7' : '#ffffff'}
          stroke={isDark ? '#fbbf24' : '#27272a'}
          strokeWidth="2.5"
        />
        {/* Happy curved anime eyes */}
        <path d="M33,46 Q37,41 41,46" stroke="#27272a" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M55,46 Q59,41 63,46" stroke="#27272a" strokeWidth="2.4" strokeLinecap="round" />
        {/* Blush */}
        <ellipse cx="31" cy="52" rx="4" ry="2.2" fill="#f472b6" opacity="0.6" />
        <ellipse cx="65" cy="52" rx="4" ry="2.2" fill="#f472b6" opacity="0.6" />
        {/* Cat mouth :3 */}
        <path d="M43,53 Q46,56 48,53 Q50,56 53,53" stroke="#27272a" strokeWidth="2" strokeLinecap="round" />
      </svg>

      {/* Subtle Japanese manga SFX text accents */}
      <span className="hidden sm:block absolute top-[22%] right-[8%] font-bold tracking-widest text-sm rotate-[8deg] text-pink-500/25 dark:text-pink-400/25 select-none">
        キラキラ ✦
      </span>
      <span className="hidden sm:block absolute bottom-[18%] left-[7%] font-bold tracking-widest text-sm -rotate-[7deg] text-sky-500/25 dark:text-cyan-400/25 select-none">
        ふわふわ ♪
      </span>

      {/* Kira-kira 4-point anime sparkles */}
      {MANGA_SPARKLES.map((sp, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          className="absolute animate-twinkle"
          style={{
            left: sp.left,
            top: sp.top,
            width: `${sp.size}px`,
            height: `${sp.size}px`,
            animationDelay: sp.delay,
          }}
        >
          <path
            d="M12,1 L14.6,9.4 L23,12 L14.6,14.6 L12,23 L9.4,14.6 L1,12 L9.4,9.4 Z"
            fill={sp.color}
            fillOpacity={isDark ? '0.6' : '0.45'}
          />
        </svg>
      ))}

      <div className="absolute inset-0 paper-grain" />
    </div>
  )
}
