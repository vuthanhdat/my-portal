import { useCallback, useEffect, useState } from 'react'
import type { ChibiStickerKind } from '../components/widgets/ChibiArtwork'

export type StickyNoteColor = 'butter' | 'sakura' | 'matcha' | 'sky' | 'washi'

export interface StickyNoteItem {
  id: string
  text: string
  color: StickyNoteColor
  /** Viewport percentage 2..86 */
  x: number
  /** Viewport percentage 10..80 */
  y: number
  minimized?: boolean
}

export interface ChibiStickerItem {
  id: string
  kind: ChibiStickerKind
  /** Viewport percentage 3..90 */
  x: number
  /** Viewport percentage 10..86 */
  y: number
  scale: number
  rotation: number
}

const STORAGE_NOTES = 'portal-sticky-notes'
const STORAGE_STICKERS = 'portal-chibi-stickers'
const STORAGE_VISIBLE = 'portal-desk-visible'

function uid(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v))
}

function loadJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function useDeskWidgets() {
  const [notes, setNotes] = useState<StickyNoteItem[]>(() =>
    loadJson<StickyNoteItem[]>(STORAGE_NOTES, []),
  )
  const [stickers, setStickers] = useState<ChibiStickerItem[]>(() =>
    loadJson<ChibiStickerItem[]>(STORAGE_STICKERS, []),
  )
  const [visible, setVisible] = useState<boolean>(() =>
    loadJson<boolean>(STORAGE_VISIBLE, true),
  )

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_NOTES, JSON.stringify(notes))
    } catch {
      // Ignore storage errors
    }
  }, [notes])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_STICKERS, JSON.stringify(stickers))
    } catch {
      // Ignore storage errors
    }
  }, [stickers])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_VISIBLE, JSON.stringify(visible))
    } catch {
      // Ignore storage errors
    }
  }, [visible])

  const addNote = useCallback((color: StickyNoteColor = 'butter') => {
    setVisible(true)
    setNotes((prev) => {
      if (prev.length >= 6) return prev
      const offset = (prev.length % 4) * 4
      return [
        ...prev,
        {
          id: uid('note'),
          text: '',
          color,
          x: clamp(72 - offset, 8, 78),
          y: clamp(16 + offset * 1.4, 12, 72),
          minimized: false,
        },
      ]
    })
  }, [])

  const updateNote = useCallback((id: string, patch: Partial<StickyNoteItem>) => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id
          ? {
              ...n,
              ...patch,
              x: patch.x !== undefined ? clamp(patch.x, 1, 86) : n.x,
              y: patch.y !== undefined ? clamp(patch.y, 8, 86) : n.y,
            }
          : n,
      ),
    )
  }, [])

  const removeNote = useCallback((id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id))
  }, [])

  const bringNoteToFront = useCallback((id: string) => {
    setNotes((prev) => {
      const target = prev.find((n) => n.id === id)
      if (!target || prev[prev.length - 1]?.id === id) return prev
      return [...prev.filter((n) => n.id !== id), target]
    })
  }, [])

  const addSticker = useCallback((kind: ChibiStickerKind) => {
    setVisible(true)
    setStickers((prev) => {
      if (prev.length >= 12) return prev
      const slots = [
        { x: 4, y: 18 },
        { x: 88, y: 20 },
        { x: 5, y: 72 },
        { x: 87, y: 72 },
        { x: 12, y: 46 },
        { x: 84, y: 46 },
      ]
      const base = slots[prev.length % slots.length]
      const jitterX = (Math.random() - 0.5) * 4
      const jitterY = (Math.random() - 0.5) * 6
      return [
        ...prev,
        {
          id: uid('st'),
          kind,
          x: clamp(base.x + jitterX, 2, 91),
          y: clamp(base.y + jitterY, 10, 86),
          scale: 1,
          rotation: Math.round((Math.random() - 0.5) * 14),
        },
      ]
    })
  }, [])

  const updateSticker = useCallback((id: string, patch: Partial<ChibiStickerItem>) => {
    setStickers((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              ...patch,
              x: patch.x !== undefined ? clamp(patch.x, 1, 92) : s.x,
              y: patch.y !== undefined ? clamp(patch.y, 8, 90) : s.y,
            }
          : s,
      ),
    )
  }, [])

  const removeSticker = useCallback((id: string) => {
    setStickers((prev) => prev.filter((s) => s.id !== id))
  }, [])

  const clearAll = useCallback(() => {
    setNotes([])
    setStickers([])
  }, [])

  return {
    notes,
    stickers,
    visible,
    totalCount: notes.length + stickers.length,
    setVisible,
    toggleVisible: () => setVisible((v) => !v),
    addNote,
    updateNote,
    removeNote,
    bringNoteToFront,
    addSticker,
    updateSticker,
    removeSticker,
    clearAll,
  }
}

export type DeskWidgetsController = ReturnType<typeof useDeskWidgets>
