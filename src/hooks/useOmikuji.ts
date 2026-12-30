import { useCallback, useEffect, useState } from 'react'
import {
  drawRandomOmikuji,
  getLocalDateKey,
  type OmikujiFortune,
} from '../data/omikuji'

const STORAGE_KEY = 'portal-omikuji-daily'

function loadTodayFortune(): OmikujiFortune | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as OmikujiFortune
    if (parsed && parsed.dateKey === getLocalDateKey() && parsed.rankId) {
      return parsed
    }
  } catch {
    // Ignore storage errors
  }
  return null
}

export function useOmikuji() {
  const [fortune, setFortune] = useState<OmikujiFortune | null>(loadTodayFortune)

  useEffect(() => {
    try {
      if (fortune) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(fortune))
      } else {
        localStorage.removeItem(STORAGE_KEY)
      }
    } catch {
      // Ignore storage errors
    }
  }, [fortune])

  const drawFortune = useCallback(() => {
    const next = drawRandomOmikuji(getLocalDateKey())
    setFortune(next)
    return next
  }, [])

  const tieBadFortune = useCallback(() => {
    setFortune((prev) => (prev ? { ...prev, tied: true } : null))
  }, [])

  const resetForRedraw = useCallback(() => {
    setFortune(null)
  }, [])

  return {
    fortune,
    hasDrawnToday: Boolean(fortune),
    drawFortune,
    tieBadFortune,
    resetForRedraw,
  }
}

export type OmikujiController = ReturnType<typeof useOmikuji>
