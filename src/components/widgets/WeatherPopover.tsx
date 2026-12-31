import { useEffect, useRef } from 'react'
import {
  Check,
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSun,
  Droplets,
  Loader2,
  LocateFixed,
  MapPin,
  Moon,
  RefreshCw,
  Snowflake,
  Sparkles,
  Sun,
  Wind,
} from 'lucide-react'
import {
  PRESET_CITIES,
  type WeatherController,
  type WeatherIconKind,
} from '../../hooks/useWeather'
import { getSceneMeta, type SceneTheme, type TransitionOrigin } from '../../lib/themes'

interface WeatherPopoverProps {
  weather: WeatherController
  open: boolean
  onOpenChange: (open: boolean) => void
  currentScene: SceneTheme
  onSelectScene: (scene: SceneTheme, origin?: TransitionOrigin) => void
  placement?: 'top' | 'bottom'
}

function WeatherGlyph({
  kind,
  className = 'w-3.5 h-3.5',
}: {
  kind: WeatherIconKind
  className?: string
}) {
  switch (kind) {
    case 'sun':
      return <Sun className={`${className} text-amber-500`} />
    case 'moon':
      return <Moon className={`${className} text-indigo-400`} />
    case 'cloud-sun':
      return <CloudSun className={`${className} text-amber-500`} />
    case 'fog':
      return <CloudFog className={`${className} text-stone-400`} />
    case 'drizzle':
      return <CloudDrizzle className={`${className} text-sky-500`} />
    case 'rain':
      return <CloudRain className={`${className} text-sky-500`} />
    case 'storm':
      return <CloudLightning className={`${className} text-amber-500`} />
    case 'snow':
      return <Snowflake className={`${className} text-cyan-400`} />
    default:
      return <Cloud className={`${className} text-stone-400`} />
  }
}

export function WeatherPopover({
  weather,
  open,
  onOpenChange,
  currentScene,
  onSelectScene,
  placement = 'top',
}: WeatherPopoverProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        onOpenChange(false)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenChange(false)
    }
    window.addEventListener('mousedown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('mousedown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onOpenChange])

  const { data, info, location } = weather
  const recommendedMeta = info ? getSceneMeta(info.recommendedScene) : null
  const isMatched = Boolean(info && currentScene === info.recommendedScene)

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => onOpenChange(!open)}
        title={
          data && info
            ? `${location.name}: ${data.temp}°C · ${info.label}`
            : 'Thời tiết thực tế & Khớp theme theo trời'
        }
        aria-label="Thời tiết thực tế và khớp theme theo trời"
        aria-expanded={open}
        className={`inline-flex items-center gap-1 rounded-xl px-2 sm:px-2.5 py-1.5 text-xs font-medium transition-all cursor-pointer select-none ${
          open
            ? 'bg-sky-500/15 text-sky-800 dark:text-sky-300'
            : 'text-[#575551] dark:text-stone-300 hover:bg-stone-900/[0.06] dark:hover:bg-white/10 hover:text-[#191919] dark:hover:text-stone-100'
        }`}
      >
        {weather.loading && !data ? (
          <Loader2 className="w-3.5 h-3.5 animate-spin text-sky-500" />
        ) : info ? (
          <WeatherGlyph kind={info.icon} className="w-3.5 h-3.5 shrink-0" />
        ) : (
          <CloudSun className="w-3.5 h-3.5 shrink-0 text-amber-500" />
        )}
        <span className="font-mono-code tabular-nums text-[11.5px]">
          {data ? `${data.temp}°` : '--°'}
        </span>
      </button>

      {open && (
        <div
          className={`fixed left-3 right-3 bottom-20 max-h-[70dvh] overflow-y-auto sm:overflow-visible sm:max-h-none sm:left-auto sm:bottom-auto sm:absolute sm:right-0 ${
            placement === 'top' ? 'sm:bottom-full sm:mb-3' : 'sm:top-full sm:mt-2'
          } sm:w-[320px] rounded-2xl border border-stone-200/90 dark:border-white/15 bg-white/95 dark:bg-[#161822]/96 backdrop-blur-xl p-3.5 shadow-2xl z-40 animate-modal-in`}
        >
          {/* Header: Location + GPS + Refresh */}
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-1.5 min-w-0">
              <MapPin className="w-3.5 h-3.5 text-sky-500 shrink-0" />
              <span className="text-xs font-semibold text-[#191919] dark:text-stone-100 truncate">
                {location.name}
              </span>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                disabled={weather.locating}
                onClick={weather.detectLocation}
                title="Lấy thời tiết tại vị trí hiện tại (GPS)"
                className="inline-flex items-center gap-1 rounded-lg border border-stone-200/80 dark:border-white/12 bg-stone-50/80 dark:bg-white/6 px-2 py-1 text-[10.5px] font-medium text-[#575551] dark:text-stone-300 hover:border-sky-400/70 hover:text-sky-700 dark:hover:text-sky-300 disabled:opacity-50 transition-colors cursor-pointer"
              >
                {weather.locating ? (
                  <Loader2 className="w-3 h-3 animate-spin" />
                ) : (
                  <LocateFixed className="w-3 h-3" />
                )}
                <span>Định vị</span>
              </button>

              <button
                type="button"
                disabled={weather.loading}
                onClick={weather.refresh}
                title="Cập nhật lại thời tiết"
                aria-label="Cập nhật lại thời tiết"
                className="p-1.5 rounded-lg border border-stone-200/80 dark:border-white/12 bg-stone-50/80 dark:bg-white/6 text-stone-500 hover:text-[#191919] dark:text-stone-400 dark:hover:text-white disabled:opacity-50 transition-colors cursor-pointer"
              >
                <RefreshCw className={`w-3 h-3 ${weather.loading ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>

          {weather.error && (
            <p className="mb-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 px-2.5 py-1.5 text-[11px] text-rose-700 dark:text-rose-300">
              {weather.error}
            </p>
          )}

          {/* Current Weather Summary */}
          {data && info ? (
            <div className="rounded-xl border border-stone-200/80 dark:border-white/10 bg-stone-50/80 dark:bg-white/[0.04] p-3 mb-3">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-white dark:bg-white/8 border border-stone-200/70 dark:border-white/10 flex items-center justify-center shadow-2xs">
                    <WeatherGlyph kind={info.icon} className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-mono-code text-2xl font-semibold tracking-tight text-[#191919] dark:text-stone-50">
                        {data.temp}°C
                      </span>
                      <span className="text-[11px] text-stone-500 dark:text-stone-400">
                        Cảm giác {data.feelsLike}°
                      </span>
                    </div>
                    <p className="text-xs font-medium text-[#3d3b37] dark:text-stone-300">
                      {info.label}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-2.5 pt-2.5 border-t border-stone-200/70 dark:border-white/8 flex items-center justify-between text-[11px] text-[#6b6965] dark:text-stone-400">
                <span className="inline-flex items-center gap-1">
                  <Droplets className="w-3 h-3 text-sky-500" />
                  Độ ẩm {data.humidity}%
                </span>
                <span className="inline-flex items-center gap-1">
                  <Wind className="w-3 h-3 text-teal-500" />
                  Gió {data.windSpeed} km/h
                </span>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-stone-200/80 dark:border-white/10 bg-stone-50/80 dark:bg-white/[0.04] p-4 mb-3 text-center text-xs text-stone-500 dark:text-stone-400">
              {weather.loading ? 'Đang tải thời tiết thực tế…' : 'Chưa có dữ liệu thời tiết.'}
            </div>
          )}

          {/* Smart Scene Match CTA */}
          {info && recommendedMeta && (
            <div className="rounded-xl border border-amber-300/60 dark:border-amber-500/25 bg-amber-50/60 dark:bg-amber-500/[0.08] p-2.5 mb-3">
              <div className="flex items-center justify-between gap-2.5">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-5 h-5 rounded-full shrink-0 border border-black/10 dark:border-white/20 shadow-xs"
                    style={{ background: recommendedMeta.swatchGradient }}
                  />
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono-code uppercase tracking-wider text-amber-800/80 dark:text-amber-300/80">
                      Gợi ý theo trời
                    </div>
                    <div className="text-xs font-semibold text-[#191919] dark:text-stone-100 truncate">
                      {recommendedMeta.label}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={isMatched}
                  onClick={(e) => {
                    onSelectScene(info.recommendedScene, { x: e.clientX, y: e.clientY })
                  }}
                  className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-[11px] font-semibold shrink-0 transition-all cursor-pointer ${
                    isMatched
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 cursor-default'
                      : 'bg-[#191919] dark:bg-stone-100 text-white dark:text-[#191919] hover:opacity-90 active:scale-95 shadow-xs'
                  }`}
                >
                  {isMatched ? (
                    <>
                      <Check className="w-3 h-3" />
                      <span>Đang dùng</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3 h-3" />
                      <span>Khớp theme</span>
                    </>
                  )}
                </button>
              </div>

              <label className="mt-2 pt-2 border-t border-amber-300/40 dark:border-amber-500/15 flex items-center gap-1.5 text-[11px] text-[#5c5a55] dark:text-stone-300 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={weather.autoSync}
                  onChange={(e) => {
                    const next = e.target.checked
                    weather.setAutoSync(next)
                    if (next) {
                      onSelectScene(info.recommendedScene)
                    }
                  }}
                  className="rounded accent-amber-600 cursor-pointer"
                />
                <span>Tự động khớp theme theo trời khi mở trang</span>
              </label>
            </div>
          )}

          {/* Quick City Switcher */}
          <div>
            <div className="text-[10px] font-mono-code uppercase tracking-wider text-stone-400 dark:text-stone-500 mb-1.5">
              Chọn nhanh thành phố
            </div>
            <div className="flex flex-wrap gap-1.5">
              {PRESET_CITIES.map((city) => {
                const active = location.id === city.id
                return (
                  <button
                    key={city.id}
                    type="button"
                    onClick={() => weather.selectCity(city)}
                    className={`rounded-lg border px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                      active
                        ? 'border-sky-400/80 dark:border-sky-500/60 bg-sky-500/12 text-sky-800 dark:text-sky-300 font-semibold'
                        : 'border-stone-200/80 dark:border-white/10 bg-white/70 dark:bg-white/5 text-[#575551] dark:text-stone-300 hover:border-stone-300 dark:hover:border-white/25'
                    }`}
                  >
                    {city.name}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
