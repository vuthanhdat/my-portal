import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  AmbientAudioEngine,
  EMPTY_SOUND_MIX,
  getThemePresetMix,
  SOUND_CHANNELS,
  type SoundChannelId,
  type SoundMix,
} from '../lib/ambientAudio'
import type { SceneTheme } from '../lib/themes'

export type PomodoroMode = 'focus' | 'short' | 'long'

export const POMODORO_DURATIONS: Record<PomodoroMode, number> = {
  focus: 25 * 60,
  short: 5 * 60,
  long: 15 * 60,
}

const STORAGE_KEY_MIX = 'portal-sound-mix'
const STORAGE_KEY_VOL = 'portal-sound-volume'

function getInitialMix(scene: SceneTheme): SoundMix {
  if (typeof window === 'undefined') return getThemePresetMix(scene)
  try {
    const raw = localStorage.getItem(STORAGE_KEY_MIX)
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SoundMix>
      const valid: SoundMix = { ...EMPTY_SOUND_MIX }
      let hasAny = false
      for (const ch of SOUND_CHANNELS) {
        const v = parsed[ch.id]
        if (typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= 1) {
          valid[ch.id] = v
          if (v > 0.01) hasAny = true
        }
      }
      if (hasAny) return valid
    }
  } catch {
    // Ignore storage errors
  }
  return getThemePresetMix(scene)
}

function getInitialMasterVolume(): number {
  if (typeof window === 'undefined') return 0.72
  try {
    const raw = Number(localStorage.getItem(STORAGE_KEY_VOL))
    if (Number.isFinite(raw) && raw >= 0 && raw <= 1) return raw
  } catch {
    // Ignore
  }
  return 0.72
}

export function formatCountdown(totalSeconds: number): string {
  const m = Math.floor(Math.max(0, totalSeconds) / 60)
  const s = Math.max(0, totalSeconds) % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export function useFocusStudio(scene: SceneTheme, onNotify: (msg: string) => void) {
  const engineRef = useRef<AmbientAudioEngine | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [masterVolume, setMasterVolumeState] = useState(getInitialMasterVolume)
  const [mix, setMix] = useState<SoundMix>(() => getInitialMix(scene))

  const [pomoMode, setPomoMode] = useState<PomodoroMode>('focus')
  const [pomoRunning, setPomoRunning] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(POMODORO_DURATIONS.focus)
  const [completedSessions, setCompletedSessions] = useState(0)
  const [autoMuteOnFinish, setAutoMuteOnFinish] = useState(true)

  const getEngine = useCallback(() => {
    if (!engineRef.current) {
      engineRef.current = new AmbientAudioEngine()
    }
    return engineRef.current
  }, [])

  useEffect(() => {
    return () => {
      engineRef.current?.dispose()
      engineRef.current = null
    }
  }, [])

  const activeChannelCount = useMemo(
    () => SOUND_CHANNELS.filter((ch) => (mix[ch.id] ?? 0) > 0.01).length,
    [mix],
  )

  useEffect(() => {
    if (!engineRef.current && !isPlaying) return
    getEngine().syncMix(mix, isPlaying, masterVolume)
  }, [mix, isPlaying, masterVolume, getEngine])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_MIX, JSON.stringify(mix))
    } catch {
      // Ignore
    }
  }, [mix])

  const setMasterVolume = useCallback((vol: number) => {
    const clamped = Math.max(0, Math.min(1, vol))
    setMasterVolumeState(clamped)
    try {
      localStorage.setItem(STORAGE_KEY_VOL, String(clamped))
    } catch {
      // Ignore
    }
  }, [])

  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => {
      if (!prev) {
        const hasAny = SOUND_CHANNELS.some((ch) => (mix[ch.id] ?? 0) > 0.01)
        if (!hasAny) {
          setMix(getThemePresetMix(scene))
        }
        return true
      }
      return false
    })
  }, [mix, scene])

  const setChannelVolume = useCallback((id: SoundChannelId, value: number) => {
    const clamped = Math.max(0, Math.min(1, value))
    setMix((prev) => ({ ...prev, [id]: clamped }))
    if (clamped > 0.01) {
      setIsPlaying(true)
    }
  }, [])

  const toggleChannel = useCallback((id: SoundChannelId) => {
    setMix((prev) => {
      const nextVal = prev[id] > 0.01 ? 0 : 0.55
      if (nextVal > 0) setIsPlaying(true)
      return { ...prev, [id]: nextVal }
    })
  }, [])

  const applyMixPreset = useCallback((preset: SoundMix) => {
    setMix(preset)
    setIsPlaying(true)
  }, [])

  const applyThemePreset = useCallback(() => {
    setMix(getThemePresetMix(scene))
    setIsPlaying(true)
  }, [scene])

  const clearMix = useCallback(() => {
    setMix({ ...EMPTY_SOUND_MIX })
    setIsPlaying(false)
  }, [])

  const playTestChime = useCallback(() => {
    getEngine().playChime()
  }, [getEngine])

  const changePomoMode = useCallback((mode: PomodoroMode) => {
    setPomoMode(mode)
    setPomoRunning(false)
    setSecondsLeft(POMODORO_DURATIONS[mode])
  }, [])

  const togglePomo = useCallback(() => {
    setPomoRunning((prev) => {
      if (!prev && secondsLeft <= 0) {
        setSecondsLeft(POMODORO_DURATIONS[pomoMode])
      }
      return !prev
    })
  }, [pomoMode, secondsLeft])

  const resetPomo = useCallback(() => {
    setPomoRunning(false)
    setSecondsLeft(POMODORO_DURATIONS[pomoMode])
  }, [pomoMode])

  useEffect(() => {
    if (!pomoRunning) return
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer)
          setPomoRunning(false)
          getEngine().playChime()
          if (autoMuteOnFinish) {
            setIsPlaying(false)
          }
          if (pomoMode === 'focus') {
            setCompletedSessions((c) => c + 1)
            onNotify('Hết phiên Tập trung! Nghỉ ngơi một chút nhé.')
          } else {
            onNotify('Hết giờ nghỉ! Sẵn sàng cho phiên tiếp theo.')
          }
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => window.clearInterval(timer)
  }, [pomoRunning, pomoMode, autoMuteOnFinish, getEngine, onNotify])

  return {
    isPlaying,
    activeChannelCount,
    masterVolume,
    mix,
    togglePlay,
    setMasterVolume,
    setChannelVolume,
    toggleChannel,
    applyMixPreset,
    applyThemePreset,
    clearMix,
    playTestChime,
    pomoMode,
    pomoRunning,
    secondsLeft,
    pomoProgress:
      1 - secondsLeft / Math.max(1, POMODORO_DURATIONS[pomoMode]),
    completedSessions,
    autoMuteOnFinish,
    setAutoMuteOnFinish,
    changePomoMode,
    togglePomo,
    resetPomo,
  }
}

export type FocusStudioController = ReturnType<typeof useFocusStudio>
