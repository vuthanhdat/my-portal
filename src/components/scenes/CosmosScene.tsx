import { useEffect, useRef } from 'react'
import { PLANETS, SCENE_CONTAINER_STYLE, STARS } from './sceneData'

export function CosmosScene({ isDark }: { isDark: boolean }) {
  const parallaxRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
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
  }, [])

  return (
    <div
      style={SCENE_CONTAINER_STYLE}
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
              } ${isDark ? 'border-slate-300/[0.11]' : 'border-indigo-950/[0.11]'}`}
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
