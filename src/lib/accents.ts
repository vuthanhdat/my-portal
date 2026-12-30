import type { PortalApp } from '../data/portal'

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
