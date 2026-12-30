import { HanabiCanvas } from './HanabiCanvas'
import {
  FLOATING_MOTES,
  SCENE_CONTAINER_STYLE,
  SKY_LANTERNS,
  STARS,
  TET_BLOSSOMS,
} from './sceneData'

function HangingLantern({
  className,
  scale = 1,
  delay = '0s',
  isDark,
}: {
  className: string
  scale?: number
  delay?: string
  isDark: boolean
}) {
  return (
    <div
      className={`absolute top-0 will-change-transform animate-lantern-sway ${className}`}
      style={{ animationDelay: delay }}
    >
      <svg
        width={Math.round(74 * scale)}
        height={Math.round(160 * scale)}
        viewBox="0 0 74 160"
        fill="none"
        className="overflow-visible"
      >
        {/* Hanging cord */}
        <line
          x1="37"
          y1="0"
          x2="37"
          y2="34"
          stroke={isDark ? '#f59e0b' : '#b45309'}
          strokeWidth="2"
          strokeOpacity="0.7"
        />
        {/* Soft aura */}
        <circle
          cx="37"
          cy="68"
          r="40"
          fill={isDark ? 'rgba(251, 146, 60, 0.22)' : 'rgba(245, 158, 11, 0.16)'}
        />
        {/* Top gold cap */}
        <rect x="26" y="32" width="22" height="6" rx="2" fill="#f59e0b" />
        {/* Lantern body */}
        <ellipse
          cx="37"
          cy="68"
          rx="24"
          ry="31"
          fill={isDark ? '#dc2626' : '#ef4444'}
          fillOpacity={isDark ? '0.88' : '0.82'}
        />
        <ellipse
          cx="37"
          cy="68"
          rx="14"
          ry="30"
          stroke="#fbbf24"
          strokeWidth="1.2"
          strokeOpacity="0.65"
        />
        <line
          x1="37"
          y1="38"
          x2="37"
          y2="98"
          stroke="#fde047"
          strokeWidth="1"
          strokeOpacity="0.55"
        />
        {/* Inner warm core */}
        <ellipse cx="37" cy="68" rx="9" ry="15" fill="#fde047" fillOpacity="0.32" />
        {/* Bottom gold cap */}
        <rect x="27" y="97" width="20" height="5" rx="2" fill="#f59e0b" />
        {/* Tassel */}
        <line x1="37" y1="102" x2="37" y2="146" stroke="#ef4444" strokeWidth="2.5" strokeOpacity="0.85" />
        <line x1="33" y1="110" x2="31" y2="140" stroke="#f59e0b" strokeWidth="1.4" strokeOpacity="0.8" />
        <line x1="41" y1="110" x2="43" y2="140" stroke="#f59e0b" strokeWidth="1.4" strokeOpacity="0.8" />
        <circle cx="37" cy="108" r="3" fill="#fbbf24" />
      </svg>
    </div>
  )
}

export function TetScene({ isDark }: { isDark: boolean }) {
  return (
    <div
      style={SCENE_CONTAINER_STYLE}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Festive golden-crimson backdrop */}
      <div
        className={`absolute inset-0 ${
          isDark
            ? 'bg-gradient-to-b from-[#170508] via-[#27090e] to-[#360d12]'
            : 'bg-gradient-to-b from-[#fffaf0] via-[#fff1d6] to-[#ffe6de]'
        }`}
      />

      {/* Warm auspicious glows */}
      <div
        className="absolute -top-32 left-[6%] w-[680px] h-[520px] rounded-full will-change-transform animate-drift-a"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(220,38,38,0.24) 0%, rgba(245,158,11,0.12) 45%, transparent 72%)'
            : 'radial-gradient(circle, rgba(251,191,36,0.34) 0%, rgba(249,115,22,0.14) 45%, transparent 72%)',
        }}
      />
      <div
        className="absolute bottom-[-110px] right-[4%] w-[660px] h-[520px] rounded-full will-change-transform animate-drift-b"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(245,158,11,0.2) 0%, rgba(190,18,60,0.12) 46%, transparent 72%)'
            : 'radial-gradient(circle, rgba(244,63,94,0.2) 0%, rgba(251,191,36,0.16) 46%, transparent 72%)',
        }}
      />

      {/* Festive sun / golden halo medallion */}
      <div className="absolute top-[11%] right-[12%] sm:right-[15%] flex items-center justify-center">
        <div
          className="absolute w-72 h-72 rounded-full will-change-transform animate-sun-pulse"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(251,191,36,0.24) 0%, transparent 68%)'
              : 'radial-gradient(circle, rgba(245,158,11,0.26) 0%, transparent 68%)',
          }}
        />
        <div
          className="w-24 h-24 sm:w-32 sm:h-32 rounded-full will-change-transform animate-sun-pulse"
          style={{
            background: isDark
              ? 'radial-gradient(circle at 35% 35%, #fef08a 0%, #f59e0b 55%, #b91c1c 100%)'
              : 'linear-gradient(180deg, #fef08a 0%, #fbbf24 55%, #f97316 100%)',
            boxShadow: isDark
              ? '0 0 55px rgba(245, 158, 11, 0.42)'
              : '0 0 48px rgba(245, 158, 11, 0.36)',
          }}
        />
      </div>

      {/* Hanging traditional lanterns */}
      <HangingLantern className="left-[4%] sm:left-[7%] opacity-85" scale={0.95} delay="0s" isDark={isDark} />
      <HangingLantern className="left-[12%] sm:left-[14%] opacity-65 hidden sm:block" scale={0.72} delay="-1.8s" isDark={isDark} />
      <HangingLantern className="right-[4%] sm:right-[7%] opacity-85" scale={0.9} delay="-2.6s" isDark={isDark} />

      {/* Auspicious cloud & rolling spring hills */}
      <svg
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 w-full h-32 sm:h-44"
      >
        <path
          d="M0,164 C180,122 340,178 560,142 C790,104 1020,168 1240,126 C1330,110 1395,122 1440,136 L1440,240 L0,240 Z"
          fill={isDark ? 'rgba(127, 29, 29, 0.45)' : 'rgba(245, 158, 11, 0.16)'}
        />
        <path
          d="M0,192 C280,158 540,206 840,176 C1090,152 1280,174 1440,188 L1440,240 L0,240 Z"
          fill={isDark ? 'rgba(38, 9, 14, 0.9)' : 'rgba(225, 29, 72, 0.12)'}
        />
      </svg>

      {/* Drifting 5-petal Hoa Mai & Hoa Đào blossoms */}
      {TET_BLOSSOMS.map((b, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          className="absolute top-0 will-change-transform animate-petal"
          style={{
            left: b.left,
            width: `${b.size}px`,
            height: `${b.size}px`,
            animationDelay: b.delay,
            animationDuration: b.duration,
          }}
        >
          {b.kind === 'mai' ? (
            <g fill={isDark ? 'rgba(253, 224, 71, 0.78)' : 'rgba(245, 158, 11, 0.72)'}>
              <circle cx="12" cy="5.5" r="4" />
              <circle cx="18.2" cy="10" r="4" />
              <circle cx="15.8" cy="17.2" r="4" />
              <circle cx="8.2" cy="17.2" r="4" />
              <circle cx="5.8" cy="10" r="4" />
              <circle cx="12" cy="12" r="2.2" fill={isDark ? '#f97316' : '#dc2626'} />
            </g>
          ) : (
            <path
              d="M12,2 C17,5 20,10 16,17 C14,20 12,18 12,16 C12,18 10,20 8,17 C4,10 7,5 12,2 Z"
              fill={isDark ? 'rgba(251, 113, 133, 0.68)' : 'rgba(244, 63, 94, 0.56)'}
            />
          )}
        </svg>
      ))}

      {/* Golden lucky motes */}
      {FLOATING_MOTES.map((m, idx) => (
        <span
          key={idx}
          className="absolute rounded-full bg-amber-300/80 dark:bg-yellow-300/60 will-change-transform animate-mote"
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

export function TetNightScene({ isDark }: { isDark: boolean }) {
  return (
    <div
      style={SCENE_CONTAINER_STYLE}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* New Year's Eve velvet crimson sky */}
      <div
        className={`absolute inset-0 ${
          isDark
            ? 'bg-gradient-to-b from-[#0d0308] via-[#210710] to-[#380e16]'
            : 'bg-gradient-to-b from-[#fff2ec] via-[#ffe2d8] to-[#ffedd5]'
        }`}
      />

      {/* Twinkling stars */}
      <svg className="absolute inset-0 w-full h-3/4" preserveAspectRatio="none">
        {STARS.slice(0, 20).map((s, idx) => (
          <circle
            key={idx}
            cx={`${s.x}%`}
            cy={`${s.y}%`}
            r={s.r * 0.9}
            fill={isDark ? '#fde68a' : '#d97706'}
            className="animate-twinkle"
            style={{
              animationDelay: `${idx * 0.38}s`,
              opacity: isDark ? 0.65 : 0.24,
            }}
          />
        ))}
      </svg>

      {/* Warm horizon glow */}
      <div
        className="absolute bottom-[-140px] left-1/2 -translate-x-1/2 w-[920px] h-[440px] rounded-full will-change-transform animate-drift-a"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse, rgba(251,146,60,0.28) 0%, rgba(220,38,38,0.14) 48%, transparent 74%)'
            : 'radial-gradient(ellipse, rgba(251,146,60,0.3) 0%, rgba(244,63,94,0.14) 48%, transparent 74%)',
        }}
      />

      {/* Ascending glowing sky lanterns (Đèn trời) */}
      {SKY_LANTERNS.map((l, idx) => (
        <div
          key={idx}
          className="absolute bottom-0 will-change-transform animate-sky-lantern"
          style={{
            left: l.left,
            animationDelay: l.delay,
            animationDuration: l.duration,
          }}
        >
          <div
            className="relative flex items-center justify-center"
            style={{
              width: `${l.size}px`,
              height: `${Math.round(l.size * 1.28)}px`,
              opacity: isDark ? l.opacity : l.opacity * 0.85,
            }}
          >
            {/* Outer warm glow */}
            <div
              className="absolute -inset-4 rounded-full"
              style={{
                background: isDark
                  ? 'radial-gradient(circle, rgba(251,191,36,0.45) 0%, rgba(249,115,22,0.16) 48%, transparent 72%)'
                  : 'radial-gradient(circle, rgba(245,158,11,0.34) 0%, rgba(239,68,68,0.12) 48%, transparent 72%)',
              }}
            />
            {/* Paper lantern body */}
            <svg viewBox="0 0 36 46" className="relative w-full h-full">
              <defs>
                <radialGradient id={`sky-l-${idx}`} cx="50%" cy="68%" r="58%">
                  <stop offset="0%" stopColor="#fef9c3" />
                  <stop offset="48%" stopColor="#fb923c" />
                  <stop offset="100%" stopColor="#b91c1c" />
                </radialGradient>
              </defs>
              <path
                d="M7,10 C7,4 29,4 29,10 L26,38 C26,41 10,41 10,38 Z"
                fill={`url(#sky-l-${idx})`}
              />
              <ellipse cx="18" cy="39" rx="7" ry="2.2" fill="#fde047" fillOpacity="0.9" />
            </svg>
          </div>
        </div>
      ))}

      {/* Distant silhouette hills */}
      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 w-full h-28 sm:h-40"
      >
        <path
          d="M0,152 C240,108 460,164 740,126 C1010,88 1220,140 1440,114 L1440,220 L0,220 Z"
          fill={isDark ? 'rgba(54, 12, 22, 0.72)' : 'rgba(225, 29, 72, 0.14)'}
        />
        <path
          d="M0,180 C300,148 560,196 860,164 C1120,136 1290,166 1440,176 L1440,220 L0,220 Z"
          fill={isDark ? 'rgba(21, 6, 11, 0.94)' : 'rgba(190, 18, 60, 0.12)'}
        />
      </svg>

      <div className="absolute inset-0 paper-grain" />
    </div>
  )
}

export function HanabiScene({ isDark }: { isDark: boolean }) {
  return (
    <div
      style={SCENE_CONTAINER_STYLE}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Summer festival night sky */}
      <div
        className={`absolute inset-0 ${
          isDark
            ? 'bg-gradient-to-b from-[#030613] via-[#0a112b] to-[#131b3a]'
            : 'bg-gradient-to-b from-[#e6eeff] via-[#f1ecff] to-[#fff0f4]'
        }`}
      />

      {/* Stars */}
      <svg className="absolute inset-0 w-full h-3/4" preserveAspectRatio="none">
        {STARS.slice(0, 26).map((s, idx) => (
          <circle
            key={idx}
            cx={`${s.x}%`}
            cy={`${s.y}%`}
            r={s.r * 0.9}
            fill={isDark ? '#e2e8f0' : '#6366f1'}
            className="animate-twinkle"
            style={{
              animationDelay: `${idx * 0.32}s`,
              opacity: isDark ? 0.65 : 0.22,
            }}
          />
        ))}
      </svg>

      {/* Atmospheric firework haze */}
      <div
        className="absolute top-[8%] left-[12%] w-[520px] h-[380px] rounded-full will-change-transform animate-drift-a"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(244,63,94,0.12) 0%, rgba(251,191,36,0.06) 46%, transparent 72%)'
            : 'radial-gradient(circle, rgba(244,63,94,0.12) 0%, rgba(251,191,36,0.06) 46%, transparent 72%)',
        }}
      />
      <div
        className="absolute top-[12%] right-[10%] w-[560px] h-[400px] rounded-full will-change-transform animate-drift-b"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(56,189,248,0.12) 0%, rgba(168,85,247,0.08) 46%, transparent 72%)'
            : 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, rgba(244,114,182,0.08) 46%, transparent 72%)',
        }}
      />

      {/* Distant bay hills */}
      <svg
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        className="absolute bottom-[74px] sm:bottom-[92px] left-0 w-full h-24 sm:h-32"
      >
        <path
          d="M0,148 C200,98 380,152 620,118 C880,82 1140,142 1440,104 L1440,200 L0,200 Z"
          fill={isDark ? 'rgba(9, 14, 34, 0.85)' : 'rgba(99, 102, 241, 0.14)'}
        />
      </svg>

      {/* Bay water surface */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[76px] sm:h-[94px] overflow-hidden"
        style={{
          background: isDark
            ? 'linear-gradient(180deg, rgba(8, 13, 32, 0.96) 0%, rgba(4, 7, 19, 0.99) 100%)'
            : 'linear-gradient(180deg, rgba(199, 210, 254, 0.45) 0%, rgba(224, 231, 255, 0.65) 100%)',
        }}
      />

      {/* Physics-driven Hanabi fireworks & real-time water reflections */}
      <HanabiCanvas isDark={isDark} />

      <div className="absolute inset-0 paper-grain" />
    </div>
  )
}
