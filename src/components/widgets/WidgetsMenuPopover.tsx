import { useEffect, useRef } from 'react'
import { Eye, EyeOff, Plus, Sticker, Trash2 } from 'lucide-react'
import type { DeskWidgetsController, StickyNoteColor } from '../../hooks/useDeskWidgets'
import { CHIBI_STICKER_CATALOG, ChibiArtwork } from './ChibiArtwork'

interface WidgetsMenuPopoverProps {
  desk: DeskWidgetsController
  open: boolean
  onOpenChange: (open: boolean) => void
  placement?: 'top' | 'bottom'
}

const NOTE_COLOR_OPTIONS: { id: StickyNoteColor; label: string; dot: string }[] = [
  { id: 'butter', label: 'Vàng bơ', dot: 'bg-amber-300' },
  { id: 'sakura', label: 'Hồng Sakura', dot: 'bg-rose-300' },
  { id: 'matcha', label: 'Xanh Matcha', dot: 'bg-emerald-300' },
  { id: 'sky', label: 'Xanh trời', dot: 'bg-sky-300' },
  { id: 'washi', label: 'Giấy Washi', dot: 'bg-stone-300' },
]

export function WidgetsMenuPopover({
  desk,
  open,
  onOpenChange,
  placement = 'top',
}: WidgetsMenuPopoverProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        onOpenChange(false)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenChange(false)
    }
    window.addEventListener('mousedown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('mousedown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onOpenChange])

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => onOpenChange(!open)}
        title="Giấy nhớ & Sticker Chibi (lưu riêng trên máy bạn)"
        aria-label="Giấy nhớ & Sticker Chibi"
        aria-expanded={open}
        className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium transition-all cursor-pointer select-none ${
          desk.totalCount > 0 && desk.visible
            ? 'bg-amber-500/15 text-amber-900 dark:text-amber-200'
            : 'text-[#575551] dark:text-stone-300 hover:bg-stone-900/[0.06] dark:hover:bg-white/10 hover:text-[#191919] dark:hover:text-stone-100'
        }`}
      >
        <Sticker className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Ghi chú &amp; Sticker</span>
        {desk.totalCount > 0 && (
          <span className="font-mono-code text-[10.5px] tabular-nums opacity-80">
            ({desk.totalCount})
          </span>
        )}
      </button>

      {open && (
        <div
          className={`fixed left-3 right-3 bottom-20 max-h-[68dvh] overflow-y-auto sm:overflow-visible sm:max-h-none sm:left-auto sm:bottom-auto sm:absolute sm:right-0 ${
            placement === 'top' ? 'sm:bottom-full sm:mb-3' : 'sm:top-full sm:mt-2'
          } sm:w-[324px] rounded-2xl border border-stone-200/90 dark:border-white/15 bg-white/95 dark:bg-[#161822]/96 backdrop-blur-xl p-3 shadow-2xl z-40 animate-modal-in`}
        >
          {/* Section 1: Sticky Notes */}
          <div className="mb-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-stone-500 dark:text-stone-400">
                Giấy nhớ ({desk.notes.length}/6)
              </span>
              <span className="text-[10.5px] text-stone-400 dark:text-stone-500">
                Lưu trên trình duyệt
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={desk.notes.length >= 6}
                onClick={() => desk.addNote('butter')}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#191919] dark:bg-stone-100 text-white dark:text-[#191919] px-3 py-1.5 text-xs font-medium hover:opacity-90 disabled:opacity-40 transition-opacity cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Thêm giấy nhớ</span>
              </button>

              <div className="flex items-center gap-1 rounded-xl border border-stone-200/80 dark:border-white/10 bg-stone-50/80 dark:bg-white/5 px-2 py-1.5">
                {NOTE_COLOR_OPTIONS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    disabled={desk.notes.length >= 6}
                    onClick={() => desk.addNote(c.id)}
                    title={`Thêm giấy nhớ màu ${c.label}`}
                    aria-label={`Thêm giấy nhớ màu ${c.label}`}
                    className={`w-4 h-4 rounded-full border border-black/15 hover:scale-115 disabled:opacity-40 transition-transform cursor-pointer ${c.dot}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="my-2.5 border-t border-stone-200/70 dark:border-white/10" />

          {/* Section 2: Chibi Stickers */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-stone-500 dark:text-stone-400">
                Sticker Chibi ({desk.stickers.length}/12)
              </span>
              <span className="text-[10.5px] text-stone-400 dark:text-stone-500">
                Bấm để dán · Kéo tự do
              </span>
            </div>

            <div className="grid grid-cols-4 gap-1.5">
              {CHIBI_STICKER_CATALOG.map((item) => (
                <button
                  key={item.kind}
                  type="button"
                  disabled={desk.stickers.length >= 12}
                  onClick={() => desk.addSticker(item.kind)}
                  title={`Dán sticker ${item.label}`}
                  className="flex flex-col items-center justify-center gap-1 rounded-xl border border-stone-200/70 dark:border-white/10 bg-stone-50/70 dark:bg-white/4 p-1.5 hover:border-amber-400/70 dark:hover:border-amber-400/50 hover:bg-amber-50/60 dark:hover:bg-white/10 active:scale-95 disabled:opacity-40 transition-all cursor-pointer"
                >
                  <ChibiArtwork kind={item.kind} className="w-10 h-10" />
                  <span className="text-[10px] font-medium text-[#575551] dark:text-stone-300 truncate max-w-full">
                    {item.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Footer Controls */}
          {desk.totalCount > 0 && (
            <>
              <div className="my-2.5 border-t border-stone-200/70 dark:border-white/10" />
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={desk.toggleVisible}
                  className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium text-[#575551] dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
                >
                  {desk.visible ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5" />
                      <span>Tạm ẩn tất cả</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5" />
                      <span>Hiện lại ({desk.totalCount})</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={desk.clearAll}
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-stone-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Xóa hết</span>
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
}
