import { useEffect, useState } from 'react'
import { CalendarDays, Plus, Trash2 } from 'lucide-react'

interface CountdownEvent {
  id: string
  title: string
  targetDate: string // YYYY-MM-DD
}

const STORAGE_KEY = 'portal-countdowns'

const DEFAULT_EVENTS: CountdownEvent[] = [
  { id: 'tet-2027', title: 'Tết Nguyên Đán Đinh Mùi', targetDate: '2027-02-06' },
]

function loadEvents(): CountdownEvent[] {
  if (typeof window === 'undefined') return DEFAULT_EVENTS
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_EVENTS
    const parsed = JSON.parse(raw) as CountdownEvent[]
    return Array.isArray(parsed) ? parsed : DEFAULT_EVENTS
  } catch {
    return DEFAULT_EVENTS
  }
}

function getDaysDiff(targetDate: string): number {
  const now = new Date()
  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  const [y, m, d] = targetDate.split('-').map(Number)
  if (!y || !m || !d) return 0
  const targetMidnight = new Date(y, m - 1, d).getTime()
  return Math.round((targetMidnight - todayMidnight) / (1000 * 60 * 60 * 24))
}

export function CountdownTool() {
  const [events, setEvents] = useState<CountdownEvent[]>(loadEvents)
  const [title, setTitle] = useState('')
  const [date, setDate] = useState('')

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(events))
    } catch {
      // Ignore
    }
  }, [events])

  const addEvent = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !date || events.length >= 8) return
    setEvents((prev) => [
      ...prev,
      { id: `cd-${Date.now().toString(36)}`, title: title.trim(), targetDate: date },
    ])
    setTitle('')
    setDate('')
  }

  const removeEvent = (id: string) => {
    setEvents((prev) => prev.filter((ev) => ev.id !== id))
  }

  return (
    <div className="space-y-3">
      <form onSubmit={addEvent} className="grid grid-cols-1 sm:grid-cols-[1fr_auto_auto] gap-1.5">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Tên sự kiện (VD: Du lịch Nhật)…"
          disabled={events.length >= 8}
          className="rounded-xl border border-stone-200/80 dark:border-white/12 bg-white/65 dark:bg-white/6 px-3 py-2 text-xs text-[#191919] dark:text-stone-100 placeholder:text-stone-400 outline-none focus:border-emerald-500/70 focus:ring-2 focus:ring-emerald-500/15 transition-all"
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          disabled={events.length >= 8}
          className="rounded-xl border border-stone-200/80 dark:border-white/12 bg-white/65 dark:bg-white/6 px-2.5 py-2 text-xs text-[#191919] dark:text-stone-100 outline-none focus:border-emerald-500/70 focus:ring-2 focus:ring-emerald-500/15 transition-all"
        />
        <button
          type="submit"
          disabled={!title.trim() || !date || events.length >= 8}
          className="inline-flex items-center justify-center rounded-xl bg-[#191919] dark:bg-stone-100 text-white dark:text-[#191919] px-3 py-2 text-xs font-medium shadow-xs hover:opacity-90 disabled:opacity-35 transition-all cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </form>

      {events.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-200 dark:border-white/12 py-7 text-center text-xs text-stone-400 dark:text-stone-500">
          Chưa có mốc đếm ngược nào. Thêm ngày đặc biệt ở trên nhé!
        </div>
      ) : (
        <div className="space-y-2 max-h-56 overflow-y-auto">
          {events.map((ev) => {
            const diff = getDaysDiff(ev.targetDate)
            return (
              <div
                key={ev.id}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-white/80 dark:border-white/10 bg-white/62 dark:bg-white/[0.04] backdrop-blur-md px-4 py-3 shadow-[0_2px_12px_-6px_rgba(0,0,0,0.08)]"
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[#191919] dark:text-stone-100 truncate">
                    {ev.title}
                  </div>
                  <div className="mt-0.5 flex items-center gap-1 text-[11px] font-mono-code text-stone-400 dark:text-stone-500">
                    <CalendarDays className="w-3 h-3" />
                    <span>{ev.targetDate.split('-').reverse().join('/')}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div className="text-right">
                    {diff > 0 ? (
                      <>
                        <div className="font-mono-code text-lg font-bold text-amber-600 dark:text-amber-400 leading-none">
                          {diff}
                        </div>
                        <div className="text-[10px] text-stone-400">ngày nữa</div>
                      </>
                    ) : diff === 0 ? (
                      <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                        Hôm nay!
                      </span>
                    ) : (
                      <span className="text-[11px] text-stone-400">
                        Đã qua {Math.abs(diff)} ngày
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => removeEvent(ev.id)}
                    aria-label="Xóa sự kiện"
                    className="p-1 text-stone-400 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
