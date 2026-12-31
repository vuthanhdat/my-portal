import { useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react'
import {
  getCanChi,
  getVietnameseHoliday,
  solarToLunar,
  type LunarDate,
} from '../../../lib/vietnameseLunar'

interface CalendarCell {
  year: number
  month: number // 1..12
  day: number
  inCurrentMonth: boolean
  isToday: boolean
  lunar: LunarDate
  holiday: string | null
}

const WEEKDAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'] as const
const VI_WEEKDAY_FORMATTER = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' })

function isSameDate(a: { year: number; month: number; day: number }, b: { year: number; month: number; day: number }) {
  return a.year === b.year && a.month === b.month && a.day === b.day
}

export function LunarCalendarTool() {
  const today = useMemo(() => {
    const d = new Date()
    return { year: d.getFullYear(), month: d.getMonth() + 1, day: d.getDate() }
  }, [])

  const [viewYear, setViewYear] = useState(today.year)
  const [viewMonth, setViewMonth] = useState(today.month)
  const [selected, setSelected] = useState(today)

  const cells = useMemo<CalendarCell[]>(() => {
    const firstOfMonth = new Date(viewYear, viewMonth - 1, 1)
    // Convert Sunday=0..Saturday=6 into Monday=0..Sunday=6
    const startOffset = (firstOfMonth.getDay() + 6) % 7
    const daysInMonth = new Date(viewYear, viewMonth, 0).getDate()
    const totalCells = startOffset + daysInMonth > 35 ? 42 : 35

    const list: CalendarCell[] = []
    for (let i = 0; i < totalCells; i++) {
      const d = new Date(viewYear, viewMonth - 1, 1 - startOffset + i)
      const y = d.getFullYear()
      const m = d.getMonth() + 1
      const day = d.getDate()
      const lunar = solarToLunar(day, m, y)
      list.push({
        year: y,
        month: m,
        day,
        inCurrentMonth: m === viewMonth && y === viewYear,
        isToday: isSameDate({ year: y, month: m, day }, today),
        lunar,
        holiday: getVietnameseHoliday(day, m, lunar),
      })
    }
    return list
  }, [viewYear, viewMonth, today])

  const selectedDetail = useMemo(() => {
    const lunar = solarToLunar(selected.day, selected.month, selected.year)
    const canChi = getCanChi(lunar)
    const holiday = getVietnameseHoliday(selected.day, selected.month, lunar)
    const weekdayLabel = VI_WEEKDAY_FORMATTER.format(
      new Date(selected.year, selected.month - 1, selected.day),
    )
    return { lunar, canChi, holiday, weekdayLabel }
  }, [selected])

  const goPrevMonth = () => {
    if (viewMonth === 1) {
      setViewYear((y) => y - 1)
      setViewMonth(12)
    } else {
      setViewMonth((m) => m - 1)
    }
  }

  const goNextMonth = () => {
    if (viewMonth === 12) {
      setViewYear((y) => y + 1)
      setViewMonth(1)
    } else {
      setViewMonth((m) => m + 1)
    }
  }

  const jumpToday = () => {
    setViewYear(today.year)
    setViewMonth(today.month)
    setSelected(today)
  }

  return (
    <div className="space-y-3">
      {/* Month navigation */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={goPrevMonth}
            aria-label="Tháng trước"
            className="inline-flex items-center justify-center w-7 h-7 rounded-lg border border-stone-200/80 dark:border-white/12 bg-white/65 dark:bg-white/6 text-stone-600 dark:text-stone-300 hover:bg-white dark:hover:bg-white/12 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <span className="min-w-[126px] text-center text-[15px] font-semibold tracking-[-0.01em] text-[#191919] dark:text-stone-100">
            Tháng {viewMonth}, {viewYear}
          </span>
          <button
            type="button"
            onClick={goNextMonth}
            aria-label="Tháng sau"
            className="inline-flex items-center justify-center w-7 h-7 rounded-lg border border-stone-200/80 dark:border-white/12 bg-white/65 dark:bg-white/6 text-stone-600 dark:text-stone-300 hover:bg-white dark:hover:bg-white/12 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={jumpToday}
          className="rounded-lg border border-stone-200/80 dark:border-white/12 bg-white/65 dark:bg-white/6 px-2.5 py-1 text-[11px] font-medium text-[#575551] dark:text-stone-300 hover:bg-white dark:hover:bg-white/12 hover:text-[#191919] dark:hover:text-white transition-colors cursor-pointer"
        >
          Hôm nay
        </button>
      </div>

      {/* Calendar grid */}
      <div className="rounded-2xl border border-stone-200/70 dark:border-white/10 bg-white/85 dark:bg-white/[0.04] p-2.5 shadow-[0_2px_12px_-6px_rgba(0,0,0,0.06)]">
        <div className="grid grid-cols-7 gap-1 mb-1">
          {WEEKDAYS.map((w, idx) => (
            <div
              key={w}
              className={`text-center text-[10px] font-mono-code font-medium py-0.5 ${
                idx === 6
                  ? 'text-rose-500 dark:text-rose-400'
                  : 'text-stone-400 dark:text-stone-500'
              }`}
            >
              {w}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {cells.map((cell) => {
            const isSel = isSameDate(cell, selected)
            const isLunarSpecial = cell.lunar.day === 1 || cell.lunar.day === 15
            const lunarLabel =
              cell.lunar.day === 1
                ? `${cell.lunar.day}/${cell.lunar.month}${cell.lunar.isLeap ? 'N' : ''}`
                : `${cell.lunar.day}`

            return (
              <button
                key={`${cell.year}-${cell.month}-${cell.day}`}
                type="button"
                onClick={() => {
                  setSelected({ year: cell.year, month: cell.month, day: cell.day })
                  if (!cell.inCurrentMonth) {
                    setViewYear(cell.year)
                    setViewMonth(cell.month)
                  }
                }}
                className={`relative flex flex-col items-center justify-center rounded-xl py-1.5 transition-colors cursor-pointer ${
                  isSel
                    ? 'bg-[#191919] dark:bg-stone-100 text-white dark:text-[#191919] shadow-xs'
                    : cell.isToday
                      ? 'bg-emerald-500/14 text-emerald-900 dark:text-emerald-200 ring-1 ring-emerald-500/50'
                      : cell.inCurrentMonth
                        ? 'hover:bg-stone-900/[0.05] dark:hover:bg-white/10 text-[#191919] dark:text-stone-100'
                        : 'opacity-35 hover:opacity-65 text-stone-500 dark:text-stone-400'
                }`}
              >
                <span className="text-xs font-semibold leading-none tabular-nums">
                  {cell.day}
                </span>
                <span
                  className={`mt-1 text-[9.5px] font-mono-code leading-none tabular-nums ${
                    isSel
                      ? 'opacity-80'
                      : isLunarSpecial || cell.holiday
                        ? 'text-rose-600 dark:text-rose-400 font-semibold'
                        : 'text-stone-400 dark:text-stone-500'
                  }`}
                >
                  {lunarLabel}
                </span>
                {cell.holiday && (
                  <span
                    className={`absolute top-1 right-1 w-1 h-1 rounded-full ${
                      isSel ? 'bg-amber-400' : 'bg-rose-500'
                    }`}
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Selected Day Detail */}
      <div className="rounded-2xl border border-stone-200/70 dark:border-white/10 bg-white/85 dark:bg-white/[0.04] px-4 py-3 shadow-[0_2px_12px_-6px_rgba(0,0,0,0.06)]">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <div className="text-[11px] capitalize text-stone-500 dark:text-stone-400">
              {selectedDetail.weekdayLabel}
            </div>
            <div className="font-mono-code text-sm font-semibold text-[#191919] dark:text-stone-100">
              {String(selected.day).padStart(2, '0')}/{String(selected.month).padStart(2, '0')}/{selected.year}
            </div>
          </div>

          <div className="text-right">
            <div className="text-[10.5px] font-medium uppercase tracking-wider text-stone-400">
              Âm lịch (GMT+7)
            </div>
            <div className="text-sm font-semibold text-rose-700 dark:text-rose-300">
              {selectedDetail.lunar.day} tháng {selectedDetail.lunar.month}
              {selectedDetail.lunar.isLeap ? ' (Nhuận)' : ''} · {selectedDetail.canChi.year}
            </div>
          </div>
        </div>

        <div className="mt-2 pt-2 border-t border-stone-200/60 dark:border-white/8 flex flex-wrap items-center justify-between gap-2 text-[11px] text-stone-500 dark:text-stone-400">
          <span>
            Ngày <strong className="text-[#191919] dark:text-stone-200">{selectedDetail.canChi.day}</strong> · Tháng{' '}
            <strong className="text-[#191919] dark:text-stone-200">{selectedDetail.canChi.month}</strong>
          </span>
          {selectedDetail.holiday && (
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/12 border border-rose-400/35 px-2 py-0.5 text-[10.5px] font-medium text-rose-700 dark:text-rose-300">
              <Sparkles className="w-2.5 h-2.5" />
              {selectedDetail.holiday}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
