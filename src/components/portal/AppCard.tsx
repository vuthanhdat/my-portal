import { useState, type CSSProperties, type MouseEvent } from 'react'
import { ArrowUpRight, Check, Copy, Sparkles } from 'lucide-react'
import type { AppStatus, PortalApp } from '../../data/portal'
import { resolveAccent } from '../../lib/accents'
import { formatDisplayHost, formatTwoDigits } from '../../lib/text'
import { AppIcon } from '../AppIcon'
import { AppVisual } from '../AppVisual'

const STATUS_META: Record<AppStatus, { label: string; dot: string }> = {
  live: { label: 'Đang hoạt động', dot: 'bg-emerald-500' },
  beta: { label: 'Thử nghiệm', dot: 'bg-amber-500' },
  building: { label: 'Đang phát triển', dot: 'bg-stone-400' },
}

function CopyUrlButton({
  app,
  onCopyUrl,
  hoverOnly = false,
}: {
  app: PortalApp
  onCopyUrl: (app: PortalApp) => void
  hoverOnly?: boolean
}) {
  const [copied, setCopied] = useState(false)

  const handleCopy = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    e.stopPropagation()
    onCopyUrl(app)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      title="Sao chép đường dẫn"
      aria-label={`Sao chép đường dẫn ${app.name}`}
      className={`relative z-10 inline-flex items-center justify-center p-1.5 rounded-md text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 hover:bg-stone-500/10 dark:hover:bg-white/10 transition-all cursor-pointer ${
        hoverOnly ? 'opacity-70 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100' : ''
      }`}
    >
      {copied ? (
        <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
      ) : (
        <Copy className="w-3.5 h-3.5" />
      )}
    </button>
  )
}

export function BentoAppCard({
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
  const numberLabel = formatTwoDigits(displayNumber)
  const statusMeta = STATUS_META[app.status] ?? STATUS_META.live
  const displayHost = formatDisplayHost(app.url)
  const accent = resolveAccent(app)

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(hover: none)').matches) return
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`)
  }

  const cardStyle = {
    '--spotlight-color': isDark ? accent.spotlightDark : accent.spotlightLight,
    animationDelay: `${Math.min(animOrder * 60, 320)}ms`,
  } as CSSProperties

  return (
    <article
      onMouseMove={handleMouseMove}
      style={cardStyle}
      className={`${colSpanClass} scene-card spotlight-card animate-fade-up group relative flex flex-col justify-between rounded-2xl border ${
        isPressed
          ? 'ring-2 ring-emerald-500 !border-emerald-400 dark:!border-emerald-500 scale-[0.99]'
          : ''
      } p-4 sm:p-6 shadow-[0_2px_10px_-4px_rgba(25,25,25,0.05)] transition-[transform,box-shadow,border-color] duration-250 ease-out hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(25,25,25,0.16)] dark:hover:shadow-[0_20px_44px_-18px_rgba(0,0,0,0.65)] focus-within:ring-2 focus-within:ring-stone-400/50 dark:focus-within:ring-stone-500/60`}
    >
      <div className="relative z-[2] flex flex-col flex-1 justify-between">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5 sm:mb-4">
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
                <span className="font-mono-code text-[10px] px-1.5 py-0.5 rounded bg-stone-500/10 dark:bg-white/10 text-stone-600 dark:text-stone-300">
                  {app.version}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 text-[11px] text-[#6b6965] dark:text-stone-400">
                <span className={`w-1.5 h-1.5 rounded-full ${statusMeta.dot}`} />
                {statusMeta.label}
              </span>
            </div>
          </div>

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

            <div className="p-1.5 rounded-lg border border-transparent group-hover:border-stone-200/80 dark:group-hover:border-white/10 group-hover:bg-white/60 dark:group-hover:bg-white/5 transition-all duration-200">
              <ArrowUpRight className="w-4 h-4 text-stone-400 dark:text-stone-500 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#191919] dark:group-hover:text-stone-100" />
            </div>
          </div>

          {app.description && (
            <p className="mt-3.5 text-[13.5px] leading-[1.65] text-[#4a4843] dark:text-stone-300/90">
              {app.description}
            </p>
          )}
        </div>

        <AppVisual app={app} />
      </div>

      <div className="relative z-[2] mt-4 pt-3.5 border-t border-stone-200/60 dark:border-white/10 flex flex-wrap items-center justify-between gap-2">
        {app.deepLinks.length > 0 ? (
          <div className="relative z-10 flex flex-wrap gap-1.5">
            {app.deepLinks.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-stone-200/80 dark:border-white/15 bg-white/70 dark:bg-white/5 px-2.5 py-1 text-[11px] text-[#55534e] dark:text-stone-300 hover:border-stone-300 dark:hover:border-white/25 hover:bg-white dark:hover:bg-white/10 hover:text-[#191919] dark:hover:text-stone-100 transition-colors"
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
          <CopyUrlButton app={app} onCopyUrl={onCopyUrl} hoverOnly />
          {app.shortcut && (
            <kbd
              title={`Nhấn phím ${app.shortcut} để mở nhanh`}
              className="hidden sm:inline-flex items-center justify-center min-w-[22px] font-mono-code text-[10px] px-1.5 py-0.5 rounded-md border border-stone-200/80 dark:border-white/15 text-stone-500 dark:text-stone-300 bg-white/70 dark:bg-white/5 shadow-[0_1px_0_rgba(0,0,0,0.06)]"
            >
              {app.shortcut}
            </kbd>
          )}
        </div>
      </div>
    </article>
  )
}

export function IndexAppRow({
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
  const numberLabel = formatTwoDigits(displayNumber)
  const statusMeta = STATUS_META[app.status] ?? STATUS_META.live
  const displayHost = formatDisplayHost(app.url)
  const accent = resolveAccent(app)

  return (
    <article
      style={{ animationDelay: `${Math.min(animOrder * 40, 240)}ms` }}
      className={`scene-card animate-fade-up group relative flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 px-4 sm:px-5 py-4 rounded-xl border ${
        isPressed ? '!border-emerald-400 dark:!border-emerald-500' : ''
      } transition-[border-color,box-shadow] duration-200`}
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
        <span className="font-mono-code text-[11px] text-stone-500 dark:text-stone-400 group-hover:text-stone-800 dark:group-hover:text-stone-200 transition-colors">
          {displayHost}
        </span>

        <span
          title={statusMeta.label}
          className={`w-1.5 h-1.5 rounded-full shrink-0 ${statusMeta.dot}`}
        />

        <CopyUrlButton app={app} onCopyUrl={onCopyUrl} />

        {app.shortcut && (
          <kbd className="hidden sm:inline-flex items-center justify-center min-w-[22px] font-mono-code text-[10px] px-1.5 py-0.5 rounded border border-stone-200/80 dark:border-white/15 text-stone-500 dark:text-stone-300 bg-white/70 dark:bg-white/5">
            {app.shortcut}
          </kbd>
        )}

        <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-[#191919] dark:group-hover:text-stone-100 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
    </article>
  )
}
