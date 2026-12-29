import type { PortalApp } from '../data/portal'
import { AppIcon } from './AppIcon'

export interface ResolvedAccent {
  key: string
  text: string
  bg: string
  border: string
  pill: string
  spotlightLight: string
  spotlightDark: string
  bar: string
}

const ACCENT_PALETTES: Record<string, ResolvedAccent> = {
  emerald: {
    key: 'emerald',
    text: 'text-emerald-700 dark:text-emerald-400',
    bg: 'bg-emerald-50/90 dark:bg-emerald-950/50',
    border: 'border-emerald-200/80 dark:border-emerald-800/60',
    pill: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20',
    spotlightLight: 'rgba(16, 185, 129, 0.11)',
    spotlightDark: 'rgba(16, 185, 129, 0.16)',
    bar: 'bg-emerald-500',
  },
  indigo: {
    key: 'indigo',
    text: 'text-indigo-700 dark:text-indigo-400',
    bg: 'bg-indigo-50/90 dark:bg-indigo-950/50',
    border: 'border-indigo-200/80 dark:border-indigo-800/60',
    pill: 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/20',
    spotlightLight: 'rgba(99, 102, 241, 0.11)',
    spotlightDark: 'rgba(99, 102, 241, 0.17)',
    bar: 'bg-indigo-500',
  },
  sky: {
    key: 'sky',
    text: 'text-sky-700 dark:text-sky-400',
    bg: 'bg-sky-50/90 dark:bg-sky-950/50',
    border: 'border-sky-200/80 dark:border-sky-800/60',
    pill: 'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/20',
    spotlightLight: 'rgba(14, 165, 233, 0.11)',
    spotlightDark: 'rgba(14, 165, 233, 0.17)',
    bar: 'bg-sky-500',
  },
  amber: {
    key: 'amber',
    text: 'text-amber-700 dark:text-amber-400',
    bg: 'bg-amber-50/90 dark:bg-amber-950/50',
    border: 'border-amber-200/80 dark:border-amber-800/60',
    pill: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20',
    spotlightLight: 'rgba(245, 158, 11, 0.12)',
    spotlightDark: 'rgba(245, 158, 11, 0.16)',
    bar: 'bg-amber-500',
  },
  rose: {
    key: 'rose',
    text: 'text-rose-700 dark:text-rose-400',
    bg: 'bg-rose-50/90 dark:bg-rose-950/50',
    border: 'border-rose-200/80 dark:border-rose-800/60',
    pill: 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/20',
    spotlightLight: 'rgba(244, 63, 94, 0.11)',
    spotlightDark: 'rgba(244, 63, 94, 0.17)',
    bar: 'bg-rose-500',
  },
  violet: {
    key: 'violet',
    text: 'text-violet-700 dark:text-violet-400',
    bg: 'bg-violet-50/90 dark:bg-violet-950/50',
    border: 'border-violet-200/80 dark:border-violet-800/60',
    pill: 'bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-500/20',
    spotlightLight: 'rgba(139, 92, 246, 0.12)',
    spotlightDark: 'rgba(139, 92, 246, 0.18)',
    bar: 'bg-violet-500',
  },
  stone: {
    key: 'stone',
    text: 'text-stone-700 dark:text-stone-300',
    bg: 'bg-stone-100/90 dark:bg-stone-800/70',
    border: 'border-stone-200/90 dark:border-stone-700/80',
    pill: 'bg-stone-500/10 text-stone-700 dark:text-stone-300 border-stone-500/20',
    spotlightLight: 'rgba(120, 113, 108, 0.11)',
    spotlightDark: 'rgba(168, 162, 158, 0.13)',
    bar: 'bg-stone-500',
  },
}

export function resolveAccent(app: PortalApp): ResolvedAccent {
  const probe = `${app.accent?.text ?? ''} ${app.accent?.dot ?? ''}`
  for (const key of Object.keys(ACCENT_PALETTES)) {
    if (probe.includes(key)) {
      return ACCENT_PALETTES[key]
    }
  }
  return ACCENT_PALETTES.stone
}

export function AppVisual({ app }: { app: PortalApp }) {
  // 01. Stock Valuation (Flagship DCF & Intrinsic Value Curve)
  if (app.id === 'stock-valuation') {
    return (
      <div className="relative mt-4 rounded-xl border border-stone-200/75 dark:border-stone-800/90 bg-gradient-to-b from-emerald-50/45 via-stone-50/60 to-white/80 dark:from-emerald-950/25 dark:via-stone-900/60 dark:to-stone-900/30 p-3.5 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {['DCF', 'P/E · P/B', 'AI Analyst', 'Backtest'].map((tag) => (
              <span
                key={tag}
                className="font-mono-code text-[10px] px-2 py-0.5 rounded-md border border-emerald-500/20 bg-white/80 dark:bg-stone-900/80 text-emerald-700 dark:text-emerald-400"
              >
                {tag}
              </span>
            ))}
          </div>
          <span className="font-mono-code text-[10px] text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Margin of Safety
          </span>
        </div>

        <div className="relative h-20 w-full">
          <svg
            viewBox="0 0 360 80"
            className="w-full h-full overflow-visible"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="stockAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
              </linearGradient>
            </defs>
            <line
              x1="0"
              y1="24"
              x2="360"
              y2="24"
              stroke="currentColor"
              strokeDasharray="3 4"
              className="text-emerald-500/35"
              strokeWidth="1"
            />
            <line
              x1="0"
              y1="58"
              x2="360"
              y2="58"
              stroke="currentColor"
              className="text-stone-300/50 dark:text-stone-700/50"
              strokeWidth="1"
            />
            <path
              d="M0,64 C42,60 65,46 105,50 C145,54 175,34 218,37 C260,40 292,16 360,12 L360,78 L0,78 Z"
              fill="url(#stockAreaGrad)"
              className="transition-opacity duration-300 group-hover:opacity-100 opacity-85"
            />
            <path
              d="M0,64 C42,60 65,46 105,50 C145,54 175,34 218,37 C260,40 292,16 360,12"
              fill="none"
              stroke="#10b981"
              strokeWidth="2"
              strokeLinecap="round"
              className="transition-transform duration-500 origin-left group-hover:scale-y-[1.03]"
            />
            <circle cx="356" cy="12.5" r="3.5" className="fill-emerald-500" />
            <circle
              cx="356"
              cy="12.5"
              r="7"
              className="fill-emerald-500/25 transition-transform duration-300 group-hover:scale-125"
              style={{ transformOrigin: '356px 12.5px' }}
            />
          </svg>
        </div>
      </div>
    )
  }

  // 02. Book Summary (Fanned Mental Models & Reading Cards)
  if (app.id === 'book-summary' || app.icon === 'book') {
    return (
      <div className="relative mt-4 h-[118px] rounded-xl border border-stone-200/75 dark:border-stone-800/90 bg-gradient-to-b from-indigo-50/45 to-stone-50/70 dark:from-indigo-950/25 dark:to-stone-900/40 p-3.5 overflow-hidden flex items-end justify-center">
        <div className="absolute top-3 left-3.5 right-3.5 flex items-center justify-between text-[10px] font-mono-code text-stone-400 dark:text-stone-500">
          <span>INDEX · MENTAL MODELS</span>
          <span className="text-indigo-600 dark:text-indigo-400">#second-brain</span>
        </div>

        <div className="relative w-full max-w-[230px] h-16 flex items-end justify-center">
          <div className="absolute w-36 h-14 rounded-t-lg border border-indigo-200/70 dark:border-indigo-800/50 bg-white/90 dark:bg-stone-800/90 shadow-xs px-2.5 py-2 -translate-x-9 rotate-[-5deg] transition-transform duration-300 group-hover:-translate-x-12 group-hover:rotate-[-8deg]">
            <div className="w-8 h-1 rounded-full bg-indigo-300 dark:bg-indigo-600 mb-1.5" />
            <div className="w-20 h-1 rounded-full bg-stone-200 dark:bg-stone-700 mb-1" />
            <div className="w-14 h-1 rounded-full bg-stone-200 dark:bg-stone-700" />
          </div>

          <div className="absolute w-36 h-14 rounded-t-lg border border-indigo-200/70 dark:border-indigo-800/50 bg-white/90 dark:bg-stone-800/90 shadow-xs px-2.5 py-2 translate-x-9 rotate-[5deg] transition-transform duration-300 group-hover:translate-x-12 group-hover:rotate-[8deg]">
            <div className="w-10 h-1 rounded-full bg-indigo-300 dark:bg-indigo-600 mb-1.5" />
            <div className="w-24 h-1 rounded-full bg-stone-200 dark:bg-stone-700 mb-1" />
            <div className="w-16 h-1 rounded-full bg-stone-200 dark:bg-stone-700" />
          </div>

          <div className="relative z-10 w-40 h-[60px] rounded-t-lg border border-indigo-300/80 dark:border-indigo-700/70 bg-white dark:bg-stone-900 shadow-sm px-3 py-2 transition-transform duration-300 group-hover:-translate-y-1">
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-serif-editorial italic text-[11px] text-indigo-700 dark:text-indigo-300">
                Core Ideas
              </span>
              <span className="font-mono-code text-[9px] text-stone-400">§01</span>
            </div>
            <div className="w-full h-1 rounded-full bg-stone-200 dark:bg-stone-700 mb-1.5" />
            <div className="w-3/4 h-1 rounded-full bg-indigo-200 dark:bg-indigo-800" />
          </div>
        </div>
      </div>
    )
  }

  // 03. Statistic (Multi-source Macro Bar Matrix)
  if (app.id === 'statistic' || app.icon === 'chart') {
    const bars = [38, 56, 44, 72, 63, 88, 76, 95]
    return (
      <div className="relative mt-4 h-[118px] rounded-xl border border-stone-200/75 dark:border-stone-800/90 bg-gradient-to-b from-sky-50/45 to-stone-50/70 dark:from-sky-950/25 dark:to-stone-900/40 p-3.5 overflow-hidden flex flex-col justify-between">
        <div className="flex flex-wrap items-center gap-1">
          {['GSO', 'World Bank', 'IMF', 'Comtrade', 'WHO'].map((src) => (
            <span
              key={src}
              className="font-mono-code text-[9.5px] px-1.5 py-0.5 rounded border border-sky-500/20 bg-white/80 dark:bg-stone-900/80 text-sky-700 dark:text-sky-400"
            >
              {src}
            </span>
          ))}
        </div>

        <div className="flex items-end justify-between gap-1.5 h-12 pt-2 px-1">
          {bars.map((height, idx) => (
            <div
              key={idx}
              className="flex-1 rounded-t-sm bg-sky-500/25 dark:bg-sky-400/20 group-hover:bg-sky-500/45 dark:group-hover:bg-sky-400/40 transition-all duration-300 relative overflow-hidden"
              style={{
                height: `${height}%`,
                transitionDelay: `${idx * 25}ms`,
              }}
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-sky-500 dark:bg-sky-400" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  // 04. Info-Gate (Telegram -> Parser -> Web Reader Signal Pipeline)
  if (app.id === 'infogate' || app.icon === 'send') {
    return (
      <div className="relative mt-4 h-[118px] rounded-xl border border-stone-200/75 dark:border-stone-800/90 bg-gradient-to-b from-amber-50/45 to-stone-50/70 dark:from-amber-950/25 dark:to-stone-900/40 p-3.5 overflow-hidden flex flex-col justify-between">
        <div className="flex items-center justify-between text-[10px] font-mono-code text-stone-400 dark:text-stone-500">
          <span>PIPELINE · AUTO-EXTRACT</span>
          <div className="flex items-center gap-1.5">
            <span className="text-amber-700 dark:text-amber-400">#article</span>
            <span>·</span>
            <span className="text-amber-700 dark:text-amber-400">#youtube</span>
            <span>·</span>
            <span className="text-amber-700 dark:text-amber-400">#alerts</span>
          </div>
        </div>

        <div className="relative flex items-center justify-between gap-2 my-auto pt-1">
          <div className="relative z-10 rounded-lg border border-amber-300/70 dark:border-amber-700/60 bg-white dark:bg-stone-900 px-2.5 py-1.5 text-[11px] font-medium text-stone-700 dark:text-stone-200 shadow-2xs">
            Telegram Bot
          </div>

          <div className="relative flex-1 h-[2px] bg-stone-200 dark:bg-stone-800 overflow-hidden rounded-full">
            <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-amber-500 to-transparent animate-signal-flow" />
          </div>

          <div className="relative z-10 rounded-lg border border-stone-200 dark:border-stone-700 bg-white/90 dark:bg-stone-900/90 px-2.5 py-1.5 font-mono-code text-[10px] text-amber-700 dark:text-amber-400">
            Parser + Tags
          </div>

          <div className="relative flex-1 h-[2px] bg-stone-200 dark:bg-stone-800 overflow-hidden rounded-full">
            <div
              className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-amber-500 to-transparent animate-signal-flow"
              style={{ animationDelay: '0.6s' }}
            />
          </div>

          <div className="relative z-10 rounded-lg border border-amber-300/70 dark:border-amber-700/60 bg-white dark:bg-stone-900 px-2.5 py-1.5 text-[11px] font-medium text-stone-700 dark:text-stone-200 shadow-2xs">
            Web Reader
          </div>
        </div>
      </div>
    )
  }

  // 05. Compass Archetype (Personal OS: Weekly Sprint, Goals & Habit Rhythm)
  if (app.icon === 'compass') {
    const days = [
      { d: 'T2', done: true },
      { d: 'T3', done: true },
      { d: 'T4', done: true },
      { d: 'T5', done: true },
      { d: 'T6', done: true },
      { d: 'T7', done: false, active: true },
      { d: 'CN', done: false },
    ]
    return (
      <div className="relative mt-4 h-[118px] rounded-xl border border-stone-200/75 dark:border-stone-800/90 bg-gradient-to-b from-rose-50/50 to-stone-50/70 dark:from-rose-950/25 dark:to-stone-900/40 p-3.5 overflow-hidden flex flex-col justify-between">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {['Goals', 'Weekly Plan', 'Habits'].map((chip) => (
              <span
                key={chip}
                className="font-mono-code text-[9.5px] px-1.5 py-0.5 rounded border border-rose-500/20 bg-white/85 dark:bg-stone-900/80 text-rose-700 dark:text-rose-400"
              >
                {chip}
              </span>
            ))}
          </div>
          <span className="font-mono-code text-[10px] text-rose-700 dark:text-rose-400">
            STREAK · 86%
          </span>
        </div>

        {/* 7-day habit rhythm tracker */}
        <div className="space-y-2">
          <div className="grid grid-cols-7 gap-1.5">
            {days.map((item) => (
              <div
                key={item.d}
                className={`rounded-md border px-1 py-1.5 text-center transition-transform duration-200 group-hover:-translate-y-0.5 ${
                  item.done
                    ? 'border-rose-300/70 dark:border-rose-700/60 bg-rose-500/12 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300'
                    : item.active
                      ? 'border-rose-400 dark:border-rose-500 bg-white dark:bg-stone-900 text-rose-700 dark:text-rose-300 ring-1 ring-rose-400/40'
                      : 'border-stone-200/80 dark:border-stone-800 bg-white/60 dark:bg-stone-900/50 text-stone-400'
                }`}
              >
                <span className="block font-mono-code text-[9px] leading-none">{item.d}</span>
                <span
                  className={`mt-1 mx-auto block w-1.5 h-1.5 rounded-full ${
                    item.done
                      ? 'bg-rose-500'
                      : item.active
                        ? 'bg-rose-400 animate-pulse'
                        : 'bg-stone-300 dark:bg-stone-700'
                  }`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  // 06. Trending Archetype (Multi-Asset Market Price Crawl: Gold, Silver, Equities, Rates)
  if (app.icon === 'trending') {
    const tickers = [
      { sym: 'XAU · GOLD', trend: '+1.42%', points: '0,16 14,13 28,15 42,8 56,4' },
      { sym: 'XAG · SILVER', trend: '+0.85%', points: '0,15 14,16 28,11 42,9 56,5' },
      { sym: 'EQUITIES', trend: 'LIVE', points: '0,14 14,10 28,12 42,6 56,3' },
      { sym: 'RATES · FX', trend: 'SYNC', points: '0,12 14,12 28,9 42,10 56,7' },
    ]
    return (
      <div className="relative mt-4 h-[118px] rounded-xl border border-stone-200/75 dark:border-stone-800/90 bg-gradient-to-b from-emerald-50/45 to-stone-50/70 dark:from-emerald-950/25 dark:to-stone-900/40 p-3 overflow-hidden flex flex-col justify-between">
        <div className="flex items-center justify-between text-[10px] font-mono-code text-stone-400 dark:text-stone-500">
          <span>MULTI-ASSET CRAWLER</span>
          <span className="text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            REAL-TIME FEED
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 pt-1">
          {tickers.map((t) => (
            <div
              key={t.sym}
              className="rounded-lg border border-emerald-500/15 dark:border-emerald-800/40 bg-white/85 dark:bg-stone-900/80 px-2 py-1.5 transition-transform duration-200 group-hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="font-mono-code text-[8.5px] text-stone-500 dark:text-stone-400 truncate">
                  {t.sym}
                </span>
                <span className="font-mono-code text-[8.5px] font-medium text-emerald-700 dark:text-emerald-400">
                  {t.trend}
                </span>
              </div>
              <svg viewBox="0 0 56 18" className="w-full h-3.5 overflow-visible" aria-hidden="true">
                <polyline
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={t.points}
                />
              </svg>
            </div>
          ))}
        </div>
      </div>
    )
  }

  // 07. Activity Archetype (Infrastructure Uptime Strip & Pulse Monitor)
  if (app.icon === 'activity') {
    const slots = Array.from({ length: 22 }, (_, i) => (i === 14 ? 'warn' : 'up'))
    return (
      <div className="relative mt-4 h-[118px] rounded-xl border border-stone-200/75 dark:border-stone-800/90 bg-gradient-to-b from-violet-50/50 to-stone-50/70 dark:from-violet-950/25 dark:to-stone-900/40 p-3.5 overflow-hidden flex flex-col justify-between">
        <div className="flex items-center justify-between text-[10px] font-mono-code">
          <span className="text-stone-400 dark:text-stone-500">NODES · HEALTH &amp; LATENCY</span>
          <span className="px-1.5 py-0.5 rounded bg-violet-500/12 text-violet-700 dark:text-violet-300">
            99.98% UPTIME
          </span>
        </div>

        {/* Heartbeat SVG trace */}
        <svg viewBox="0 0 260 28" className="w-full h-6 overflow-visible" aria-hidden="true">
          <path
            d="M0,16 L55,16 L66,6 L75,24 L86,3 L96,20 L105,16 L175,16 L185,8 L194,22 L204,16 L260,16"
            fill="none"
            stroke="#8b5cf6"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="opacity-85 group-hover:opacity-100 transition-opacity"
          />
        </svg>

        {/* 22-bar uptime history */}
        <div className="flex items-center gap-[3px] h-3.5">
          {slots.map((state, idx) => (
            <span
              key={idx}
              style={{ transitionDelay: `${idx * 12}ms` }}
              className={`flex-1 h-full rounded-[2px] transition-transform duration-200 group-hover:scale-y-110 ${
                state === 'warn'
                  ? 'bg-amber-400/80 dark:bg-amber-500/70'
                  : 'bg-violet-500/65 dark:bg-violet-400/65 group-hover:bg-violet-500'
              }`}
            />
          ))}
        </div>
      </div>
    )
  }

  // 08. Workflow Archetype (Automation Node Graph & Mesh Orchestration)
  if (app.icon === 'workflow') {
    return (
      <div className="relative mt-4 h-[118px] rounded-xl border border-stone-200/75 dark:border-stone-800/90 bg-gradient-to-b from-amber-50/45 to-stone-50/70 dark:from-amber-950/25 dark:to-stone-900/40 p-3.5 overflow-hidden flex flex-col justify-between">
        <div className="flex items-center justify-between text-[10px] font-mono-code text-stone-400 dark:text-stone-500">
          <span>WORKFLOW DAG · MESH BUS</span>
          <span className="text-amber-700 dark:text-amber-400">ACTIVE TRIGGERS</span>
        </div>

        {/* SVG DAG Workflow Nodes */}
        <div className="relative flex items-center justify-between gap-2 my-auto">
          <div className="relative z-10 rounded-lg border border-amber-300/80 dark:border-amber-700/60 bg-white dark:bg-stone-900 px-2.5 py-1.5 font-mono-code text-[10px] font-medium text-stone-700 dark:text-stone-200 shadow-2xs">
            Cron / Hook
          </div>

          <div className="relative flex-1 h-[2px] bg-stone-200 dark:bg-stone-800 overflow-hidden rounded-full">
            <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-amber-500 to-transparent animate-signal-flow" />
          </div>

          <div className="relative z-10 rounded-lg border border-amber-400/80 dark:border-amber-600/70 bg-amber-50/90 dark:bg-amber-950/60 px-2.5 py-1.5 font-mono-code text-[10px] font-semibold text-amber-800 dark:text-amber-300 shadow-2xs transition-transform duration-300 group-hover:scale-105">
            Orchestrator
          </div>

          <div className="relative flex-1 h-[2px] bg-stone-200 dark:bg-stone-800 overflow-hidden rounded-full">
            <div
              className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-amber-500 to-transparent animate-signal-flow"
              style={{ animationDelay: '0.55s' }}
            />
          </div>

          <div className="relative z-10 flex flex-col gap-1">
            <span className="rounded-md border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 px-2 py-0.5 font-mono-code text-[9px] text-stone-600 dark:text-stone-300">
              AI Agents
            </span>
            <span className="rounded-md border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 px-2 py-0.5 font-mono-code text-[9px] text-stone-600 dark:text-stone-300">
              Services
            </span>
          </div>
        </div>
      </div>
    )
  }

  // Fallback schematic visual for any future custom tools
  const accent = resolveAccent(app)
  return (
    <div className="relative mt-4 h-[98px] rounded-xl border border-stone-200/75 dark:border-stone-800/90 bg-stone-50/70 dark:bg-stone-900/50 p-3.5 overflow-hidden flex items-center justify-between">
      <div className="space-y-1.5 relative z-10">
        <span className="font-mono-code text-[10px] uppercase tracking-wider text-stone-400 dark:text-stone-500 block">
          {app.isPrivate ? 'PRIVATE VAULT · AUTHENTICATED' : 'WORKSPACE MODULE'}
        </span>
        <span className="font-mono-code text-xs text-stone-600 dark:text-stone-300 block truncate max-w-[220px]">
          {app.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
        </span>
      </div>
      <div
        className={`relative z-10 p-2.5 rounded-xl border ${accent.bg} ${accent.border} ${accent.text} transition-transform duration-300 group-hover:scale-105`}
      >
        <AppIcon icon={app.icon} className="w-4 h-4" />
      </div>
    </div>
  )
}
