import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowUpRight,
  CornerDownLeft,
  Headphones,
  LayoutGrid,
  List,
  Lock,
  Maximize2,
  Moon,
  Palette,
  Search,
  Sparkles,
  Sticker,
  Sun,
  Unlock,
  Wrench,
  X,
} from 'lucide-react'
import type { PortalApp } from '../data/portal'
import type { ToolboxTabId } from './widgets/ToolboxModal'
import { resolveAccent } from '../lib/accents'
import { formatDisplayHost, normalizeText } from '../lib/text'
import type { ViewMode } from '../lib/themes'
import { AppIcon } from './AppIcon'

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
  apps: PortalApp[]
  isPrivateUnlocked: boolean
  onOpenUnlock: () => void
  onLockPrivate: () => void
  isDark: boolean
  onToggleTheme: () => void
  onCycleScene: () => void
  onOpenFocusStudio: () => void
  onOpenWidgetsMenu: () => void
  onOpenOmikuji: () => void
  onOpenToolbox: (tab?: ToolboxTabId) => void
  onEnterZen: () => void
  viewMode: ViewMode
  onChangeViewMode: (mode: ViewMode) => void
}

interface SearchItem {
  id: string
  title: string
  subtitle: string
  url?: string
  onSelect?: () => void
  category: string
  shortcut?: string
  icon?: PortalApp['icon']
  accentClass?: string
  isPrivate?: boolean
  searchText: string
  actionKind?:
    | 'unlock'
    | 'lock'
    | 'theme'
    | 'view-bento'
    | 'view-index'
    | 'scene'
    | 'focus'
    | 'widgets'
    | 'omikuji'
    | 'toolbox'
    | 'zen'
}

export function CommandPalette({
  open,
  onClose,
  apps,
  isPrivateUnlocked,
  onOpenUnlock,
  onLockPrivate,
  isDark,
  onToggleTheme,
  onCycleScene,
  onOpenFocusStudio,
  onOpenWidgetsMenu,
  onOpenOmikuji,
  onOpenToolbox,
  onEnterZen,
  viewMode,
  onChangeViewMode,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const itemRefs = useRef<(HTMLElement | null)[]>([])

  const appItems = useMemo<SearchItem[]>(() => {
    const result: SearchItem[] = []
    for (const app of apps) {
      const category = app.isPrivate ? 'Không gian riêng tư' : 'Ứng dụng'
      const accent = resolveAccent(app)
      const accentClass = `${accent.bg} ${accent.border} ${accent.text} border`

      result.push({
        id: app.id,
        title: app.name,
        subtitle: `${app.pillar} · ${app.tagline}`,
        url: app.url,
        category,
        shortcut: app.shortcut || undefined,
        icon: app.icon,
        accentClass,
        isPrivate: app.isPrivate,
        searchText: normalizeText(
          [
            app.name,
            app.englishName,
            app.pillar,
            app.tagline,
            app.description,
            app.url,
            category,
          ].join(' '),
        ),
      })

      for (const link of app.deepLinks) {
        result.push({
          id: `${app.id}-${link.label}`,
          title: `${app.name} → ${link.label}`,
          subtitle: formatDisplayHost(link.url),
          url: link.url,
          category: 'Lối tắt nhanh',
          icon: app.icon,
          accentClass,
          isPrivate: app.isPrivate,
          searchText: normalizeText(
            [app.name, app.englishName, link.label, link.url, 'loi tat nhanh'].join(' '),
          ),
        })
      }
    }
    return result
  }, [apps])

  const systemItems = useMemo<SearchItem[]>(() => {
    const focusStudioAction: SearchItem = {
      id: '__focus-studio',
      title: 'Mở Studio Tập trung (Âm thanh & Pomodoro)',
      subtitle: 'White noise, quán cà phê, mưa, chuông gió Nhật, tàu điện và Pomodoro',
      category: 'Giao diện & Hệ thống',
      onSelect: onOpenFocusStudio,
      actionKind: 'focus',
      searchText: normalizeText(
        'studio tap trung am thanh white noise brown noise mua sam song bien suoi lua trai gio chuong gio furin de dem cafe ca phe tau dien densha alpha binaural ambient pomodoro timer dong ho focus',
      ),
    }

    const widgetsAction: SearchItem = {
      id: '__desk-widgets',
      title: 'Mở Giấy nhớ & Sticker Chibi',
      subtitle: 'Dán sticky notes và sticker chibi lưu riêng trên trình duyệt',
      category: 'Giao diện & Hệ thống',
      onSelect: onOpenWidgetsMenu,
      actionKind: 'widgets',
      searchText: normalizeText(
        'giay nho sticky note ghi chu sticker chibi neko shiba dango matcha daruma onigiri widget tien ich',
      ),
    }

    const omikujiAction: SearchItem = {
      id: '__omikuji',
      title: 'おみくじ · Rút quẻ Omikuji đầu ngày',
      subtitle: 'Quẻ Nhật – Việt song ngữ (Đại Cát, Trung Cát…)',
      category: 'Giao diện & Hệ thống',
      onSelect: onOpenOmikuji,
      actionKind: 'omikuji',
      searchText: normalizeText(
        'omikuji rut que dau ngay dai cat trung cat tieu cat hung nhat ban song ngu fortune',
      ),
    }

    const toolboxAction: SearchItem = {
      id: '__toolbox',
      title: 'Mở Hộp Công Cụ Cá Nhân (Lịch Âm, Tính nhanh…)',
      subtitle: 'Lịch Dương – Âm · Tính nhanh & Lãi kép · Việc hôm nay · Thị trường · Đếm ngược · Thở',
      category: 'Giao diện & Hệ thống',
      onSelect: () => onOpenToolbox('calendar'),
      actionKind: 'toolbox',
      searchText: normalizeText(
        'lich am lich van nien duong am can chi tet hop cong cu toolbox tinh nhanh may tinh lai kep phan tram co phieu viec hom nay todo gio thi truong tokyo new york hose dem nguoc countdown tho thu gian breathing',
      ),
    }

    const zenAction: SearchItem = {
      id: '__zen-mode',
      title: 'Bật chế độ Zen toàn màn hình',
      subtitle: 'Ẩn các thẻ để ngắm phong cảnh nền & đồng hồ tối giản (Phím Z)',
      category: 'Giao diện & Hệ thống',
      onSelect: onEnterZen,
      actionKind: 'zen',
      searchText: normalizeText(
        'che do zen toan man hinh ngam canh thu gian fullscreen lofi desktop',
      ),
    }

    const cycleSceneAction: SearchItem = {
      id: '__cycle-scene',
      title: 'Đổi theme ngẫu nhiên',
      subtitle: 'Chuyển ngẫu nhiên sang một background khác',
      category: 'Giao diện & Hệ thống',
      onSelect: () => {
        onCycleScene()
        onClose()
      },
      actionKind: 'scene',
      searchText: normalizeText(
        'doi theme ngau nhien random background hinh nen chu de space cosmos sunset summer aurora rain cyber sakura tet nguyen dan hoa mai den long hanabi phao hoa fuji phu si torii kyoto anime manga chibi nhat ban japan saturn sao tho hanh tinh',
      ),
    }

    const toggleView: SearchItem =
      viewMode === 'bento'
        ? {
            id: '__view-index',
            title: 'Chuyển sang chế độ Danh mục (Index)',
            subtitle: 'Hiển thị dạng bảng tinh gọn để quét nhanh',
            category: 'Giao diện & Hệ thống',
            onSelect: () => {
              onChangeViewMode('index')
              onClose()
            },
            actionKind: 'view-index',
            searchText: normalizeText(
              'chuyen sang che do danh muc index list bang tinh gon view',
            ),
          }
        : {
            id: '__view-bento',
            title: 'Chuyển sang chế độ Bento trực quan',
            subtitle: 'Hiển thị thẻ lớn kèm đồ họa minh họa từng công cụ',
            category: 'Giao diện & Hệ thống',
            onSelect: () => {
              onChangeViewMode('bento')
              onClose()
            },
            actionKind: 'view-bento',
            searchText: normalizeText(
              'chuyen sang che do bento grid the lon truc quan view',
            ),
          }

    const themeAction: SearchItem = {
      id: '__toggle-theme',
      title: isDark ? 'Chuyển sang chế độ Sáng' : 'Chuyển sang chế độ Tối',
      subtitle: 'Đổi chế độ Sáng / Tối của giao diện hiện tại',
      category: 'Giao diện & Hệ thống',
      onSelect: () => {
        onToggleTheme()
        onClose()
      },
      actionKind: 'theme',
      searchText: normalizeText(
        'giao dien sang toi dark mode light mode nen toi nen sang',
      ),
    }

    const privateAction: SearchItem = isPrivateUnlocked
      ? {
          id: '__private-lock',
          title: 'Khóa không gian riêng tư',
          subtitle: 'Ẩn các ứng dụng cá nhân khỏi trình duyệt này',
          category: 'Giao diện & Hệ thống',
          onSelect: onLockPrivate,
          actionKind: 'lock',
          searchText: normalizeText(
            'khóa không gian riêng tư private rieng tu khoa lock vault an',
          ),
        }
      : {
          id: '__private-unlock',
          title: 'Mở khóa không gian riêng tư',
          subtitle: 'Nhập mật khẩu để hiển thị các ứng dụng cá nhân',
          category: 'Giao diện & Hệ thống',
          onSelect: onOpenUnlock,
          actionKind: 'unlock',
          searchText: normalizeText(
            'mở khóa không gian riêng tư private rieng tu mo khoa unlock lock vault',
          ),
        }

    return [
      focusStudioAction,
      toolboxAction,
      omikujiAction,
      widgetsAction,
      zenAction,
      cycleSceneAction,
      toggleView,
      themeAction,
      privateAction,
    ]
  }, [
    onOpenFocusStudio,
    onOpenToolbox,
    onOpenOmikuji,
    onOpenWidgetsMenu,
    onEnterZen,
    onCycleScene,
    viewMode,
    onChangeViewMode,
    onClose,
    isDark,
    onToggleTheme,
    isPrivateUnlocked,
    onLockPrivate,
    onOpenUnlock,
  ])

  const filtered = useMemo(() => {
    const q = normalizeText(query.trim())
    if (!q) {
      const defaultSystem = isPrivateUnlocked
        ? systemItems
        : systemItems.filter((item) => item.actionKind !== 'unlock')
      return [...appItems, ...defaultSystem]
    }
    return [...appItems, ...systemItems].filter((item) =>
      item.searchText.includes(q),
    )
  }, [appItems, systemItems, query, isPrivateUnlocked])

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
    itemRefs.current[selectedIndex]?.scrollIntoView({ block: 'nearest' })
  }, [open, selectedIndex])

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
        const target = filtered[selectedIndex]
        if (target.onSelect) {
          target.onSelect()
        } else if (target.url) {
          window.open(target.url, '_blank', 'noopener,noreferrer')
          onClose()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, filtered, selectedIndex, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[11vh] px-4 bg-black/45 dark:bg-black/70 backdrop-blur-xs animate-backdrop-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Bảng lệnh tìm nhanh"
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-stone-200 dark:border-white/15 bg-white/96 dark:bg-[#161822]/96 backdrop-blur-xl text-[#2c2b28] dark:text-stone-200 shadow-2xl overflow-hidden animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-stone-200/80 dark:border-white/10">
          <Search className="w-4 h-4 text-stone-400 dark:text-stone-500 shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm công cụ hoặc gõ lệnh (VD: co phieu, telegram, theme, danh muc)..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-stone-400 dark:placeholder:text-stone-500 text-[#191919] dark:text-stone-100"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="p-1 rounded-md text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[380px] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-stone-500 dark:text-stone-400">
              Không tìm thấy kết quả phù hợp với &ldquo;{query}&rdquo;
            </div>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === selectedIndex
              const showCategoryHeader =
                idx === 0 || filtered[idx - 1].category !== item.category

              const rowClass = `w-full text-left flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl transition-colors cursor-pointer ${
                active
                  ? 'bg-stone-900/[0.06] dark:bg-white/10 text-[#191919] dark:text-stone-100'
                  : 'text-[#2c2b28] dark:text-stone-300'
              }`

              const iconBadgeClass =
                item.accentClass ??
                'bg-stone-100 dark:bg-white/10 border border-stone-200/70 dark:border-white/10 text-stone-600 dark:text-stone-300'

              const content = (
                <>
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`p-2 rounded-lg shrink-0 ${iconBadgeClass}`}>
                      {item.actionKind === 'unlock' ? (
                        <Unlock className="w-4 h-4" />
                      ) : item.actionKind === 'lock' ? (
                        <Lock className="w-4 h-4" />
                      ) : item.actionKind === 'focus' ? (
                        <Headphones className="w-4 h-4" />
                      ) : item.actionKind === 'widgets' ? (
                        <Sticker className="w-4 h-4" />
                      ) : item.actionKind === 'omikuji' ? (
                        <Sparkles className="w-4 h-4" />
                      ) : item.actionKind === 'toolbox' ? (
                        <Wrench className="w-4 h-4" />
                      ) : item.actionKind === 'zen' ? (
                        <Maximize2 className="w-4 h-4" />
                      ) : item.actionKind === 'scene' ? (
                        <Palette className="w-4 h-4" />
                      ) : item.actionKind === 'view-index' ? (
                        <List className="w-4 h-4" />
                      ) : item.actionKind === 'view-bento' ? (
                        <LayoutGrid className="w-4 h-4" />
                      ) : item.actionKind === 'theme' ? (
                        isDark ? (
                          <Sun className="w-4 h-4" />
                        ) : (
                          <Moon className="w-4 h-4" />
                        )
                      ) : (
                        item.icon && <AppIcon icon={item.icon} className="w-4 h-4" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 text-sm font-medium truncate">
                        <span className="truncate">{item.title}</span>
                        {item.isPrivate && (
                          <Lock className="w-3 h-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        )}
                      </div>
                      <div className="text-xs text-stone-500 dark:text-stone-400 truncate">
                        {item.subtitle}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {item.shortcut && (
                      <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[11px] font-mono-code rounded border border-stone-200 dark:border-white/15 bg-white dark:bg-white/10 text-stone-500 dark:text-stone-300">
                        {item.shortcut}
                      </kbd>
                    )}
                    {item.url && <ArrowUpRight className="w-3.5 h-3.5 text-stone-400" />}
                  </div>
                </>
              )

              return (
                <div key={item.id}>
                  {showCategoryHeader && (
                    <div className="px-3 pt-2.5 pb-1 text-[10px] font-mono-code uppercase tracking-[0.1em] text-stone-400 dark:text-stone-500">
                      {item.category}
                    </div>
                  )}
                  {item.onSelect ? (
                    <button
                      ref={(el) => {
                        itemRefs.current[idx] = el
                      }}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={item.onSelect}
                      className={rowClass}
                    >
                      {content}
                    </button>
                  ) : (
                    <a
                      ref={(el) => {
                        itemRefs.current[idx] = el
                      }}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={onClose}
                      className={rowClass}
                    >
                      {content}
                    </a>
                  )}
                </div>
              )
            })
          )}
        </div>

        <div className="flex items-center justify-between px-4 py-2.5 text-[11px] text-stone-500 dark:text-stone-400 border-t border-stone-200/80 dark:border-white/10 bg-stone-50/50 dark:bg-black/20">
          <span className="inline-flex items-center gap-1.5">
            <CornerDownLeft className="w-3 h-3" /> Enter thực thi
          </span>
          <span>↑↓ di chuyển · Esc đóng</span>
        </div>
      </div>
    </div>
  )
}
