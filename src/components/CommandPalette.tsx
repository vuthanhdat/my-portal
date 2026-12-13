import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowUpRight, CornerDownLeft, Search, X } from 'lucide-react'
import { PORTAL_APPS } from '../data/portal'
import { AppIcon } from './AppIcon'

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
}

interface SearchItem {
  id: string
  title: string
  subtitle: string
  url: string
  category: string
  shortcut?: string
  icon?: (typeof PORTAL_APPS)[number]['icon']
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const items = useMemo<SearchItem[]>(() => {
    const result: SearchItem[] = []
    for (const app of PORTAL_APPS) {
      result.push({
        id: app.id,
        title: app.name,
        subtitle: `${app.pillar} · ${app.tagline}`,
        url: app.url,
        category: 'Ứng dụng',
        shortcut: app.shortcut,
        icon: app.icon,
      })
      for (const link of app.deepLinks) {
        result.push({
          id: `${app.id}-${link.label}`,
          title: `${app.name} → ${link.label}`,
          subtitle: link.url.replace(/^https?:\/\//, ''),
          url: link.url,
          category: 'Lối tắt nhanh',
          icon: app.icon,
        })
      }
    }
    return result
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q),
    )
  }, [items, query])

  useEffect(() => {
    if (open) {
      setQuery('')
      setSelectedIndex(0)
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [open])

  useEffect(() => {
    setSelectedIndex(0)
  }, [query])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
        )
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault()
        window.open(filtered[selectedIndex].url, '_blank', 'noopener,noreferrer')
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, filtered, selectedIndex, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4 bg-black/40 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-stone-200 bg-white text-[#37352f] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-stone-200/80">
          <Search className="w-4 h-4 text-stone-400 shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm nhanh ứng dụng (VD: cổ phiếu, book, statistic)..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-stone-400"
          />
          <button
            onClick={onClose}
            aria-label="Đóng"
            className="p-1 rounded-md text-stone-400 hover:text-stone-700 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-stone-500">
              Không tìm thấy kết quả phù hợp với &ldquo;{query}&rdquo;
            </div>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === selectedIndex
              return (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={onClose}
                  className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl transition-colors ${
                    active ? 'bg-stone-100 text-[#191919]' : 'text-[#37352f]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2 rounded-lg shrink-0 bg-stone-100 text-stone-600">
                      {item.icon && <AppIcon icon={item.icon} className="w-4 h-4" />}
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-medium truncate">{item.title}</div>
                      <div className="text-xs text-stone-500 truncate">{item.subtitle}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {item.shortcut && (
                      <kbd className="px-1.5 py-0.5 text-[11px] font-mono-code rounded border border-stone-200 bg-white text-stone-500">
                        {item.shortcut}
                      </kbd>
                    )}
                    <ArrowUpRight className="w-3.5 h-3.5 text-stone-400" />
                  </div>
                </a>
              )
            })
          )}
        </div>

        <div className="flex items-center justify-between px-4 py-2.5 text-[11px] text-stone-500 border-t border-stone-200/80">
          <span className="inline-flex items-center gap-1.5">
            <CornerDownLeft className="w-3 h-3" /> Enter để mở
          </span>
          <span>↑↓ di chuyển · Esc đóng</span>
        </div>
      </div>
    </div>
  )
}
