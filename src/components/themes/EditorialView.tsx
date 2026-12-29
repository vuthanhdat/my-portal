import { useEffect, useMemo, useState, type CSSProperties, type MouseEvent } from 'react'
import {
  ArrowUpRight,
  Check,
  Copy,
  LayoutGrid,
  List,
  Lock,
  Moon,
  Search,
  Sparkles,
  Sun,
  Unlock,
} from 'lucide-react'
import { PORTAL_APPS, PROFILE, type AppStatus, type PortalApp } from '../../data/portal'
import { AppIcon } from '../AppIcon'
import { AppVisual, resolveAccent } from '../AppVisual'

export type ViewMode = 'bento' | 'index'

interface EditorialViewProps {
  onOpenPalette: () => void
  greeting: string
  dateLabel: string
  timeLabel: string
  privateApps: PortalApp[]
  isPrivateUnlocked: boolean
  onOpenUnlockModal: () => void
  onLockPrivate: () => void
  isDark: boolean
  onToggleTheme: () => void
  isMac: boolean
  viewMode: ViewMode
  onChangeViewMode: (mode: ViewMode) => void
  onCopyUrl: (app: PortalApp) => void
  activeShortcut: string | null
}

const STATUS_META: Record<AppStatus, { label: string; dot: string }> = {
  live: { label: 'Đang hoạt động', dot: 'bg-emerald-500' },
  beta: { label: 'Thử nghiệm', dot: 'bg-amber-500' },
  building: { label: 'Đang phát triển', dot: 'bg-stone-400' },
}

function getBentoSpan(index: number, total: number, invertPattern = false): string {
  if (total === 1) return 'md:col-span-12'
  if (total === 2) return 'md:col-span-6'
  if (total === 3) return index === 0 ? 'md:col-span-12' : 'md:col-span-6'
  const standard = [
    'md:col-span-7',
    'md:col-span-5',
    'md:col-span-5',
    'md:col-span-7',
  ]
  const inverted = [
    'md:col-span-5',
    'md:col-span-7',
    'md:col-span-7',
    'md:col-span-5',
  ]
  return (invertPattern ? inverted : standard)[index % 4]
}

function BentoAppCard({
  app,
  displayNumber,
  animOrder,
  colSpanClass,
  isDark,
  onCopyUrl,
  isPressed,
}: {
  app: PortalApp
  displayNumber: number
  animOrder: number
  colSpanClass: string
  isDark: boolean
  onCopyUrl: (app: PortalApp) => void
  isPressed: boolean
}) {
  const [copied, setCopied] = useState(false)
  const numberLabel = displayNumber < 10 ? `0${displayNumber}` : String(displayNumber)
  const statusMeta = STATUS_META[app.status] ?? STATUS_META.live
  const displayHost = app.url.replace(/^https?:\/\//, '').replace(/\/$/, '')
  const accent = resolveAccent(app)

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`)
  }

  const handleCopy = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    e.stopPropagation()
    onCopyUrl(app)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  const cardStyle = {
    '--spotlight-color': isDark ? accent.spotlightDark : accent.spotlightLight,
    animationDelay: `${Math.min(animOrder * 60, 320)}ms`,
  } as CSSProperties

  return (
    <article
      onMouseMove={handleMouseMove}
      style={cardStyle}
      className={`${colSpanClass} spotlight-card animate-fade-up group relative flex flex-col justify-between rounded-2xl border ${
        isPressed
          ? 'ring-2 ring-emerald-500 border-emerald-400 dark:border-emerald-500 scale-[0.99]'
          : 'border-stone-200/90 dark:border-stone-800/95'
      } bg-white/95 dark:bg-[#1a1a18]/95 p-5 sm:p-6 shadow-[0_1px_2px_rgba(25,25,25,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-stone-300 dark:hover:border-stone-700 hover:shadow-[0_18px_40px_-18px_rgba(25,25,25,0.14)] dark:hover:shadow-[0_20px_44px_-18px_rgba(0,0,0,0.65)] focus-within:ring-2 focus-within:ring-stone-400/50 dark:focus-within:ring-stone-500/60`}
    >
      <div className="relative z-[2] flex flex-col flex-1 justify-between">
        <div>
          {/* Top metadata row */}
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <span className="font-serif-editorial italic text-base leading-none text-stone-400 dark:text-stone-500">
                {numberLabel}
              </span>
              <span className="text-stone-300 dark:text-stone-700">/</span>
              <span
                className={`text-[11px] font-semibold uppercase tracking-[0.08em] ${accent.text}`}
              >
                {app.pillar}
              </span>
              {app.featured && (
                <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-700 dark:text-emerald-300">
                  <Sparkles className="w-2.5 h-2.5" />
                  Flagship
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {app.version && (
                <span className="font-mono-code text-[10px] px-1.5 py-0.5 rounded bg-stone-100 dark:bg-stone-800/90 text-stone-500 dark:text-stone-400">
                  {app.version}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 text-[11px] text-[#6b6965] dark:text-stone-400">
                <span className={`w-1.5 h-1.5 rounded-full ${statusMeta.dot}`} />
                {statusMeta.label}
              </span>
            </div>
          </div>

          {/* App Title & Icon */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3.5">
              <div
                className={`p-2.5 rounded-xl border shadow-2xs transition-transform duration-300 group-hover:scale-105 ${accent.bg} ${accent.border} ${accent.text}`}
              >
                <AppIcon icon={app.icon} className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-[#191919] dark:text-stone-100">
                  <a
                    href={app.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="outline-none after:absolute after:inset-0 after:rounded-2xl"
                  >
                    {app.name}
                  </a>
                </h3>
                {app.englishName && (
                  <p className="text-xs text-[#6b6965] dark:text-stone-400 mt-0.5">
                    {app.englishName}
                  </p>
                )}
              </div>
            </div>

            <div className="p-1.5 rounded-lg border border-transparent group-hover:border-stone-200 dark:group-hover:border-stone-700/80 group-hover:bg-stone-50 dark:group-hover:bg-stone-800/70 transition-all duration-200">
              <ArrowUpRight className="w-4 h-4 text-stone-400 dark:text-stone-500 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#191919] dark:group-hover:text-stone-100" />
            </div>
          </div>

          {/* Description */}
          {app.description && (
            <p className="mt-3.5 text-[13.5px] leading-[1.65] text-[#55534e] dark:text-stone-300/90">
              {app.description}
            </p>
          )}
        </div>

        {/* Interactive Domain Micro-Visualization */}
        <AppVisual app={app} />
      </div>

      {/* Footer row */}
      <div className="relative z-[2] mt-4 pt-3.5 border-t border-stone-100 dark:border-stone-800/80 flex flex-wrap items-center justify-between gap-2">
        {app.deepLinks.length > 0 ? (
          <div className="relative z-10 flex flex-wrap gap-1.5">
            {app.deepLinks.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800/70 px-2.5 py-1 text-[11px] text-[#55534e] dark:text-stone-300 hover:border-stone-300 dark:hover:border-stone-600 hover:bg-stone-100 dark:hover:bg-stone-800 hover:text-[#191919] dark:hover:text-stone-100 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        ) : (
          <span className="font-mono-code text-[11px] text-[#6b6965] dark:text-stone-400 group-hover:text-[#191919] dark:group-hover:text-stone-200 transition-colors truncate">
            {displayHost}
          </span>
        )}

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleCopy}
            title="Sao chép đường dẫn"
            aria-label={`Sao chép đường dẫn ${app.name}`}
            className="relative z-10 inline-flex items-center justify-center p-1.5 rounded-md text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all cursor-pointer"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>

          {app.shortcut && (
            <kbd
              title={`Nhấn phím ${app.shortcut} để mở nhanh`}
              className="hidden sm:inline-flex items-center justify-center min-w-[22px] font-mono-code text-[10px] px-1.5 py-0.5 rounded-md border border-stone-200 dark:border-stone-700 text-stone-500 dark:text-stone-400 bg-stone-50/90 dark:bg-stone-800/80 shadow-[0_1px_0_rgba(0,0,0,0.06)]"
            >
              {app.shortcut}
            </kbd>
          )}
        </div>
      </div>
    </article>
  )
}

function IndexAppRow({
  app,
  displayNumber,
  animOrder,
  onCopyUrl,
  isPressed,
}: {
  app: PortalApp
  displayNumber: number
  animOrder: number
  onCopyUrl: (app: PortalApp) => void
  isPressed: boolean
}) {
  const [copied, setCopied] = useState(false)
  const numberLabel = displayNumber < 10 ? `0${displayNumber}` : String(displayNumber)
  const statusMeta = STATUS_META[app.status] ?? STATUS_META.live
  const displayHost = app.url.replace(/^https?:\/\//, '').replace(/\/$/, '')
  const accent = resolveAccent(app)

  const handleCopy = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    e.stopPropagation()
    onCopyUrl(app)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <article
      style={{ animationDelay: `${Math.min(animOrder * 40, 240)}ms` }}
      className={`animate-fade-up group relative flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 px-4 sm:px-5 py-4 rounded-xl border ${
        isPressed
          ? 'border-emerald-400 dark:border-emerald-500 bg-emerald-50/30 dark:bg-emerald-950/20'
          : 'border-stone-200/85 dark:border-stone-800/90 bg-white/90 dark:bg-[#1a1a18]/90'
      } hover:border-stone-300 dark:hover:border-stone-700 hover:bg-white dark:hover:bg-[#20201e] transition-all duration-200`}
    >
      <span
        className={`absolute left-0 top-3 bottom-3 w-[3px] rounded-r-full opacity-0 group-hover:opacity-100 transition-opacity ${accent.bar}`}
      />

      <div className="flex items-start sm:items-center gap-3.5 min-w-0">
        <span className="font-serif-editorial italic text-base text-stone-400 dark:text-stone-500 w-6 shrink-0 pt-0.5 sm:pt-0">
          {numberLabel}
        </span>

        <div
          className={`p-2 rounded-lg border shrink-0 ${accent.bg} ${accent.border} ${accent.text}`}
        >
          <AppIcon icon={app.icon} className="w-4 h-4" />
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-[15px] font-semibold text-[#191919] dark:text-stone-100">
              <a
                href={app.url}
                target="_blank"
                rel="noopener noreferrer"
                className="outline-none after:absolute after:inset-0 after:rounded-xl"
              >
                {app.name}
              </a>
            </h3>
            <span
              className={`text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded border ${accent.pill}`}
            >
              {app.pillar}
            </span>
            {app.version && (
              <span className="font-mono-code text-[10px] text-stone-400 dark:text-stone-500">
                {app.version}
              </span>
            )}
          </div>
          <p className="text-xs text-[#6b6965] dark:text-stone-400 truncate mt-0.5">
            {app.tagline}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between sm:justify-end gap-3 pl-9 sm:pl-0 shrink-0">
        <span className="font-mono-code text-[11px] text-stone-400 dark:text-stone-500 group-hover:text-stone-700 dark:group-hover:text-stone-300 transition-colors">
          {displayHost}
        </span>

        <span
          title={statusMeta.label}
          className={`w-1.5 h-1.5 rounded-full shrink-0 ${statusMeta.dot}`}
        />

        <button
          type="button"
          onClick={handleCopy}
          title="Sao chép đường dẫn"
          aria-label={`Sao chép đường dẫn ${app.name}`}
          className="relative z-10 p-1.5 rounded-md text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors cursor-pointer"
        >
          {copied ? (
            <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          ) : (
            <Copy className="w-3.5 h-3.5" />
          )}
        </button>

        {app.shortcut && (
          <kbd className="hidden sm:inline-flex items-center justify-center min-w-[22px] font-mono-code text-[10px] px-1.5 py-0.5 rounded border border-stone-200 dark:border-stone-700 text-stone-500 dark:text-stone-400 bg-stone-50 dark:bg-stone-800">
            {app.shortcut}
          </kbd>
        )}

        <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-[#191919] dark:group-hover:text-stone-100 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
    </article>
  )
}

export function EditorialView({
  onOpenPalette,
  greeting,
  dateLabel,
  timeLabel,
  privateApps,
  isPrivateUnlocked,
  onOpenUnlockModal,
  onLockPrivate,
  isDark,
  onToggleTheme,
  isMac,
  viewMode,
  onChangeViewMode,
  onCopyUrl,
  activeShortcut,
}: EditorialViewProps) {
  const [selectedPillar, setSelectedPillar] = useState<string>('ALL')
  const [hoveredKeyApp, setHoveredKeyApp] = useState<PortalApp | null>(null)

  const publicPillars = useMemo(
    () => Array.from(new Set(PORTAL_APPS.map((a) => a.pillar))),
    [],
  )

  const allPillars = useMemo(() => {
    const source = isPrivateUnlocked ? [...PORTAL_APPS, ...privateApps] : PORTAL_APPS
    return Array.from(new Set(source.map((a) => a.pillar)))
  }, [isPrivateUnlocked, privateApps])

  // Reset filter if user locks private space while filtering on a private-only pillar
  useEffect(() => {
    if (
      selectedPillar !== 'ALL' &&
      selectedPillar !== '__PRIVATE__' &&
      !allPillars.includes(selectedPillar)
    ) {
      setSelectedPillar('ALL')
    }
    if (!isPrivateUnlocked && selectedPillar === '__PRIVATE__') {
      setSelectedPillar('ALL')
    }
  }, [isPrivateUnlocked, allPillars, selectedPillar])

  const filteredPublicApps = useMemo(() => {
    if (selectedPillar === '__PRIVATE__') return []
    if (selectedPillar === 'ALL') return PORTAL_APPS
    return PORTAL_APPS.filter((a) => a.pillar === selectedPillar)
  }, [selectedPillar])

  const filteredPrivateApps = useMemo(() => {
    if (!isPrivateUnlocked) return []
    if (selectedPillar === 'ALL' || selectedPillar === '__PRIVATE__') return privateApps
    return privateApps.filter((a) => a.pillar === selectedPillar)
  }, [isPrivateUnlocked, privateApps, selectedPillar])

  const publicQuickApps = useMemo(
    () => PORTAL_APPS.filter((a) => Boolean(a.shortcut)),
    [],
  )

  const privateQuickApps = useMemo(
    () => (isPrivateUnlocked ? privateApps.filter((a) => Boolean(a.shortcut)) : []),
    [isPrivateUnlocked, privateApps],
  )

  const totalShortcutCount = Math.min(
    9,
    PORTAL_APPS.length + (isPrivateUnlocked ? privateApps.length : 0),
  )
  const shortcutCompact = isMac ? '⌘K' : 'Ctrl K'
  const shortcutFooter = isMac ? '⌘ + K' : 'Ctrl + K'

  return (
    <div className="min-h-screen editorial-paper text-[#2c2b28] dark:text-[#dfdeda] selection:bg-emerald-500/20 selection:text-[#191919] dark:selection:text-white transition-colors duration-200">
      <div className="pointer-events-none fixed inset-0 paper-grain z-0" aria-hidden="true" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-8 pt-4 sm:pt-6 pb-12">
        {/* Sticky Floating Glass Instrument Bar */}
        <header className="sticky top-3 sm:top-4 z-30 rounded-2xl border border-stone-200/85 dark:border-stone-800/90 bg-white/80 dark:bg-[#181816]/80 backdrop-blur-md px-3.5 sm:px-4 py-2.5 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_28px_-12px_rgba(0,0,0,0.55)] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <a
              href="#"
              className="inline-flex items-center gap-2.5 group focus:outline-none"
            >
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
              className="inline-flex items-center gap-2 rounded-xl border border-stone-200/90 dark:border-stone-700/80 bg-stone-50/90 dark:bg-stone-900/80 px-3 py-1.5 text-xs text-[#6b6965] dark:text-stone-300 hover:border-stone-300 dark:hover:border-stone-600 hover:bg-white dark:hover:bg-stone-800 hover:text-[#191919] dark:hover:text-stone-100 transition-all cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Tìm nhanh</span>
              <kbd className="hidden sm:inline font-mono-code text-[10px] px-1.5 py-0.2 rounded border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-500 dark:text-stone-400">
                {shortcutCompact}
              </kbd>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              title={isDark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
              aria-label={isDark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
              className="inline-flex items-center justify-center rounded-xl border border-stone-200/90 dark:border-stone-700/80 bg-stone-50/90 dark:bg-stone-900/80 p-1.5 text-[#6b6965] dark:text-stone-300 hover:border-stone-300 dark:hover:border-stone-600 hover:bg-white dark:hover:bg-stone-800 hover:text-[#191919] dark:hover:text-stone-100 transition-all cursor-pointer"
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
          </div>
        </header>

        {/* Architectural 2-Column Editorial Hero */}
        <section className="pt-9 sm:pt-12 pb-9 sm:pb-11 border-b border-stone-200/85 dark:border-stone-800/90">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
            {/* Left Intro */}
            <div className="lg:col-span-7 space-y-4 animate-fade-up">
              <div className="inline-flex items-center gap-2 rounded-full border border-stone-200/90 dark:border-stone-800 bg-white/75 dark:bg-stone-900/70 px-3 py-1 text-[11px] font-medium tracking-[0.08em] uppercase text-[#6b6965] dark:text-stone-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>{greeting}</span>
                <span className="text-stone-300 dark:text-stone-700">·</span>
                <span className="font-mono-code normal-case tracking-normal">
                  {PROFILE.location}
                </span>
              </div>

              <div>
                <h1 className="font-serif-editorial text-4xl sm:text-[50px] font-medium tracking-[-0.025em] text-[#191919] dark:text-stone-50 leading-[1.08]">
                  {PROFILE.name}
                </h1>
                <p className="font-serif-editorial italic text-lg sm:text-xl text-stone-600 dark:text-stone-400 mt-1.5">
                  {PROFILE.role}
                </p>
              </div>

              <p className="text-[15px] leading-[1.72] text-[#45433e] dark:text-stone-300/95 max-w-2xl">
                {PROFILE.bio}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                {PROFILE.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target={s.url.startsWith('mailto:') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    className="group/soc inline-flex items-center gap-1.5 rounded-full border border-stone-200/90 dark:border-stone-800 bg-white/85 dark:bg-[#1c1c1a] px-3.5 py-1.5 text-xs font-medium text-[#2c2b28] dark:text-stone-200 hover:border-stone-300 dark:hover:border-stone-700 hover:-translate-y-0.5 shadow-2xs transition-all"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-stone-400 transition-transform duration-200 group-hover/soc:translate-x-0.5 group-hover/soc:-translate-y-0.5 group-hover/soc:text-[#191919] dark:group-hover/soc:text-white" />
                  </a>
                ))}
              </div>
            </div>

            {/* Right Desk Telemetry Plaque */}
            <aside
              style={{ animationDelay: '90ms' }}
              className="lg:col-span-5 animate-fade-up rounded-2xl border border-stone-200/85 dark:border-stone-800/95 bg-white/80 dark:bg-[#1a1a18]/85 backdrop-blur-xs p-4 sm:p-5 shadow-[0_2px_12px_-6px_rgba(0,0,0,0.06)]"
            >
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-stone-200/70 dark:border-stone-800">
                <span className="font-mono-code text-[10.5px] uppercase tracking-[0.12em] text-stone-500 dark:text-stone-400">
                  Desk Telemetry · Ecosystem
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] text-emerald-700 dark:text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Operational
                </span>
              </div>

              <dl className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-stone-500 dark:text-stone-400">Ứng dụng</dt>
                  <dd className="font-mono-code text-[#191919] dark:text-stone-200">
                    0{PORTAL_APPS.length} công khai
                    {isPrivateUnlocked ? ` · 0${privateApps.length} riêng tư` : ''}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-stone-500 dark:text-stone-400">Trụ cột</dt>
                  <dd className="text-[#2c2b28] dark:text-stone-300 font-medium truncate">
                    {(isPrivateUnlocked ? allPillars : publicPillars).join(' · ')}
                  </dd>
                </div>
              </dl>

              {/* Interactive Mechanical Keycap Macro Strip (1–4 | 5–8) */}
              <div className="mt-4 pt-3.5 border-t border-stone-200/70 dark:border-stone-800">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono-code text-[10px] uppercase tracking-wider text-stone-400 dark:text-stone-500">
                    Macro Keys (1–{totalShortcutCount})
                  </span>
                  <span className="text-[11px] text-stone-500 dark:text-stone-400 truncate max-w-[195px]">
                    {hoveredKeyApp
                      ? `→ ${hoveredKeyApp.name}`
                      : 'Nhấn phím số để mở ngay'}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {publicQuickApps.map((app) => {
                    const accent = resolveAccent(app)
                    const active = activeShortcut === app.shortcut
                    return (
                      <a
                        key={app.id}
                        href={app.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onMouseEnter={() => setHoveredKeyApp(app)}
                        onMouseLeave={() => setHoveredKeyApp(null)}
                        title={`[${app.shortcut}] Mở ${app.name}`}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono-code text-xs transition-all ${
                          active
                            ? 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 translate-y-0.5'
                            : 'border-stone-200 dark:border-stone-700/90 bg-stone-50/90 dark:bg-stone-900 text-stone-700 dark:text-stone-200 hover:border-stone-300 dark:hover:border-stone-600 hover:-translate-y-0.5 shadow-[0_2px_0_rgba(0,0,0,0.05)] dark:shadow-[0_2px_0_rgba(0,0,0,0.4)]'
                        }`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${accent.bar}`} />
                        <span>{app.shortcut}</span>
                      </a>
                    )
                  })}

                  {privateQuickApps.length > 0 && (
                    <>
                      <span
                        className="mx-0.5 h-4 w-[1px] bg-stone-200 dark:bg-stone-700"
                        aria-hidden="true"
                      />
                      {privateQuickApps.map((app) => {
                        const accent = resolveAccent(app)
                        const active = activeShortcut === app.shortcut
                        return (
                          <a
                            key={app.id}
                            href={app.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onMouseEnter={() => setHoveredKeyApp(app)}
                            onMouseLeave={() => setHoveredKeyApp(null)}
                            title={`[${app.shortcut}] Mở ${app.name} (Riêng tư)`}
                            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono-code text-xs transition-all ${
                              active
                                ? 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 translate-y-0.5'
                                : 'border-stone-200/90 dark:border-stone-700 bg-white dark:bg-stone-800/90 text-stone-700 dark:text-stone-200 hover:border-stone-300 dark:hover:border-stone-600 hover:-translate-y-0.5 shadow-[0_2px_0_rgba(0,0,0,0.05)] dark:shadow-[0_2px_0_rgba(0,0,0,0.4)]'
                            }`}
                          >
                            <span className={`w-1.5 h-1.5 rounded-full ${accent.bar}`} />
                            <span>{app.shortcut}</span>
                          </a>
                        )
                      })}
                    </>
                  )}
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Filter & View Switcher Toolbar */}
        <div className="pt-8 sm:pt-10 pb-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Pillar filter pills */}
          <div className="flex flex-wrap items-center gap-1 rounded-xl border border-stone-200/85 dark:border-stone-800 bg-white/75 dark:bg-[#1a1a18] p-1">
            <button
              type="button"
              onClick={() => setSelectedPillar('ALL')}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                selectedPillar === 'ALL'
                  ? 'bg-[#191919] dark:bg-stone-100 text-white dark:text-[#191919] shadow-2xs'
                  : 'text-stone-600 dark:text-stone-400 hover:text-[#191919] dark:hover:text-stone-200'
              }`}
            >
              Tất cả
            </button>

            {isPrivateUnlocked && (
              <button
                type="button"
                onClick={() => setSelectedPillar('__PRIVATE__')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  selectedPillar === '__PRIVATE__'
                    ? 'bg-[#191919] dark:bg-stone-100 text-white dark:text-[#191919] shadow-2xs'
                    : 'text-stone-600 dark:text-stone-400 hover:text-[#191919] dark:hover:text-stone-200'
                }`}
              >
                <Lock className="w-3 h-3" />
                <span>Riêng tư</span>
              </button>
            )}

            {allPillars.map((pillar) => (
              <button
                key={pillar}
                type="button"
                onClick={() => setSelectedPillar(pillar)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  selectedPillar === pillar
                    ? 'bg-[#191919] dark:bg-stone-100 text-white dark:text-[#191919] shadow-2xs'
                    : 'text-stone-600 dark:text-stone-400 hover:text-[#191919] dark:hover:text-stone-200'
                }`}
              >
                {pillar}
              </button>
            ))}
          </div>

          {/* Bento / Index View Switcher */}
          <div
            role="group"
            aria-label="Chế độ hiển thị"
            className="self-start sm:self-auto inline-flex items-center rounded-xl border border-stone-200/85 dark:border-stone-800 bg-white/75 dark:bg-[#1a1a18] p-1 shrink-0"
          >
            <button
              type="button"
              onClick={() => onChangeViewMode('bento')}
              title="Chế độ Bento trực quan"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                viewMode === 'bento'
                  ? 'bg-stone-100 dark:bg-stone-800 text-[#191919] dark:text-stone-100'
                  : 'text-stone-500 dark:text-stone-400 hover:text-[#191919] dark:hover:text-stone-200'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Bento</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeViewMode('index')}
              title="Chế độ Danh mục tinh gọn"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                viewMode === 'index'
                  ? 'bg-stone-100 dark:bg-stone-800 text-[#191919] dark:text-stone-100'
                  : 'text-stone-500 dark:text-stone-400 hover:text-[#191919] dark:hover:text-stone-200'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>Danh mục</span>
            </button>
          </div>
        </div>

        {/* Public Apps Workbench Section */}
        {filteredPublicApps.length > 0 && (
          <section className="py-6 sm:py-7">
            <div className="flex items-baseline justify-between mb-5">
              <h2 className="font-serif-editorial text-2xl sm:text-[27px] font-medium tracking-[-0.02em] text-[#191919] dark:text-stone-100">
                Bàn làm việc số
              </h2>
              <span className="font-mono-code text-xs text-stone-500 dark:text-stone-400">
                0{filteredPublicApps.length} ứng dụng
              </span>
            </div>

            {viewMode === 'bento' ? (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
                {filteredPublicApps.map((app, index) => (
                  <BentoAppCard
                    key={app.id}
                    app={app}
                    displayNumber={PORTAL_APPS.indexOf(app) + 1}
                    animOrder={index}
                    colSpanClass={getBentoSpan(index, filteredPublicApps.length, false)}
                    isDark={isDark}
                    onCopyUrl={onCopyUrl}
                    isPressed={Boolean(app.shortcut && activeShortcut === app.shortcut)}
                  />
                ))}
              </div>
            ) : (
              <div className="space-y-2.5">
                {filteredPublicApps.map((app, index) => (
                  <IndexAppRow
                    key={app.id}
                    app={app}
                    displayNumber={PORTAL_APPS.indexOf(app) + 1}
                    animOrder={index}
                    onCopyUrl={onCopyUrl}
                    isPressed={Boolean(app.shortcut && activeShortcut === app.shortcut)}
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {/* Private Vault Section (05–08 Interlocking Bento Mosaic) */}
        {isPrivateUnlocked &&
          (filteredPrivateApps.length > 0 ||
            selectedPillar === 'ALL' ||
            selectedPillar === '__PRIVATE__') && (
            <section
              className={`py-7 sm:py-8 ${
                filteredPublicApps.length > 0
                  ? 'border-t border-dashed border-stone-200/90 dark:border-stone-800'
                  : ''
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="font-serif-editorial text-2xl sm:text-[27px] font-medium tracking-[-0.02em] text-[#191919] dark:text-stone-100">
                      Không gian riêng tư
                    </h2>
                    <span className="inline-flex items-center gap-1 rounded-full border border-stone-200 dark:border-stone-700 bg-white/80 dark:bg-stone-800/80 px-2.5 py-0.5 text-[10.5px] font-medium text-[#6b6965] dark:text-stone-300">
                      <Lock className="w-2.5 h-2.5" />
                      Chỉ mình bạn thấy
                    </span>
                  </div>
                  <p className="text-xs text-[#6b6965] dark:text-stone-400 mt-1">
                    Các công cụ vận hành cá nhân &amp; hạ tầng được tải bảo mật từ server
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onLockPrivate}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#1e1e1c] px-3 py-1.5 text-xs font-medium text-[#6b6965] dark:text-stone-300 hover:border-stone-300 dark:hover:border-stone-600 hover:text-[#191919] dark:hover:text-stone-100 transition-colors cursor-pointer"
                >
                  <Lock className="w-3 h-3" />
                  <span>Khóa lại</span>
                </button>
              </div>

              {privateApps.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-stone-200 dark:border-stone-800 bg-white/70 dark:bg-[#1a1a18]/70 p-6 text-center text-xs text-[#6b6965] dark:text-stone-400">
                  Đã mở khóa nhưng hiện chưa có ứng dụng riêng tư nào được cấu hình.
                </div>
              ) : viewMode === 'bento' ? (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
                  {filteredPrivateApps.map((app, index) => {
                    const rawIdx = privateApps.indexOf(app)
                    return (
                      <BentoAppCard
                        key={app.id}
                        app={app}
                        displayNumber={PORTAL_APPS.length + rawIdx + 1}
                        animOrder={index}
                        colSpanClass={getBentoSpan(index, filteredPrivateApps.length, true)}
                        isDark={isDark}
                        onCopyUrl={onCopyUrl}
                        isPressed={Boolean(app.shortcut && activeShortcut === app.shortcut)}
                      />
                    )
                  })}
                </div>
              ) : (
                <div className="space-y-2.5">
                  {filteredPrivateApps.map((app, index) => {
                    const rawIdx = privateApps.indexOf(app)
                    return (
                      <IndexAppRow
                        key={app.id}
                        app={app}
                        displayNumber={PORTAL_APPS.length + rawIdx + 1}
                        animOrder={index}
                        onCopyUrl={onCopyUrl}
                        isPressed={Boolean(app.shortcut && activeShortcut === app.shortcut)}
                      />
                    )
                  })}
                </div>
              )}
            </section>
          )}

        {/* Editorial Colophon Footer (with discreet stealth padlock trigger) */}
        <footer className="mt-4 pt-7 border-t border-stone-200/85 dark:border-stone-800/90 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#6b6965] dark:text-stone-400">
          <div className="flex items-center gap-2">
            <span className="font-serif-editorial italic text-sm text-stone-700 dark:text-stone-300">
              {PROFILE.name}
            </span>
            <span className="text-stone-300 dark:text-stone-700">·</span>
            <span className="font-mono-code text-[11.5px]">
              © {new Date().getFullYear()} {PROFILE.domain}
            </span>
            <button
              type="button"
              onClick={isPrivateUnlocked ? onLockPrivate : onOpenUnlockModal}
              title={
                isPrivateUnlocked
                  ? 'Khóa không gian riêng tư'
                  : 'Mở khóa không gian riêng tư'
              }
              aria-label={
                isPrivateUnlocked
                  ? 'Khóa không gian riêng tư'
                  : 'Mở khóa không gian riêng tư'
              }
              className="p-1 rounded text-stone-300 dark:text-stone-700 hover:text-stone-600 dark:hover:text-stone-300 transition-colors cursor-pointer"
            >
              {isPrivateUnlocked ? (
                <Unlock className="w-3 h-3" />
              ) : (
                <Lock className="w-3 h-3" />
              )}
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-2">
            <span>Phím tắt:</span>
            <kbd className="font-mono-code text-[10.5px] px-1.5 py-0.5 rounded border border-stone-200 dark:border-stone-800 bg-white/80 dark:bg-stone-900">
              1–{totalShortcutCount}
            </kbd>
            <span>mở ứng dụng</span>
            <span className="text-stone-300 dark:text-stone-700">·</span>
            <kbd className="font-mono-code text-[10.5px] px-1.5 py-0.5 rounded border border-stone-200 dark:border-stone-800 bg-white/80 dark:bg-stone-900">
              {shortcutFooter}
            </kbd>
            <span>tìm kiếm</span>
          </div>
        </footer>
      </div>
    </div>
  )
}
