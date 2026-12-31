import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, Moon, Pin, Search, Shuffle, Sun, Unlock } from 'lucide-react'
import { PROFILE } from '../../data/portal'
import {
  getSceneMeta,
  SCENE_THEMES,
  type SceneTheme,
  type TransitionOrigin,
} from '../../lib/themes'

interface TopBarProps {
  dateLabel: string
  timeLabel: string
  isPrivateUnlocked: boolean
  onLockPrivate: () => void
  onOpenPalette: () => void
  onOpenCalendar: () => void
  scene: SceneTheme
  defaultScene: SceneTheme | null
  savingDefaultScene: boolean
  onCycleScene: (origin?: TransitionOrigin) => void
  onSelectScene: (scene: SceneTheme, origin?: TransitionOrigin) => void
  onSetDefaultScene: (scene: SceneTheme) => void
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
  onOpenCalendar,
  scene,
  defaultScene,
  savingDefaultScene,
  onCycleScene,
  onSelectScene,
  onSetDefaultScene,
  isDark,
  onToggleTheme,
  isMac,
}: TopBarProps) {
  const [themeMenuOpen, setThemeMenuOpen] = useState(false)
  const themeMenuRef = useRef<HTMLDivElement>(null)
  const currentSceneMeta = getSceneMeta(scene)
  const shortcutCompact = isMac ? '⌘K' : 'Ctrl K'

  useEffect(() => {
    if (!isPrivateUnlocked) {
      setThemeMenuOpen(false)
    }
  }, [isPrivateUnlocked])

  useEffect(() => {
    if (!themeMenuOpen) return
    const onPointerDown = (e: MouseEvent) => {
      if (!themeMenuRef.current?.contains(e.target as Node)) {
        setThemeMenuOpen(false)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setThemeMenuOpen(false)
    }
    window.addEventListener('mousedown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('mousedown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [themeMenuOpen])

  return (
    <header className="scene-glass-bar sticky top-2.5 sm:top-4 z-30 rounded-2xl border px-2.5 sm:px-4 py-2 sm:py-2.5 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_28px_-12px_rgba(0,0,0,0.55)] flex items-center justify-between gap-2 sm:gap-3">
      <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 overflow-hidden">
        <a href="#" className="inline-flex items-center gap-2 sm:gap-2.5 shrink-0 group focus:outline-none">
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#191919] dark:bg-stone-100 text-white dark:text-[#191919] font-serif-editorial italic font-semibold text-sm tracking-tight shadow-2xs">
            ĐV
          </span>
          <span className="font-semibold text-[13px] sm:text-sm tracking-[-0.02em] text-[#191919] dark:text-stone-100 truncate">
            {PROFILE.domain}
          </span>
        </a>

        <span className="hidden md:inline shrink-0 text-stone-300 dark:text-stone-700">·</span>

        <button
          type="button"
          onClick={onOpenCalendar}
          title="Nhấn để mở Lịch Dương – Âm Việt Nam"
          className="hidden md:flex items-center gap-2 min-w-0 overflow-hidden rounded-lg px-2 py-1 -mx-2 text-xs text-[#6b6965] dark:text-stone-400 hover:bg-stone-900/[0.05] dark:hover:bg-white/8 hover:text-[#191919] dark:hover:text-stone-200 transition-colors cursor-pointer"
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="font-mono-code tabular-nums shrink-0 text-[11.5px] text-stone-700 dark:text-stone-300">
            {timeLabel}
          </span>
          <span className="hidden lg:inline shrink-0 text-stone-300 dark:text-stone-700">/</span>
          <span className="hidden lg:inline capitalize truncate">{dateLabel}</span>
        </button>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        {isPrivateUnlocked && (
          <button
            type="button"
            onClick={onLockPrivate}
            title="Đang mở Không gian riêng tư — Nhấn để khóa"
            aria-label="Đang mở Không gian riêng tư — Nhấn để khóa"
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300/80 dark:border-emerald-800/80 bg-emerald-50/90 dark:bg-emerald-950/50 p-1.5 sm:px-2.5 text-xs font-medium text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100/80 dark:hover:bg-emerald-900/50 transition-all cursor-pointer"
          >
            <Unlock className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">Riêng tư</span>
          </button>
        )}

        <button
          type="button"
          onClick={onOpenPalette}
          title="Tìm nhanh"
          aria-label="Tìm nhanh"
          className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200/80 dark:border-white/12 bg-white/65 dark:bg-white/5 px-2 sm:px-2.5 py-1.5 text-xs text-[#575551] dark:text-stone-300 hover:border-stone-300 dark:hover:border-white/25 hover:bg-white dark:hover:bg-white/10 hover:text-[#191919] dark:hover:text-stone-100 transition-all cursor-pointer"
        >
          <Search className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Tìm</span>
          <kbd className="hidden md:inline font-mono-code text-[10px] px-1.5 py-0.2 rounded border border-stone-200/80 dark:border-white/15 bg-white/80 dark:bg-white/10 text-stone-500 dark:text-stone-300">
            {shortcutCompact}
          </kbd>
        </button>

        <div className="relative" ref={themeMenuRef}>
          <button
            type="button"
            onClick={(e) => {
              if (isPrivateUnlocked) {
                setThemeMenuOpen((prev) => !prev)
              } else {
                onCycleScene({ x: e.clientX, y: e.clientY })
              }
            }}
            title={isPrivateUnlocked ? 'Chọn theme thủ công' : 'Đổi theme ngẫu nhiên'}
            aria-label={isPrivateUnlocked ? 'Chọn theme thủ công' : 'Đổi theme ngẫu nhiên'}
            aria-expanded={isPrivateUnlocked ? themeMenuOpen : undefined}
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200/80 dark:border-white/12 bg-white/65 dark:bg-white/5 px-2 sm:px-2.5 py-1.5 text-xs font-medium text-[#575551] dark:text-stone-300 hover:border-stone-300 dark:hover:border-white/25 hover:bg-white dark:hover:bg-white/10 hover:text-[#191919] dark:hover:text-stone-100 active:scale-[0.97] transition-all cursor-pointer select-none"
          >
            <span
              className="w-3 h-3 rounded-full shrink-0 border border-black/10 dark:border-white/20 shadow-2xs transition-all duration-300"
              style={{ background: currentSceneMeta.swatchGradient }}
            />
            <span className="max-w-[76px] sm:max-w-[120px] truncate">
              {isPrivateUnlocked ? currentSceneMeta.label : 'Đổi theme'}
            </span>
            {isPrivateUnlocked && (
              <ChevronDown
                className={`w-3 h-3 opacity-70 transition-transform duration-200 ${
                  themeMenuOpen ? 'rotate-180' : ''
                }`}
              />
            )}
          </button>

          {isPrivateUnlocked && themeMenuOpen && (
            <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-stone-200/90 dark:border-white/15 bg-white/95 dark:bg-[#161822]/95 backdrop-blur-xl p-1.5 shadow-xl z-40 animate-modal-in">
              <button
                type="button"
                onClick={(e) => {
                  onCycleScene({ x: e.clientX, y: e.clientY })
                  setThemeMenuOpen(false)
                }}
                className="w-full flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-xs font-medium text-[#575551] dark:text-stone-300 hover:bg-stone-900/[0.06] dark:hover:bg-white/10 hover:text-[#191919] dark:hover:text-stone-100 transition-colors cursor-pointer"
              >
                <Shuffle className="w-3.5 h-3.5 shrink-0 opacity-80" />
                <span>Ngẫu nhiên</span>
              </button>

              <div className="my-1 border-t border-stone-200/70 dark:border-white/10" />

              <div className="max-h-72 overflow-y-auto space-y-0.5">
                {SCENE_THEMES.map((item) => {
                  const isActive = item.id === scene
                  const isDefault = item.id === defaultScene
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={(e) => {
                        onSelectScene(item.id, { x: e.clientX, y: e.clientY })
                        setThemeMenuOpen(false)
                      }}
                      className={`w-full flex items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-xs transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-stone-900/[0.08] dark:bg-white/12 font-semibold text-[#191919] dark:text-stone-100'
                          : 'font-medium text-[#575551] dark:text-stone-300 hover:bg-stone-900/[0.05] dark:hover:bg-white/8 hover:text-[#191919] dark:hover:text-stone-100'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="w-3.5 h-3.5 rounded-full shrink-0 border border-black/10 dark:border-white/20"
                          style={{ background: item.swatchGradient }}
                        />
                        <span className="truncate">{item.label}</span>
                      </span>
                      <span className="flex items-center gap-1.5 shrink-0">
                        {isDefault && (
                          <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-md bg-amber-500/15 text-amber-700 dark:text-amber-300">
                            Mặc định
                          </span>
                        )}
                        {isActive && (
                          <Check className="w-3.5 h-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        )}
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className="my-1 border-t border-stone-200/70 dark:border-white/10" />

              <button
                type="button"
                disabled={savingDefaultScene || scene === defaultScene}
                onClick={() => {
                  onSetDefaultScene(scene)
                  setThemeMenuOpen(false)
                }}
                className="w-full flex items-center gap-2 rounded-xl px-2.5 py-2 text-xs font-medium text-amber-700 dark:text-amber-300 hover:bg-amber-500/10 disabled:opacity-50 disabled:cursor-default transition-colors cursor-pointer"
              >
                <Pin className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">
                  {savingDefaultScene
                    ? 'Đang lưu mặc định...'
                    : scene === defaultScene
                      ? 'Đang là theme mặc định'
                      : `Đặt "${currentSceneMeta.label}" làm mặc định`}
                </span>
              </button>
            </div>
          )}
        </div>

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
