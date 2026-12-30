import { SCENE_CONTAINER_STYLE, STARS } from './sceneData'

export function SaturnHorizonScene({ isDark }: { isDark: boolean }) {
  const skyBlend = isDark ? '#081026' : '#cfe5ff'

  return (
    <div
      style={SCENE_CONTAINER_STYLE}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Earth twilight / daytime atmospheric sky */}
      <div
        className={`absolute inset-0 ${
          isDark
            ? 'bg-gradient-to-b from-[#030612] via-[#091229] via-60% to-[#1d233d]'
            : 'bg-gradient-to-b from-[#9bc7f7] via-[#d7ebff] via-68% to-[#fff2e6]'
        }`}
      />

      {/* Subtle Milky Way / twilight horizon haze */}
      <div
        className="absolute bottom-[60px] left-[20%] w-[980px] h-[360px] rounded-full will-change-transform animate-drift-a"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse, rgba(217,165,98,0.16) 0%, rgba(99,102,241,0.08) 46%, transparent 74%)'
            : 'radial-gradient(ellipse, rgba(254,240,138,0.28) 0%, rgba(251,191,36,0.08) 46%, transparent 74%)',
        }}
      />

      {/* Twinkling stars & distant shooting star */}
      <svg className="absolute inset-0 w-full h-3/4" preserveAspectRatio="none">
        {STARS.map((s, idx) => (
          <circle
            key={idx}
            cx={`${s.x}%`}
            cy={`${s.y}%`}
            r={s.r * 0.85}
            fill={isDark ? '#f8fafc' : '#ffffff'}
            className="animate-twinkle"
            style={{
              animationDelay: `${idx * 0.31}s`,
              opacity: isDark ? 0.72 : 0.35,
            }}
          />
        ))}
      </svg>

      {isDark && (
        <div
          className="absolute top-[16%] left-[26%] w-40 h-[1.5px] rounded-full will-change-transform animate-comet"
          style={{
            background: 'linear-gradient(90deg, rgba(255,255,255,0.95), rgba(253,224,152,0.5), transparent)',
          }}
        />
      )}

      {/* Colossal Saturn looming close to Earth */}
      <svg
        viewBox="0 0 1200 760"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full"
        style={{ opacity: isDark ? 0.96 : 0.84 }}
      >
        <defs>
          {/* Planet sphere clip */}
          <clipPath id="saturn-body-clip">
            <circle cx="0" cy="0" r="188" />
          </clipPath>

          {/* Back half of rings (upper ellipse arc) */}
          <clipPath id="saturn-rings-back">
            <rect x="-540" y="-260" width="1080" height="260" />
          </clipPath>

          {/* Mask so planet shadow ONLY dims the back rings, never paints onto the sky */}
          <mask id="saturn-back-ring-mask">
            <rect x="-540" y="-260" width="1080" height="260" fill="#ffffff" />
            <path
              d="M 48,-160 L 440,-160 L 510,0 L 165,0 Z"
              fill={isDark ? '#181818' : '#3a3a3a'}
            />
          </mask>

          {/* Front half of rings (lower ellipse arc wrapping in front of sphere) */}
          <clipPath id="saturn-rings-front">
            <rect x="-540" y="0" width="1080" height="260" />
          </clipPath>

          {/* Gas giant atmospheric bands */}
          <linearGradient id="saturn-bands" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#d9c6a3" />
            <stop offset="14%" stopColor="#e8d3ab" />
            <stop offset="26%" stopColor="#c9a574" />
            <stop offset="38%" stopColor="#f3e2be" />
            <stop offset="48%" stopColor="#dfb982" />
            <stop offset="58%" stopColor="#c79e68" />
            <stop offset="70%" stopColor="#e9d2a6" />
            <stop offset="84%" stopColor="#b99262" />
            <stop offset="100%" stopColor="#8f7253" />
          </linearGradient>

          {/* Sunlit upper-left to atmospheric-sky shadow terminator */}
          <radialGradient id="saturn-phase" cx="28%" cy="24%" r="74%">
            <stop offset="0%" stopColor="#fff9eb" stopOpacity="0.22" />
            <stop offset="46%" stopColor="#000000" stopOpacity="0" />
            <stop offset="72%" stopColor={skyBlend} stopOpacity={isDark ? '0.68' : '0.52'} />
            <stop offset="92%" stopColor={skyBlend} stopOpacity={isDark ? '0.94' : '0.78'} />
            <stop offset="100%" stopColor={skyBlend} stopOpacity={isDark ? '0.98' : '0.86'} />
          </radialGradient>

          {/* Warm sunlit limb glow */}
          <radialGradient id="saturn-halo" cx="35%" cy="32%" r="62%">
            <stop offset="68%" stopColor="#fde68a" stopOpacity="0" />
            <stop offset="86%" stopColor="#fde68a" stopOpacity={isDark ? '0.16' : '0.22'} />
            <stop offset="100%" stopColor="#fde68a" stopOpacity="0" />
          </radialGradient>

          {/* Ring radial bands (C-ring, B-ring, Cassini division, A-ring) */}
          <radialGradient id="saturn-ring-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0" />
            <stop offset="44%" stopColor="#000000" stopOpacity="0" />
            {/* C Ring (faint gossamer) */}
            <stop offset="47%" stopColor="#b69874" stopOpacity="0.16" />
            <stop offset="53%" stopColor="#c7a982" stopOpacity="0.26" />
            {/* B Ring (bright dense champagne gold) */}
            <stop offset="55%" stopColor="#f6e7c8" stopOpacity="0.72" />
            <stop offset="66%" stopColor="#e8cc9b" stopOpacity="0.82" />
            <stop offset="75%" stopColor="#f3dfb8" stopOpacity="0.76" />
            {/* Cassini Division (iconic dark gap) */}
            <stop offset="76.5%" stopColor={skyBlend} stopOpacity="0.06" />
            <stop offset="80.5%" stopColor={skyBlend} stopOpacity="0.08" />
            {/* A Ring (outer translucent ivory band) */}
            <stop offset="82%" stopColor="#e4cfa8" stopOpacity="0.58" />
            <stop offset="90%" stopColor="#d1b589" stopOpacity="0.48" />
            <stop offset="95%" stopColor="#f4e5c8" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#d1b589" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Saturn positioned majestically in the upper-right sky */}
        <g transform="translate(740, 325) rotate(-21)">
          {/* Soft atmospheric halo around Saturn */}
          <circle cx="0" cy="0" r="245" fill="url(#saturn-halo)" />

          {/* 1. Back half of Saturn's sweeping rings (masked cleanly by Saturn's shadow) */}
          <g clipPath="url(#saturn-rings-back)" mask="url(#saturn-back-ring-mask)">
            <ellipse cx="0" cy="0" rx="495" ry="126" fill="url(#saturn-ring-grad)" />
          </g>

          {/* 2. Saturn's giant banded gas sphere */}
          <g clipPath="url(#saturn-body-clip)">
            <circle cx="0" cy="0" r="188" fill="url(#saturn-bands)" />
            {/* Subtle atmospheric cloud streaks */}
            <ellipse cx="-18" cy="-86" rx="195" ry="16" fill="#fff7e6" fillOpacity="0.24" />
            <ellipse cx="10" cy="-24" rx="200" ry="14" fill="#b48a5a" fillOpacity="0.22" />
            <ellipse cx="-8" cy="48" rx="198" ry="18" fill="#f7e6c4" fillOpacity="0.2" />
            {/* Subtle shadow cast by the rings onto Saturn's equatorial cloud deck */}
            <path
              d="M -200,20 Q 0,88 200,20 L 200,36 Q 0,104 -200,36 Z"
              fill="#1e1b2e"
              fillOpacity="0.26"
            />
            {/* Realistic phase shading blending dark side into Earth's sky */}
            <circle cx="0" cy="0" r="188" fill="url(#saturn-phase)" />
          </g>

          {/* Sunlit crescent rim highlight */}
          <path
            d="M -178,-60 A 188,188 0 0,1 62,-177"
            fill="none"
            stroke="#fffbeb"
            strokeWidth="2"
            strokeOpacity={isDark ? '0.42' : '0.55'}
          />

          {/* 3. Front half of Saturn's rings wrapping cleanly in front of the sphere */}
          <g clipPath="url(#saturn-rings-front)">
            <ellipse cx="0" cy="0" rx="495" ry="126" fill="url(#saturn-ring-grad)" />
          </g>

          {/* Companion Moons: Titan (warm amber) & Enceladus (icy speck) */}
          <g transform="translate(-310, -145)">
            <circle cx="0" cy="0" r="16" fill="#fbbf24" fillOpacity={isDark ? '0.16' : '0.18'} />
            <circle cx="0" cy="0" r="6.5" fill="#f5c678" />
            <circle cx="2" cy="1.5" r="6.5" fill={skyBlend} fillOpacity="0.55" />
          </g>
          <g transform="translate(465, -24)">
            <circle cx="0" cy="0" r="6" fill="#e0f2fe" fillOpacity="0.28" />
            <circle cx="0" cy="0" r="2.2" fill="#ffffff" />
          </g>
        </g>
      </svg>

      {/* Smooth Atmospheric Alpine Mountain Ranges (3 soft Bézier layers) */}
      <svg
        viewBox="0 0 1440 260"
        preserveAspectRatio="none"
        className="absolute bottom-[60px] sm:bottom-[80px] left-0 w-full h-36 sm:h-52"
      >
        <defs>
          <linearGradient id="saturn-mtn-far" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={isDark ? '#1e2948' : '#7ea2c9'} stopOpacity={isDark ? '0.52' : '0.32'} />
            <stop offset="100%" stopColor={isDark ? '#0b1228' : '#d7e7f7'} stopOpacity={isDark ? '0.18' : '0.08'} />
          </linearGradient>
          <linearGradient id="saturn-mtn-mid" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={isDark ? '#131d38' : '#5b7699'} stopOpacity={isDark ? '0.78' : '0.42'} />
            <stop offset="100%" stopColor={isDark ? '#080e20' : '#b8d0e8'} stopOpacity={isDark ? '0.45' : '0.22'} />
          </linearGradient>
          <linearGradient id="saturn-mtn-near" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={isDark ? '#0a1024' : '#3a4f6b'} stopOpacity={isDark ? '0.96' : '0.54'} />
            <stop offset="100%" stopColor={isDark ? '#040712' : '#25354b'} stopOpacity={isDark ? '1' : '0.62'} />
          </linearGradient>
        </defs>

        {/* Far misty ridge */}
        <path
          d="M0,260 L0,174 C110,136 210,148 330,118 C440,90 530,134 650,142 C780,150 880,104 1010,112 C1130,120 1240,88 1350,114 C1390,124 1420,132 1440,138 L1440,260 Z"
          fill="url(#saturn-mtn-far)"
        />
        {/* Mid mountain range */}
        <path
          d="M0,260 L0,192 C140,158 250,178 390,142 C510,110 610,164 745,172 C875,180 965,126 1105,138 C1225,148 1320,118 1440,156 L1440,260 Z"
          fill="url(#saturn-mtn-mid)"
        />
        {/* Near smooth dark ridge */}
        <path
          d="M0,260 L0,214 C130,178 240,204 375,176 C495,152 605,204 755,208 C905,212 1010,164 1155,174 C1275,182 1355,158 1440,188 L1440,260 Z"
          fill="url(#saturn-mtn-near)"
        />
      </svg>

      {/* Tranquil Alpine Lake reflecting Saturn's golden glow */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[66px] sm:h-[86px] overflow-hidden"
        style={{
          background: isDark
            ? 'linear-gradient(180deg, rgba(6, 11, 26, 0.96) 0%, rgba(3, 6, 16, 0.99) 100%)'
            : 'linear-gradient(180deg, rgba(186, 214, 247, 0.6) 0%, rgba(219, 234, 254, 0.78) 100%)',
        }}
      >
        <div
          className="absolute top-1 left-[48%] w-72 sm:w-96 h-7 rounded-full blur-md will-change-transform animate-water-glint"
          style={{
            animationDuration: '5.5s',
            background: isDark
              ? 'radial-gradient(ellipse, rgba(243,223,184,0.34) 0%, rgba(217,165,98,0.12) 55%, transparent 78%)'
              : 'radial-gradient(ellipse, rgba(255,251,235,0.68) 0%, rgba(251,191,36,0.16) 55%, transparent 78%)',
          }}
        />
        <div
          className="absolute top-6 left-[52%] w-52 sm:w-72 h-4 rounded-full blur-sm will-change-transform animate-water-glint"
          style={{
            animationDelay: '-2.2s',
            animationDuration: '4.6s',
            background: isDark
              ? 'radial-gradient(ellipse, rgba(253,230,138,0.22) 0%, transparent 75%)'
              : 'radial-gradient(ellipse, rgba(255,255,255,0.55) 0%, transparent 75%)',
          }}
        />
      </div>

      <div className="absolute inset-0 paper-grain" />
    </div>
  )
}
