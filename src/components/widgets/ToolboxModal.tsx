import { useEffect } from 'react'
import {
  Calculator,
  Calendar,
  CalendarClock,
  CheckSquare,
  Globe2,
  QrCode,
  Wind,
  X,
} from 'lucide-react'
import { BreathingTool } from './tools/BreathingTool'
import { CountdownTool } from './tools/CountdownTool'
import { DailyTodosTool } from './tools/DailyTodosTool'
import { LunarCalendarTool } from './tools/LunarCalendarTool'
import { MarketClockTool } from './tools/MarketClockTool'
import { QrPasswordTool } from './tools/QrPasswordTool'
import { QuickCalcTool } from './tools/QuickCalcTool'

export type ToolboxTabId =
  | 'calendar'
  | 'calc'
  | 'todos'
  | 'markets'
  | 'countdown'
  | 'breath'
  | 'qr'

interface ToolboxModalProps {
  open: boolean
  activeTab: ToolboxTabId
  onChangeTab: (tab: ToolboxTabId) => void
  onClose: () => void
}

const TOOL_TABS: { id: ToolboxTabId; label: string; icon: typeof Calculator }[] = [
  { id: 'calendar', label: 'Lịch', icon: Calendar },
  { id: 'calc', label: 'Tính', icon: Calculator },
  { id: 'todos', label: 'Việc', icon: CheckSquare },
  { id: 'markets', label: 'Chứng', icon: Globe2 },
  { id: 'countdown', label: 'Đếm', icon: CalendarClock },
  { id: 'breath', label: 'Thở', icon: Wind },
  { id: 'qr', label: 'QR & Pass', icon: QrCode },
]

export function ToolboxModal({
  open,
  activeTab,
  onChangeTab,
  onClose,
}: ToolboxModalProps) {
  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-slate-950/30 dark:bg-black/60 backdrop-blur-md animate-backdrop-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Hộp công cụ cá nhân"
    >
      <div
        className="relative w-full max-w-[520px] max-h-[88dvh] overflow-y-auto rounded-[24px] sm:rounded-[28px] border border-white/75 dark:border-white/14 bg-white/92 sm:bg-white/76 dark:bg-[#111522]/94 sm:dark:bg-[#111522]/80 sm:backdrop-blur-2xl sm:saturate-150 text-[#2c2b28] dark:text-stone-200 shadow-[0_24px_70px_-16px_rgba(15,23,42,0.28),inset_0_1px_0_rgba(255,255,255,0.85)] dark:shadow-[0_28px_80px_-16px_rgba(0,0,0,0.78),inset_0_1px_0_rgba(255,255,255,0.12)] animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle ambient top sheen */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-28 rounded-t-[28px] opacity-70 dark:opacity-40"
          style={{
            background:
              'radial-gradient(ellipse 80% 100% at 50% -20%, rgba(16, 185, 129, 0.14), rgba(56, 189, 248, 0.06) 55%, transparent 80%)',
          }}
        />

        {/* Editorial Header */}
        <div className="relative flex items-start justify-between px-5 sm:px-6 pt-5 pb-3.5">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-mono-code uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400">
              <span className="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>DESK TOOLBOX · LOCAL</span>
            </div>
            <h2 className="mt-0.5 font-serif-editorial text-xl sm:text-[23px] font-medium tracking-[-0.02em] text-[#191919] dark:text-stone-100 leading-snug">
              Hộp công cụ cá nhân
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-stone-200/80 dark:border-white/12 bg-white/65 dark:bg-white/6 text-stone-500 hover:text-[#191919] dark:text-stone-400 dark:hover:text-white hover:bg-white dark:hover:bg-white/12 transition-all cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Frosted Segmented Tabs */}
        <div className="relative px-5 sm:px-6 pb-3">
          <div className="grid grid-cols-4 sm:grid-cols-7 gap-1 rounded-2xl border border-stone-900/[0.06] dark:border-white/10 bg-stone-900/[0.04] dark:bg-white/[0.04] p-1">
            {TOOL_TABS.map(({ id, label, icon: Icon }) => {
              const active = activeTab === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onChangeTab(id)}
                  className={`flex flex-col items-center justify-center gap-1 rounded-xl py-2 px-1 text-[10.5px] transition-all cursor-pointer ${
                    active
                      ? 'bg-white/92 dark:bg-white/14 text-[#191919] dark:text-stone-100 font-semibold shadow-[0_2px_10px_-3px_rgba(0,0,0,0.14)] ring-1 ring-black/[0.04] dark:ring-white/12'
                      : 'text-[#6b6965] dark:text-stone-400 font-medium hover:text-[#191919] dark:hover:text-stone-200 hover:bg-white/45 dark:hover:bg-white/5'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${active ? 'text-emerald-600 dark:text-emerald-400' : ''}`} />
                  <span className="truncate max-w-full">{label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Active Tool Body */}
        <div className="relative px-5 sm:px-6 pt-1 pb-6">
          {activeTab === 'calendar' && <LunarCalendarTool />}
          {activeTab === 'calc' && <QuickCalcTool />}
          {activeTab === 'todos' && <DailyTodosTool />}
          {activeTab === 'markets' && <MarketClockTool />}
          {activeTab === 'countdown' && <CountdownTool />}
          {activeTab === 'breath' && <BreathingTool />}
          {activeTab === 'qr' && <QrPasswordTool />}
        </div>
      </div>
    </div>
  )
}
