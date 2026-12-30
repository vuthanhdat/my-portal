import { useEffect, useMemo } from 'react'
import { Headphones, Minimize2, Palette, Pause, Play, Timer } from 'lucide-react'
import { formatCountdown, type FocusStudioController } from '../../hooks/useFocusStudio'
import { getSceneMeta, type SceneTheme, type TransitionOrigin } from '../../lib/themes'
import { getCanChi, solarToLunar } from '../../lib/vietnameseLunar'

interface ZenOverlayProps {
  open: boolean
  onClose: () => void
  timeLabel: string
  dateLabel: string
  scene: SceneTheme
  onCycleScene: (origin?: TransitionOrigin) => void
  focusStudio: FocusStudioController
}

export function ZenOverlay({
  open,
  onClose,
  timeLabel,
  dateLabel,
  scene,
  onCycleScene,
  focusStudio,
}: ZenOverlayProps) {
  const lunarSummary = useMemo(() => {
    const now = new Date()
    const lunar = solarToLunar(now.getDate(), now.getMonth() + 1, now.getFullYear())
    const canChi = getCanChi(lunar)
    return `${lunar.day}/${lunar.month}${lunar.isLeap ? 'N' : ''} ÂL · ${canChi.year}`
  }, [])

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key.toLowerCase() === 'z') {
        e.preventDefault()
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.documentElement.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  const sceneMeta = getSceneMeta(scene)

  return (
    <div className="pointer-events-none fixed inset-0 z-30 flex flex-col items-center justify-between p-6 sm:p-10 animate-backdrop-in">
      {/* Subtle top-right exit bar */}
      <div className="w-full flex items-center justify-between">
        <div className="pointer-events-auto scene-glass-bar inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs text-[#575551] dark:text-stone-300 opacity-75 hover:opacity-100 transition-opacity">
          <span
            className="w-2.5 h-2.5 rounded-full border border-black/15 dark:border-white/25"
            style={{ background: sceneMeta.swatchGradient }}
          />
          <span className="font-medium">{sceneMeta.label}</span>
          {scene === 'hanabi' && (
            <span className="hidden sm:inline text-[10.5px] opacity-70">· Bấm nền trời để bắn pháo</span>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="pointer-events-auto scene-glass-bar inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium text-[#575551] dark:text-stone-200 hover:text-[#191919] dark:hover:text-white opacity-80 hover:opacity-100 transition-all cursor-pointer"
        >
          <Minimize2 className="w-3.5 h-3.5" />
          <span>Thoát Zen</span>
          <kbd className="hidden sm:inline font-mono-code text-[10px] opacity-65 ml-0.5">Esc</kbd>
        </button>
      </div>

      {/* Center Minimal Editorial Clock */}
      <div className="text-center select-none my-auto">
        <div className="font-mono-code tabular-nums text-6xl sm:text-8xl font-semibold tracking-tight text-[#191919]/90 dark:text-white/92 drop-shadow-[0_4px_24px_rgba(0,0,0,0.18)]">
          {timeLabel}
        </div>
        <div className="mt-3 inline-flex flex-wrap items-center justify-center gap-2 rounded-full scene-plaque border px-4 py-1.5 text-xs sm:text-sm text-[#575551] dark:text-stone-200">
          <span className="capitalize">{dateLabel}</span>
          <span className="opacity-40">·</span>
          <span className="font-mono-code text-xs opacity-85">{lunarSummary}</span>
        </div>

        {focusStudio.pomoRunning && (
          <div className="mt-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/50 bg-emerald-500/15 backdrop-blur-md px-3.5 py-1 text-xs font-mono-code font-semibold text-emerald-800 dark:text-emerald-200">
              <Timer className="w-3.5 h-3.5" />
              <span>Pomodoro {formatCountdown(focusStudio.secondsLeft)}</span>
            </span>
          </div>
        )}
      </div>

      {/* Minimal Bottom Controls */}
      <div className="pointer-events-auto scene-glass-bar inline-flex items-center gap-1.5 rounded-full border p-1.5 shadow-lg opacity-80 hover:opacity-100 transition-opacity">
        <button
          type="button"
          onClick={focusStudio.togglePlay}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
            focusStudio.isPlaying
              ? 'bg-emerald-500/18 text-emerald-800 dark:text-emerald-200'
              : 'text-[#575551] dark:text-stone-300 hover:bg-stone-900/[0.06] dark:hover:bg-white/10'
          }`}
        >
          {focusStudio.isPlaying ? (
            <Pause className="w-3.5 h-3.5" />
          ) : (
            <Play className="w-3.5 h-3.5" />
          )}
          <Headphones className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">
            {focusStudio.isPlaying ? 'Đang phát âm nền' : 'Bật âm nền'}
          </span>
        </button>

        <span className="h-4 w-px bg-stone-300/70 dark:bg-white/15" />

        <button
          type="button"
          onClick={(e) => onCycleScene({ x: e.clientX, y: e.clientY })}
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[#575551] dark:text-stone-300 hover:bg-stone-900/[0.06] dark:hover:bg-white/10 transition-colors cursor-pointer"
        >
          <Palette className="w-3.5 h-3.5" />
          <span>Đổi cảnh</span>
        </button>
      </div>
    </div>
  )
}
