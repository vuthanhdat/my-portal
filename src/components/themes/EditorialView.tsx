import { ArrowUpRight, Search } from 'lucide-react'
import { PORTAL_APPS, PROFILE } from '../../data/portal'
import { AppIcon } from '../AppIcon'

interface EditorialViewProps {
  onOpenPalette: () => void
  greeting: string
  dateLabel: string
}

const STATUS_LABEL = {
  live: 'Đang hoạt động',
  beta: 'Thử nghiệm',
  building: 'Đang phát triển',
}

export function EditorialView({
  onOpenPalette,
  greeting,
  dateLabel,
}: EditorialViewProps) {
  return (
    <div className="min-h-screen editorial-paper text-[#37352f] selection:bg-[#2383e2]/20 selection:text-[#191919]">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 py-8 sm:py-12">
        {/* Top bar */}
        <header className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-stone-200/90">
          <div className="flex items-center gap-3">
            <span className="font-semibold text-base tracking-[-0.02em] text-[#191919]">
              {PROFILE.domain}
            </span>
            <span className="hidden sm:inline text-stone-300">·</span>
            <span className="hidden sm:inline text-xs text-[#787774] capitalize">
              {dateLabel}
            </span>
          </div>

          <button
            onClick={onOpenPalette}
            className="inline-flex items-center gap-2 rounded-lg border border-stone-200 bg-white/80 px-3 py-1.5 text-xs text-[#787774] hover:border-stone-300 hover:text-[#191919] transition-colors cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Tìm nhanh</span>
            <kbd className="font-mono-code text-[10px] text-stone-400">Ctrl K</kbd>
          </button>
        </header>

        {/* Personal Intro */}
        <section className="py-12 sm:py-14 border-b border-stone-200/90">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[#787774]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              <span>{greeting}</span>
            </div>

            <h1 className="text-4xl sm:text-[42px] font-bold tracking-[-0.03em] text-[#191919] leading-[1.15]">
              {PROFILE.name}
            </h1>

            <p className="text-sm font-medium text-[#787774]">
              {PROFILE.role}
            </p>

            <p className="text-[15px] leading-[1.7] text-[#37352f]">
              {PROFILE.bio}
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-sm">
              {PROFILE.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target={s.url.startsWith('mailto:') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#37352f] underline decoration-stone-300 underline-offset-4 hover:text-[#191919] hover:decoration-[#37352f] transition-colors"
                >
                  <span>{s.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-stone-400" />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Apps Catalogue */}
        <section className="py-12">
          <div className="flex items-baseline justify-between mb-7">
            <div>
              <h2 className="text-xl font-bold tracking-[-0.02em] text-[#191919]">
                Bàn làm việc số
              </h2>
              <p className="text-xs text-[#787774] mt-1">
                {PORTAL_APPS.length} trụ cột — {PORTAL_APPS.map((a) => a.pillar).join(' · ')}
              </p>
            </div>
            <span className="font-mono-code text-xs text-stone-400">
              0{PORTAL_APPS.length} ứng dụng
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PORTAL_APPS.map((app, index) => (
              <article
                key={app.id}
                className={`${PORTAL_APPS.length === 3 && index === 0 ? 'md:col-span-2' : ''} group relative flex flex-col justify-between rounded-xl border border-stone-200/90 bg-white p-6 transition-all duration-200 hover:border-stone-300 hover:shadow-[0_8px_24px_-12px_rgba(25,25,25,0.12)]`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono-code text-xs text-stone-400">
                        0{index + 1}
                      </span>
                      <span className="text-stone-300">/</span>
                      <span
                        className={`text-[11px] font-semibold uppercase tracking-wider ${app.accent.text}`}
                      >
                        {app.pillar}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-[11px] text-[#787774]">
                      <span className={`w-1.5 h-1.5 rounded-full ${app.accent.dot}`} />
                      {STATUS_LABEL[app.status]}
                    </span>
                  </div>

                  <a
                    href={app.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block group/link"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`p-2.5 rounded-lg border ${app.accent.bg} ${app.accent.border} ${app.accent.text}`}
                        >
                          <AppIcon icon={app.icon} className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-[18px] font-semibold tracking-[-0.015em] text-[#191919] group-hover/link:underline decoration-stone-400 underline-offset-4">
                            {app.name}
                          </h3>
                          <p className="text-xs text-[#787774] mt-0.5">
                            {app.englishName}
                          </p>
                        </div>
                      </div>

                      <ArrowUpRight className="w-4 h-4 text-stone-400 shrink-0 mt-1 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:text-[#191919]" />
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#55534e]">
                      {app.description}
                    </p>
                  </a>
                </div>

                {/* Footer row */}
                <div className="mt-6 pt-4 border-t border-stone-100 flex flex-wrap items-center justify-between gap-2">
                  {app.deepLinks.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {app.deepLinks.map((link) => (
                        <a
                          key={link.label}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-md border border-stone-200 bg-stone-50 px-2.5 py-1 text-[11px] text-[#55534e] hover:border-stone-300 hover:bg-stone-100 hover:text-[#191919] transition-colors"
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  ) : (
                    <a
                      href={app.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono-code text-[11px] text-[#787774] hover:text-[#191919] transition-colors truncate"
                    >
                      {app.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                    </a>
                  )}

                  <kbd
                    title={`Nhấn phím ${app.shortcut} để mở nhanh`}
                    className="hidden sm:inline-block font-mono-code text-[10px] px-1.5 py-0.5 rounded border border-stone-200 text-stone-400"
                  >
                    {app.shortcut}
                  </kbd>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-8 border-t border-stone-200/90 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#787774]">
          <div>
            © {new Date().getFullYear()} {PROFILE.name} ·{' '}
            <span className="font-mono-code">{PROFILE.domain}</span>
          </div>
          <div>
            Phím tắt: <kbd className="font-mono-code">1–{PORTAL_APPS.length}</kbd> mở ứng dụng ·{' '}
            <kbd className="font-mono-code">Ctrl + K</kbd> tìm kiếm
          </div>
        </footer>
      </div>
    </div>
  )
}
