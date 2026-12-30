import { Moon, Search, Sun, Unlock } from 'lucide-react'
import { PROFILE } from '../../data/portal'
import { getSceneMeta, type SceneTheme, type TransitionOrigin } from '../../lib/themes'

interface TopBarProps {
  dateLabel: string
  timeLabel: string
  isPrivateUnlocked: boolean
  onLockPrivate: () => void
  onOpenPalette: () => void
  scene: SceneTheme
  onCycleScene: (origin?: TransitionOrigin) => void
  isDark: boolean
  onToggleTheme: (origin?: TransitionOrigin) => void
  isMac: boolean
}

export function TopBar({
  dateLabel,
  timeLabel,
  isPrivateUnlocked,
  onLockPrivate,
  onOpenPalette,
  scene,
  onCycleScene,
  isDark,
  onToggleTheme,
  isMac,
}: TopBarProps) {
  const currentSceneMeta = getSceneMeta(scene)
  const shortcutCompact = isMac ? '⌘K' : 'Ctrl K'

  return (
    <header className="scene-glass-bar sticky top-3 sm:top-4 z-30 rounded-2xl border px-3.5 sm:px-4 py-2.5 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_28px_-12px_rgba(0,0,0,0.55)] flex items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <a href="#" className="inline-flex items-center gap-2.5 group focus:outline-none">
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#191919] dark:bg-stone-100 text-white dark:text-[#191919] font-serif-editorial italic font-semibold text-sm tracking-tight shadow-2xs">
            ĐV
          </span>
          <span className="font-semibold text-sm tracking-[-0.02em] text-[#191919] dark:text-stone-100">
            {PROFILE.domain}
          </span>
        </a>

        <span className="hidden md:inline text-stone-300 dark:text-stone-700">·</span>

        <div className="hidden md:flex items-center gap-2 text-xs text-[#6b6965] dark:text-stone-400">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="font-mono-code tabular-nums text-[11.5px] text-stone-700 dark:text-stone-300">
            {timeLabel}
          </span>
          <span className="text-stone-300 dark:text-stone-700">/</span>
          <span className="capitalize truncate">{dateLabel}</span>
        </div>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        {isPrivateUnlocked && (
          <button
            type="button"
            onClick={onLockPrivate}
            title="Đang mở Không gian riêng tư — Nhấn để khóa"
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300/80 dark:border-emerald-800/80 bg-emerald-50/90 dark:bg-emerald-950/50 px-2.5 py-1.5 text-xs font-medium text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100/80 dark:hover:bg-emerald-900/50 transition-all cursor-pointer"
          >
            <Unlock className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Riêng tư</span>
          </button>
        )}

        <button
          type="button"
          onClick={onOpenPalette}
          className="inline-flex items-center gap-2 rounded-xl border border-stone-200/80 dark:border-white/12 bg-white/65 dark:bg-white/5 px-3 py-1.5 text-xs text-[#575551] dark:text-stone-300 hover:border-stone-300 dark:hover:border-white/25 hover:bg-white dark:hover:bg-white/10 hover:text-[#191919] dark:hover:text-stone-100 transition-all cursor-pointer"
        >
          <Search className="w-3.5 h-3.5" />
          <span className="hidden xs:inline sm:inline">Tìm nhanh</span>
          <kbd className="hidden sm:inline font-mono-code text-[10px] px-1.5 py-0.2 rounded border border-stone-200/80 dark:border-white/15 bg-white/80 dark:bg-white/10 text-stone-500 dark:text-stone-300">
            {shortcutCompact}
          </kbd>
        </button>

        <button
          type="button"
          onClick={(e) => onCycleScene({ x: e.clientX, y: e.clientY })}
          title="Đổi theme"
          aria-label="Đổi theme"
          className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200/80 dark:border-white/12 bg-white/65 dark:bg-white/5 px-2.5 py-1.5 text-xs font-medium text-[#575551] dark:text-stone-300 hover:border-stone-300 dark:hover:border-white/25 hover:bg-white dark:hover:bg-white/10 hover:text-[#191919] dark:hover:text-stone-100 active:scale-[0.97] transition-all cursor-pointer select-none"
        >
          <span
            className="w-3 h-3 rounded-full shrink-0 border border-black/10 dark:border-white/20 shadow-2xs transition-all duration-300"
            style={{ background: currentSceneMeta.swatchGradient }}
          />
          <span>Đổi theme</span>
        </button>

        <button
          type="button"
          onClick={(e) => onToggleTheme({ x: e.clientX, y: e.clientY })}
          title={isDark ? 'Chuyển sang chế độ Sáng' : 'Chuyển sang chế độ Tối'}
          aria-label={isDark ? 'Chuyển sang chế độ Sáng' : 'Chuyển sang chế độ Tối'}
          className="inline-flex items-center justify-center rounded-xl border border-stone-200/80 dark:border-white/12 bg-white/65 dark:bg-white/5 p-1.5 text-[#575551] dark:text-stone-300 hover:border-stone-300 dark:hover:border-white/25 hover:bg-white dark:hover:bg-white/10 hover:text-[#191919] dark:hover:text-stone-100 transition-all cursor-pointer"
        >
          {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
        </button>
      </div>
    </header>
  )
}
