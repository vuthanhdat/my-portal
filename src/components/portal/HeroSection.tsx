import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { PORTAL_APPS, PROFILE, type PortalApp } from '../../data/portal'
import { resolveAccent } from '../../lib/accents'
import { formatTwoDigits } from '../../lib/text'

interface HeroSectionProps {
  greeting: string
  isPrivateUnlocked: boolean
  privateApps: PortalApp[]
  pillarsLabel: string
  totalShortcutCount: number
  activeShortcut: string | null
}

function MacroKeyButton({
  app,
  active,
  isPrivate,
  onHover,
}: {
  app: PortalApp
  active: boolean
  isPrivate?: boolean
  onHover: (app: PortalApp | null) => void
}) {
  const accent = resolveAccent(app)
  return (
    <a
      href={app.url}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => onHover(app)}
      onMouseLeave={() => onHover(null)}
      title={`[${app.shortcut}] Mở ${app.name}${isPrivate ? ' (Riêng tư)' : ''}`}
      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono-code text-xs transition-all ${
        active
          ? 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 translate-y-0.5'
          : `border-stone-200/85 dark:border-white/15 ${
              isPrivate ? 'bg-white/85 dark:bg-white/10' : 'bg-white/75 dark:bg-white/5'
            } text-stone-700 dark:text-stone-200 hover:border-stone-300 dark:hover:border-white/30 hover:-translate-y-0.5 shadow-[0_2px_0_rgba(0,0,0,0.05)] dark:shadow-[0_2px_0_rgba(0,0,0,0.4)]`
      }`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${accent.bar}`} />
      <span>{app.shortcut}</span>
    </a>
  )
}

export function HeroSection({
  greeting,
  isPrivateUnlocked,
  privateApps,
  pillarsLabel,
  totalShortcutCount,
  activeShortcut,
}: HeroSectionProps) {
  const [hoveredKeyApp, setHoveredKeyApp] = useState<PortalApp | null>(null)
  const publicQuickApps = PORTAL_APPS.filter((a) => Boolean(a.shortcut))
  const privateQuickApps = isPrivateUnlocked
    ? privateApps.filter((a) => Boolean(a.shortcut))
    : []

  return (
    <section className="pt-5 sm:pt-12 pb-6 sm:pb-11 border-b border-stone-300/50 dark:border-white/10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-10 items-end">
        <div className="lg:col-span-7 space-y-3 sm:space-y-4 animate-fade-up">
          <div className="scene-plaque inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10.5px] sm:text-[11px] font-medium tracking-[0.08em] uppercase text-[#5c5a55] dark:text-stone-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>{greeting}</span>
            <span className="text-stone-300 dark:text-stone-600">·</span>
            <span className="font-mono-code normal-case tracking-normal">
              {PROFILE.location}
            </span>
          </div>

          <div>
            <h1 className="font-serif-editorial text-3xl sm:text-[50px] font-medium tracking-[-0.025em] text-[#191919] dark:text-stone-50 leading-[1.08]">
              {PROFILE.name}
            </h1>
            <p className="font-serif-editorial italic text-base sm:text-xl text-stone-600 dark:text-stone-300/90 mt-1 sm:mt-1.5">
              {PROFILE.role}
            </p>
          </div>

          <p className="text-[14px] sm:text-[15px] leading-[1.65] sm:leading-[1.72] text-[#3d3b37] dark:text-stone-300/95 max-w-2xl">
            {PROFILE.bio}
          </p>

          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 pt-0.5 sm:pt-1">
            {PROFILE.socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target={s.url.startsWith('mailto:') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="scene-card group/soc inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium text-[#2c2b28] dark:text-stone-200 hover:-translate-y-0.5 shadow-2xs transition-all"
              >
                <span>{s.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-stone-400 transition-transform duration-200 group-hover/soc:translate-x-0.5 group-hover/soc:-translate-y-0.5 group-hover/soc:text-[#191919] dark:group-hover/soc:text-white" />
              </a>
            ))}
          </div>
        </div>

        <aside
          style={{ animationDelay: '90ms' }}
          className="scene-plaque lg:col-span-5 animate-fade-up rounded-2xl border p-4 sm:p-5 shadow-[0_4px_20px_-8px_rgba(0,0,0,0.08)]"
        >
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-stone-200/60 dark:border-white/10">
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
                {formatTwoDigits(PORTAL_APPS.length)} công khai
                {isPrivateUnlocked ? ` · ${formatTwoDigits(privateApps.length)} riêng tư` : ''}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-stone-500 dark:text-stone-400">Trụ cột</dt>
              <dd className="text-[#2c2b28] dark:text-stone-300 font-medium truncate">
                {pillarsLabel}
              </dd>
            </div>
          </dl>

          <div className="hidden sm:block mt-4 pt-3.5 border-t border-stone-200/60 dark:border-white/10">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono-code text-[10px] uppercase tracking-wider text-stone-500 dark:text-stone-400">
                Macro Keys (1–{totalShortcutCount})
              </span>
              <span className="text-[11px] text-stone-500 dark:text-stone-400 truncate max-w-[195px]">
                {hoveredKeyApp ? `→ ${hoveredKeyApp.name}` : 'Nhấn phím số để mở ngay'}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {publicQuickApps.map((app) => (
                <MacroKeyButton
                  key={app.id}
                  app={app}
                  active={activeShortcut === app.shortcut}
                  onHover={setHoveredKeyApp}
                />
              ))}

              {privateQuickApps.length > 0 && (
                <>
                  <span
                    className="mx-0.5 h-4 w-[1px] bg-stone-300/70 dark:bg-white/15"
                    aria-hidden="true"
                  />
                  {privateQuickApps.map((app) => (
                    <MacroKeyButton
                      key={app.id}
                      app={app}
                      active={activeShortcut === app.shortcut}
                      isPrivate
                      onHover={setHoveredKeyApp}
                    />
                  ))}
                </>
              )}
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
