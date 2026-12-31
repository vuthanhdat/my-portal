import { useEffect, useState } from 'react'
import { ArrowDown, ChevronDown, ChevronRight, ChevronUp, Maximize2, Wrench } from 'lucide-react'
import { getOmikujiRank } from '../../data/omikuji'
import type { DeskWidgetsController } from '../../hooks/useDeskWidgets'
import type { FocusStudioController } from '../../hooks/useFocusStudio'
import type { OmikujiController } from '../../hooks/useOmikuji'
import type { WeatherController } from '../../hooks/useWeather'
import type { SceneTheme, TransitionOrigin } from '../../lib/themes'
import { FocusStudioPopover } from '../portal/FocusStudioPopover'
import { WeatherPopover } from './WeatherPopover'
import { WidgetsMenuPopover } from './WidgetsMenuPopover'

const DOCK_HINT_KEY = 'portal-dock-hint-seen'
const DOCK_COLLAPSED_KEY = 'portal-dock-collapsed'

function loadHintVisible(): boolean {
  if (typeof window === 'undefined') return false
  try {
    return localStorage.getItem(DOCK_HINT_KEY) !== '1'
  } catch {
    return true
  }
}

function loadDockCollapsed(): boolean {
  if (typeof window === 'undefined') return false
  try {
    return localStorage.getItem(DOCK_COLLAPSED_KEY) === '1'
  } catch {
    return false
  }
}

function PeekingNeko({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      title="Mèo Neko — Tiện ích cá nhân ở đây nè!"
      aria-label="Mở tiện ích cá nhân"
      className="group/neko relative -mb-2.5 sm:-mb-4 mr-0 sm:mr-2 inline-flex items-end focus:outline-none cursor-pointer select-none"
    >
      <svg
        viewBox="0 0 84 52"
        className="w-16 h-10 sm:w-28 sm:h-16 drop-shadow-[0_4px_10px_rgba(0,0,0,0.18)] transition-transform duration-200 group-hover/neko:-translate-y-1.5"
        fill="none"
      >
        {/* Ears */}
        <path
          d="M22,22 L18,4 L36,14 Z"
          fill="#fffbeb"
          stroke="#292524"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M62,22 L66,4 L48,14 Z"
          fill="#fffbeb"
          stroke="#292524"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M23,18 L21,9 L31,14 Z" fill="#fda4af" />
        <path d="M61,18 L63,9 L53,14 Z" fill="#fda4af" />

        {/* Peeking round head */}
        <path
          d="M16,42 C16,22 28,12 42,12 C56,12 68,22 68,42 Z"
          fill="#fffbeb"
          stroke="#292524"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Forehead tabby stripes */}
        <path
          d="M38,14 L38,19 M42,13 L42,20 M46,14 L46,19"
          stroke="#f59e0b"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Cute eyes looking down at the dock */}
        <circle cx="32" cy="28" r="2.6" fill="#292524" />
        <circle cx="52" cy="28" r="2.6" fill="#292524" />
        <circle cx="31.2" cy="27.2" r="0.9" fill="#ffffff" />
        <circle cx="51.2" cy="27.2" r="0.9" fill="#ffffff" />
        {/* Rosy cheeks */}
        <ellipse cx="25" cy="33" rx="3.8" ry="2" fill="#fb7185" opacity="0.55" />
        <ellipse cx="59" cy="33" rx="3.8" ry="2" fill="#fb7185" opacity="0.55" />
        {/* Cat mouth :3 */}
        <path
          d="M38,33 Q40,36 42,33 Q44,36 46,33"
          stroke="#292524"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        {/* Two tiny paws resting on top of the dock */}
        <ellipse cx="24" cy="43" rx="6" ry="4.2" fill="#fffbeb" stroke="#292524" strokeWidth="2.2" />
        <ellipse cx="60" cy="43" rx="6" ry="4.2" fill="#fffbeb" stroke="#292524" strokeWidth="2.2" />
      </svg>
    </button>
  )
}

interface DeskDockProps {
  deskWidgets: DeskWidgetsController
  widgetsMenuOpen: boolean
  onWidgetsMenuOpenChange: (open: boolean) => void
  focusStudio: FocusStudioController
  focusStudioOpen: boolean
  onFocusStudioOpenChange: (open: boolean) => void
  weather: WeatherController
  weatherOpen: boolean
  onWeatherOpenChange: (open: boolean) => void
  currentScene: SceneTheme
  onSelectScene: (scene: SceneTheme, origin?: TransitionOrigin) => void
  omikuji: OmikujiController
  onOpenOmikuji: () => void
  onOpenToolbox: () => void
  onEnterZen: () => void
}

export function DeskDock({
  deskWidgets,
  widgetsMenuOpen,
  onWidgetsMenuOpenChange,
  focusStudio,
  focusStudioOpen,
  onFocusStudioOpenChange,
  weather,
  weatherOpen,
  onWeatherOpenChange,
  currentScene,
  onSelectScene,
  omikuji,
  onOpenOmikuji,
  onOpenToolbox,
  onEnterZen,
}: DeskDockProps) {
  const [showHint, setShowHint] = useState(loadHintVisible)
  const [collapsed, setCollapsed] = useState(loadDockCollapsed)
  const todayRank = omikuji.fortune ? getOmikujiRank(omikuji.fortune.rankId) : null

  const dismissHint = () => {
    if (!showHint) return
    setShowHint(false)
    try {
      localStorage.setItem(DOCK_HINT_KEY, '1')
    } catch {
      // Ignore storage errors
    }
  }

  const updateCollapsed = (next: boolean) => {
    setCollapsed(next)
    if (next) {
      dismissHint()
      onWeatherOpenChange(false)
      onWidgetsMenuOpenChange(false)
      onFocusStudioOpenChange(false)
    }
    try {
      localStorage.setItem(DOCK_COLLAPSED_KEY, next ? '1' : '0')
    } catch {
      // Ignore storage errors
    }
  }

  const anyPopoverOpen = widgetsMenuOpen || focusStudioOpen || weatherOpen

  // Auto-expand if a popover is opened externally (e.g. via Command Palette)
  useEffect(() => {
    if (anyPopoverOpen && collapsed) {
      setCollapsed(false)
    }
  }, [anyPopoverOpen, collapsed])

  if (collapsed) {
    const hasActiveSoundOrPomo = focusStudio.isPlaying || focusStudio.pomoRunning
    return (
      <div className="pointer-events-none fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] right-3 sm:bottom-5 sm:right-5 z-30 flex flex-col items-end">
        <button
          type="button"
          onClick={() => updateCollapsed(false)}
          title="Mở rộng thanh tiện ích"
          aria-label="Mở rộng thanh tiện ích"
          className="pointer-events-auto scene-glass-bar group inline-flex items-center gap-1.5 rounded-full border pl-2 pr-2.5 py-1.5 text-xs font-medium text-[#575551] dark:text-stone-300 hover:text-[#191919] dark:hover:text-stone-100 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.22)] dark:shadow-[0_12px_30px_-8px_rgba(0,0,0,0.65)] active:scale-95 transition-all cursor-pointer select-none"
        >
          {/* Mini Neko face badge */}
          <svg viewBox="0 0 32 28" className="w-5 h-4 shrink-0" fill="none" aria-hidden="true">
            <path d="M7,11 L5,3 L13,7 Z" fill="#fffbeb" stroke="#292524" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M25,11 L27,3 L19,7 Z" fill="#fffbeb" stroke="#292524" strokeWidth="1.8" strokeLinejoin="round" />
            <ellipse cx="16" cy="17" rx="11" ry="9" fill="#fffbeb" stroke="#292524" strokeWidth="1.8" />
            <circle cx="12" cy="16" r="1.4" fill="#292524" />
            <circle cx="20" cy="16" r="1.4" fill="#292524" />
            <path d="M14,19 Q15,21 16,19 Q17,21 18,19" stroke="#292524" strokeWidth="1.3" strokeLinecap="round" />
          </svg>

          {weather.data && (
            <span className="font-mono-code tabular-nums text-[11px] opacity-85">
              {weather.data.temp}°
            </span>
          )}

          {hasActiveSoundOrPomo && (
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
          )}

          <ChevronUp className="w-3.5 h-3.5 opacity-70 transition-transform group-hover:-translate-y-0.5" />
        </button>
      </div>
    )
  }

  return (
    <div className="pointer-events-none fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] sm:inset-x-auto sm:bottom-5 sm:right-5 z-30 flex flex-col items-center sm:items-end">
      {/* Peeking Chibi Neko + gentle pointer bubble right above the dock */}
      {!anyPopoverOpen && (
        <div className="flex items-end gap-1.5 pointer-events-auto">
          {showHint && (
            <button
              type="button"
              onClick={() => {
                dismissHint()
                onWidgetsMenuOpenChange(true)
              }}
              className="mb-1 sm:mb-1.5 inline-flex items-center gap-1 rounded-full border border-amber-300/80 dark:border-amber-500/40 bg-white/95 dark:bg-[#161822]/95 backdrop-blur-md px-2.5 py-1 text-[11px] font-medium text-[#2c2b28] dark:text-stone-200 shadow-md hover:border-amber-400 transition-colors cursor-pointer"
            >
              <span>Tiện ích ở đây nè</span>
              <ArrowDown className="w-3 h-3 text-amber-600 dark:text-amber-400 animate-bounce" />
            </button>
          )}
          <PeekingNeko
            onClick={() => {
              dismissHint()
              onWidgetsMenuOpenChange(!widgetsMenuOpen)
            }}
          />
        </div>
      )}

      <div className="pointer-events-auto scene-glass-bar inline-flex items-center gap-1 rounded-2xl border p-1.5 shadow-[0_10px_32px_-10px_rgba(0,0,0,0.22)] dark:shadow-[0_14px_38px_-10px_rgba(0,0,0,0.65)]">
        {/* 0. Live Weather & Smart Scene Matcher */}
        <WeatherPopover
          weather={weather}
          open={weatherOpen}
          onOpenChange={(next) => {
            if (next) {
              dismissHint()
              onWidgetsMenuOpenChange(false)
              onFocusStudioOpenChange(false)
            }
            onWeatherOpenChange(next)
          }}
          currentScene={currentScene}
          onSelectScene={onSelectScene}
          placement="top"
        />

        <span className="h-4 w-px bg-stone-300/70 dark:bg-white/12" />

        {/* 1. Daily Bilingual Omikuji */}
        <button
          type="button"
          onClick={() => {
            dismissHint()
            onWeatherOpenChange(false)
            onWidgetsMenuOpenChange(false)
            onFocusStudioOpenChange(false)
            onOpenOmikuji()
          }}
          title="おみくじ · Rút quẻ đầu ngày (Nhật – Việt)"
          aria-label="Rút quẻ Omikuji đầu ngày"
          className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium transition-all cursor-pointer select-none ${
            todayRank
              ? 'bg-rose-500/12 text-rose-700 dark:text-rose-300 hover:bg-rose-500/20'
              : 'text-[#575551] dark:text-stone-300 hover:bg-stone-900/[0.06] dark:hover:bg-white/10 hover:text-[#191919] dark:hover:text-stone-100'
          }`}
        >
          <span className="inline-flex items-center justify-center w-4 h-4 rounded-sm border border-rose-500/70 text-[10px] font-bold text-rose-600 dark:text-rose-400 leading-none">
            {todayRank ? todayRank.kanji.slice(0, 1) : '籤'}
          </span>
          <span className="hidden sm:inline">
            {todayRank ? todayRank.vi : 'Rút quẻ'}
          </span>
        </button>

        <span className="h-4 w-px bg-stone-300/70 dark:bg-white/12" />

        {/* 2. Sticky Notes & Chibi Stickers */}
        <WidgetsMenuPopover
          desk={deskWidgets}
          open={widgetsMenuOpen}
          onOpenChange={(next) => {
            if (next) {
              dismissHint()
              onWeatherOpenChange(false)
              onFocusStudioOpenChange(false)
            }
            onWidgetsMenuOpenChange(next)
          }}
          placement="top"
        />

        <span className="h-4 w-px bg-stone-300/70 dark:bg-white/12" />

        {/* 3. Ambient Sound Mixer & Pomodoro */}
        <FocusStudioPopover
          studio={focusStudio}
          open={focusStudioOpen}
          onOpenChange={(next) => {
            if (next) {
              dismissHint()
              onWeatherOpenChange(false)
              onWidgetsMenuOpenChange(false)
            }
            onFocusStudioOpenChange(next)
          }}
          placement="top"
          showLabel
        />

        <span className="h-4 w-px bg-stone-300/70 dark:bg-white/12" />

        {/* 4. Personal Toolbox (Calc, Todo, Markets, Countdown, Breathing) */}
        <button
          type="button"
          onClick={() => {
            dismissHint()
            onWeatherOpenChange(false)
            onWidgetsMenuOpenChange(false)
            onFocusStudioOpenChange(false)
            onOpenToolbox()
          }}
          title="Hộp công cụ — Tính nhanh, Việc hôm nay, Thị trường, Đếm ngược, Thở 1 phút"
          aria-label="Mở Hộp công cụ cá nhân"
          className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium text-[#575551] dark:text-stone-300 hover:bg-stone-900/[0.06] dark:hover:bg-white/10 hover:text-[#191919] dark:hover:text-stone-100 transition-all cursor-pointer select-none"
        >
          <Wrench className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Công cụ</span>
        </button>

        <span className="h-4 w-px bg-stone-300/70 dark:bg-white/12" />

        {/* 5. Zen Mode (Full-screen scenic relaxation) */}
        <button
          type="button"
          onClick={() => {
            dismissHint()
            onWeatherOpenChange(false)
            onWidgetsMenuOpenChange(false)
            onFocusStudioOpenChange(false)
            onEnterZen()
          }}
          title="Chế độ Zen toàn màn hình (Phím Z)"
          aria-label="Chế độ Zen toàn màn hình"
          className="inline-flex items-center justify-center rounded-xl p-1.5 text-[#575551] dark:text-stone-300 hover:bg-stone-900/[0.06] dark:hover:bg-white/10 hover:text-[#191919] dark:hover:text-stone-100 transition-all cursor-pointer select-none"
        >
          <Maximize2 className="w-3.5 h-3.5" />
        </button>

        <span className="h-4 w-px bg-stone-300/70 dark:bg-white/12" />

        {/* 6. Collapse Dock */}
        <button
          type="button"
          onClick={() => updateCollapsed(true)}
          title="Thu gọn thanh tiện ích"
          aria-label="Thu gọn thanh tiện ích"
          className="inline-flex items-center justify-center rounded-xl p-1.5 text-stone-400 hover:bg-stone-900/[0.06] dark:hover:bg-white/10 hover:text-[#191919] dark:hover:text-stone-100 transition-all cursor-pointer select-none"
        >
          <ChevronDown className="w-3.5 h-3.5 sm:hidden" />
          <ChevronRight className="w-3.5 h-3.5 hidden sm:block" />
        </button>
      </div>
    </div>
  )
}
