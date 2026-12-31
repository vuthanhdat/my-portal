import { useRef, useState } from 'react'
import { GripHorizontal, Maximize2, Minimize2, RotateCcw, RotateCw, Trash2, X } from 'lucide-react'
import type {
  ChibiStickerItem,
  DeskWidgetsController,
  StickyNoteColor,
  StickyNoteItem,
} from '../../hooks/useDeskWidgets'
import { ChibiArtwork } from './ChibiArtwork'

const NOTE_PALETTE: Record<
  StickyNoteColor,
  { bg: string; border: string; tape: string; dot: string }
> = {
  butter: {
    bg: 'bg-[#fef9c3]/95 dark:bg-[#3a3318]/92',
    border: 'border-amber-300/80 dark:border-amber-600/45',
    tape: 'bg-amber-400/45 dark:bg-amber-400/30',
    dot: 'bg-amber-300',
  },
  sakura: {
    bg: 'bg-[#ffe4e6]/95 dark:bg-[#3a1c28]/92',
    border: 'border-rose-300/80 dark:border-rose-500/45',
    tape: 'bg-rose-400/40 dark:bg-rose-400/30',
    dot: 'bg-rose-300',
  },
  matcha: {
    bg: 'bg-[#dcfce7]/95 dark:bg-[#163324]/92',
    border: 'border-emerald-300/80 dark:border-emerald-500/45',
    tape: 'bg-emerald-400/40 dark:bg-emerald-400/30',
    dot: 'bg-emerald-300',
  },
  sky: {
    bg: 'bg-[#e0f2fe]/95 dark:bg-[#162b3d]/92',
    border: 'border-sky-300/80 dark:border-sky-500/45',
    tape: 'bg-sky-400/40 dark:bg-sky-400/30',
    dot: 'bg-sky-300',
  },
  washi: {
    bg: 'bg-[#faf8f3]/95 dark:bg-[#262523]/92',
    border: 'border-stone-300/90 dark:border-stone-600/55',
    tape: 'bg-stone-400/35 dark:bg-stone-400/25',
    dot: 'bg-stone-300',
  },
}

const NOTE_COLORS: StickyNoteColor[] = ['butter', 'sakura', 'matcha', 'sky', 'washi']

function FloatingStickyNote({
  note,
  onUpdate,
  onRemove,
  onFocus,
}: {
  note: StickyNoteItem
  onUpdate: (patch: Partial<StickyNoteItem>) => void
  onRemove: () => void
  onFocus: () => void
}) {
  const [dragging, setDragging] = useState(false)
  const palette = NOTE_PALETTE[note.color] ?? NOTE_PALETTE.butter

  const startDrag = (e: React.PointerEvent) => {
    e.preventDefault()
    onFocus()
    setDragging(true)
    const startClientX = e.clientX
    const startClientY = e.clientY
    const startX = note.x
    const startY = note.y

    const onMove = (ev: PointerEvent) => {
      const dxPct = ((ev.clientX - startClientX) / Math.max(320, window.innerWidth)) * 100
      const dyPct = ((ev.clientY - startClientY) / Math.max(320, window.innerHeight)) * 100
      onUpdate({ x: startX + dxPct, y: startY + dyPct })
    }

    const onUp = () => {
      setDragging(false)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
  }

  return (
    <div
      onMouseDown={onFocus}
      style={{
        left: `${note.x}%`,
        top: `${note.y}%`,
      }}
      className={`pointer-events-auto fixed group rounded-2xl border backdrop-blur-md shadow-[0_12px_30px_-12px_rgba(0,0,0,0.22)] dark:shadow-[0_14px_34px_-10px_rgba(0,0,0,0.6)] transition-shadow ${
        palette.bg
      } ${palette.border} ${
        dragging ? 'shadow-2xl scale-[1.015] cursor-grabbing' : ''
      } ${note.minimized ? 'w-44' : 'w-56 sm:w-60'}`}
    >
      {/* Cute Japanese Washi Tape drag handle */}
      <div
        onPointerDown={startDrag}
        title="Kéo để di chuyển giấy nhớ"
        className="flex items-center justify-between gap-2 px-2.5 pt-2 pb-1.5 cursor-grab active:cursor-grabbing select-none"
      >
        <div className="flex items-center gap-1">
          <GripHorizontal className="w-3.5 h-3.5 text-stone-500/70 dark:text-stone-400/70" />
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
            {NOTE_COLORS.map((c) => (
              <button
                key={c}
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => onUpdate({ color: c })}
                aria-label={`Đổi màu ${c}`}
                className={`w-2.5 h-2.5 rounded-full border border-black/15 cursor-pointer transition-transform ${
                  NOTE_PALETTE[c].dot
                } ${note.color === c ? 'scale-125 ring-1 ring-black/30 dark:ring-white/50' : ''}`}
              />
            ))}
          </div>
        </div>

        <span
          className={`pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-3.5 rounded-xs ${palette.tape}`}
        />

        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => onUpdate({ minimized: !note.minimized })}
            title={note.minimized ? 'Mở rộng' : 'Thu gọn'}
            aria-label={note.minimized ? 'Mở rộng' : 'Thu gọn'}
            className="p-1 rounded-md text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-100 transition-colors cursor-pointer"
          >
            {note.minimized ? (
              <Maximize2 className="w-3 h-3" />
            ) : (
              <Minimize2 className="w-3 h-3" />
            )}
          </button>
          <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={onRemove}
            title="Xóa giấy nhớ"
            aria-label="Xóa giấy nhớ"
            className="p-1 rounded-md text-stone-500 hover:text-rose-600 dark:text-stone-400 dark:hover:text-rose-400 transition-colors cursor-pointer"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      </div>

      {note.minimized ? (
        <div className="px-3 pb-2.5 text-xs text-stone-700 dark:text-stone-200 truncate">
          {note.text.trim() || 'Giấy nhớ trống…'}
        </div>
      ) : (
        <textarea
          value={note.text}
          onChange={(e) => onUpdate({ text: e.target.value })}
          placeholder="Ghi chú nhanh…"
          rows={4}
          className="w-full resize-y min-h-[88px] max-h-60 bg-transparent px-3 pb-3 text-[16px] sm:text-[12.5px] leading-relaxed text-[#2c2b28] dark:text-stone-100 placeholder:text-stone-500/60 dark:placeholder:text-stone-400/50 outline-none"
        />
      )}
    </div>
  )
}

function FloatingChibiSticker({
  sticker,
  onUpdate,
  onRemove,
}: {
  sticker: ChibiStickerItem
  onUpdate: (patch: Partial<ChibiStickerItem>) => void
  onRemove: () => void
}) {
  const [dragging, setDragging] = useState(false)
  const [selected, setSelected] = useState(false)
  const movedRef = useRef(false)

  const startDrag = (e: React.PointerEvent) => {
    e.preventDefault()
    setDragging(true)
    movedRef.current = false
    const startClientX = e.clientX
    const startClientY = e.clientY
    const startX = sticker.x
    const startY = sticker.y

    const onMove = (ev: PointerEvent) => {
      if (Math.hypot(ev.clientX - startClientX, ev.clientY - startClientY) > 4) {
        movedRef.current = true
      }
      const dxPct = ((ev.clientX - startClientX) / Math.max(320, window.innerWidth)) * 100
      const dyPct = ((ev.clientY - startClientY) / Math.max(320, window.innerHeight)) * 100
      onUpdate({ x: startX + dxPct, y: startY + dyPct })
    }

    const onUp = () => {
      setDragging(false)
      if (!movedRef.current) {
        setSelected((s) => !s)
      }
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
  }

  const cycleScale = () => {
    const next = sticker.scale < 0.9 ? 1 : sticker.scale < 1.2 ? 1.32 : 0.78
    onUpdate({ scale: next })
  }

  return (
    <div
      style={{
        left: `${sticker.x}%`,
        top: `${sticker.y}%`,
      }}
      onMouseLeave={() => setSelected(false)}
      className="pointer-events-auto fixed group select-none"
    >
      <div
        onPointerDown={startDrag}
        title="Kéo để dán lại vị trí · Bấm để chỉnh"
        style={{
          transform: `rotate(${sticker.rotation}deg) scale(${sticker.scale})`,
        }}
        className={`transition-transform duration-150 ${
          dragging ? 'cursor-grabbing scale-105' : 'cursor-grab hover:scale-105'
        }`}
      >
        <ChibiArtwork kind={sticker.kind} className="w-16 h-16 sm:w-20 sm:h-20" />
      </div>

      {/* Mini floating toolbar on hover or tap */}
      <div
        className={`absolute left-1/2 -translate-x-1/2 -bottom-8 flex items-center gap-0.5 rounded-full border border-stone-200/90 dark:border-white/15 bg-white/95 dark:bg-[#161822]/95 backdrop-blur-md px-1.5 py-0.5 shadow-lg transition-opacity ${
          selected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`}
      >
        <button
          type="button"
          onClick={() => onUpdate({ rotation: sticker.rotation - 10 })}
          title="Xoay trái"
          aria-label="Xoay trái"
          className="p-1 text-stone-500 hover:text-stone-900 dark:text-stone-300 dark:hover:text-white cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
        </button>
        <button
          type="button"
          onClick={() => onUpdate({ rotation: sticker.rotation + 10 })}
          title="Xoay phải"
          aria-label="Xoay phải"
          className="p-1 text-stone-500 hover:text-stone-900 dark:text-stone-300 dark:hover:text-white cursor-pointer"
        >
          <RotateCw className="w-3 h-3" />
        </button>
        <button
          type="button"
          onClick={cycleScale}
          title="Đổi kích thước"
          aria-label="Đổi kích thước"
          className="px-1.5 py-0.5 font-mono-code text-[10px] font-semibold text-stone-600 hover:text-stone-900 dark:text-stone-300 dark:hover:text-white cursor-pointer"
        >
          {sticker.scale < 0.9 ? 'S' : sticker.scale > 1.15 ? 'L' : 'M'}
        </button>
        <button
          type="button"
          onClick={onRemove}
          title="Gỡ sticker"
          aria-label="Gỡ sticker"
          className="p-1 text-stone-500 hover:text-rose-600 dark:text-stone-300 dark:hover:text-rose-400 cursor-pointer"
        >
          <Trash2 className="w-3 h-3" />
        </button>
      </div>
    </div>
  )
}

export function DeskWidgetsLayer({ desk }: { desk: DeskWidgetsController }) {
  if (!desk.visible || desk.totalCount === 0) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
      {desk.stickers.map((sticker) => (
        <FloatingChibiSticker
          key={sticker.id}
          sticker={sticker}
          onUpdate={(patch) => desk.updateSticker(sticker.id, patch)}
          onRemove={() => desk.removeSticker(sticker.id)}
        />
      ))}

      {desk.notes.map((note) => (
        <FloatingStickyNote
          key={note.id}
          note={note}
          onUpdate={(patch) => desk.updateNote(note.id, patch)}
          onRemove={() => desk.removeNote(note.id)}
          onFocus={() => desk.bringNoteToFront(note.id)}
        />
      ))}
    </div>
  )
}
