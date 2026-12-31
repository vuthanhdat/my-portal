import { useEffect, useState } from 'react'

interface MarketInfo {
  id: string
  city: string
  exchange: string
  flag: string
  timeZone: string
  getStatus: (weekday: number, mins: number) => {
    label: string
    tone: 'open' | 'break' | 'extended' | 'closed'
  }
}

const MARKETS: MarketInfo[] = [
  {
    id: 'vn',
    city: 'Việt Nam',
    exchange: 'HOSE · HNX',
    flag: '🇻🇳',
    timeZone: 'Asia/Ho_Chi_Minh',
    getStatus: (weekday, mins) => {
      if (weekday === 0 || weekday === 6) return { label: 'Cuối tuần', tone: 'closed' }
      if ((mins >= 9 * 60 && mins < 11 * 60 + 30) || (mins >= 13 * 60 && mins < 14 * 60 + 45)) {
        return { label: 'Đang giao dịch', tone: 'open' }
      }
      if (mins >= 11 * 60 + 30 && mins < 13 * 60) {
        return { label: 'Nghỉ trưa', tone: 'break' }
      }
      return { label: 'Đóng cửa', tone: 'closed' }
    },
  },
  {
    id: 'jp',
    city: 'Tokyo (JST)',
    exchange: 'TSE · Nikkei',
    flag: '🇯🇵',
    timeZone: 'Asia/Tokyo',
    getStatus: (weekday, mins) => {
      if (weekday === 0 || weekday === 6) return { label: 'Cuối tuần', tone: 'closed' }
      if ((mins >= 9 * 60 && mins < 11 * 60 + 30) || (mins >= 12 * 60 + 30 && mins < 15 * 60 + 30)) {
        return { label: 'Đang giao dịch', tone: 'open' }
      }
      if (mins >= 11 * 60 + 30 && mins < 12 * 60 + 30) {
        return { label: 'Nghỉ trưa', tone: 'break' }
      }
      return { label: 'Đóng cửa', tone: 'closed' }
    },
  },
  {
    id: 'us',
    city: 'New York (ET)',
    exchange: 'NYSE · NASDAQ',
    flag: '🇺🇸',
    timeZone: 'America/New_York',
    getStatus: (weekday, mins) => {
      if (weekday === 0 || weekday === 6) return { label: 'Cuối tuần', tone: 'closed' }
      if (mins >= 9 * 60 + 30 && mins < 16 * 60) {
        return { label: 'Đang giao dịch', tone: 'open' }
      }
      if (mins >= 4 * 60 && mins < 9 * 60 + 30) {
        return { label: 'Pre-market', tone: 'extended' }
      }
      if (mins >= 16 * 60 && mins < 20 * 60) {
        return { label: 'After-hours', tone: 'extended' }
      }
      return { label: 'Đóng cửa', tone: 'closed' }
    },
  },
]

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
}

const ZONE_FORMATTERS = new Map<
  string,
  { time: Intl.DateTimeFormat; date: Intl.DateTimeFormat }
>()

function getZoneFormatters(timeZone: string) {
  let cached = ZONE_FORMATTERS.get(timeZone)
  if (!cached) {
    cached = {
      time: new Intl.DateTimeFormat('en-US', {
        timeZone,
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }),
      date: new Intl.DateTimeFormat('vi-VN', {
        timeZone,
        weekday: 'short',
        day: '2-digit',
        month: '2-digit',
      }),
    }
    ZONE_FORMATTERS.set(timeZone, cached)
  }
  return cached
}

function getZoneClock(now: Date, timeZone: string) {
  const { time, date } = getZoneFormatters(timeZone)
  const parts = time.formatToParts(now)

  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? ''
  const weekday = WEEKDAY_MAP[get('weekday')] ?? 0
  const hour = Number(get('hour')) % 24
  const minute = Number(get('minute'))
  const second = get('second')
  const timeText = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}:${second}`
  const dateText = date.format(now)

  return { weekday, mins: hour * 60 + minute, timeText, dateText }
}

const TONE_BADGE: Record<'open' | 'break' | 'extended' | 'closed', string> = {
  open: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-400/40',
  break: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-400/40',
  extended: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-400/40',
  closed: 'bg-stone-500/10 text-stone-500 dark:text-stone-400 border-stone-300/50 dark:border-white/10',
}

export function MarketClockTool() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="space-y-2.5">
      {MARKETS.map((m) => {
        const z = getZoneClock(now, m.timeZone)
        const status = m.getStatus(z.weekday, z.mins)
        return (
          <div
            key={m.id}
            className="flex items-center justify-between gap-3 rounded-2xl border border-stone-200/70 dark:border-white/10 bg-white/85 dark:bg-white/[0.04] px-4 py-3 shadow-[0_2px_12px_-6px_rgba(0,0,0,0.06)]"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-base leading-none">{m.flag}</span>
                <span className="text-xs font-semibold text-[#191919] dark:text-stone-100">
                  {m.city}
                </span>
                <span className="text-[10.5px] font-mono-code text-stone-400 dark:text-stone-500">
                  {m.exchange}
                </span>
              </div>
              <div className="mt-1.5 flex items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium ${
                    TONE_BADGE[status.tone]
                  }`}
                >
                  {status.tone === 'open' && (
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  )}
                  {status.label}
                </span>
                <span className="text-[11px] text-stone-400 dark:text-stone-500 capitalize">
                  {z.dateText}
                </span>
              </div>
            </div>

            <div className="font-mono-code tabular-nums text-lg font-semibold text-[#191919] dark:text-stone-100 shrink-0">
              {z.timeText}
            </div>
          </div>
        )
      })}
    </div>
  )
}
