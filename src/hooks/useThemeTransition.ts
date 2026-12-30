import { useCallback, useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import {
  getSceneMeta,
  SCENE_THEMES,
  syncMetaThemeColor,
  type SceneTheme,
  type TransitionOrigin,
} from '../lib/themes'

interface ViewTransitionHandle {
  ready: Promise<void>
  finished: Promise<void>
  skipTransition: () => void
}

type ViewTransitionDocument = Document & {
  startViewTransition?: (updateCallback: () => void) => ViewTransitionHandle
}

const RIPPLE_RING_SPECS = [
  { pseudo: '::view-transition-new(theme-ripple-1)', delay: 0, duration: 2100, scaleFactor: 1.0, opacity: [0.9, 0.82, 0.55, 0] },
  { pseudo: '::view-transition-new(theme-ripple-2)', delay: 210, duration: 2250, scaleFactor: 0.96, opacity: [0, 0.78, 0.48, 0] },
  { pseudo: '::view-transition-new(theme-ripple-3)', delay: 430, duration: 2400, scaleFactor: 0.92, opacity: [0, 0.64, 0.36, 0] },
  { pseudo: '::view-transition-new(theme-ripple-4)', delay: 660, duration: 2550, scaleFactor: 0.86, opacity: [0, 0.5, 0.24, 0] },
  { pseudo: '::view-transition-new(theme-ripple-5)', delay: 900, duration: 2650, scaleFactor: 0.8, opacity: [0, 0.36, 0.14, 0] },
] as const

const RIPPLE_EASING = 'cubic-bezier(0.37, 0, 0.63, 1)'

function getInitialDark(): boolean {
  if (typeof window === 'undefined') return false
  return document.documentElement.classList.contains('dark')
}

function getInitialScene(): SceneTheme {
  if (typeof window === 'undefined') return 'paper'
  try {
    const saved = localStorage.getItem('portal-scene')
    if (SCENE_THEMES.some((t) => t.id === saved)) {
      return saved as SceneTheme
    }
  } catch {
    // Ignore storage errors
  }
  return 'paper'
}

export function useThemeTransition() {
  const [isDark, setIsDark] = useState(getInitialDark)
  const [scene, setScene] = useState<SceneTheme>(getInitialScene)
  const [defaultScene, setDefaultScene] = useState<SceneTheme | null>(null)
  const [savingDefault, setSavingDefault] = useState(false)
  const [rippleRgb, setRippleRgb] = useState<string | null>(null)
  const activeVtRef = useRef<ViewTransitionHandle | null>(null)
  const randomBagRef = useRef<SceneTheme[]>([])

  useEffect(() => {
    document.documentElement.setAttribute('data-scene', scene)
  }, [scene])

  useEffect(() => {
    let cancelled = false
    fetch('/api/default-theme', { credentials: 'same-origin' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { theme?: unknown } | null) => {
        if (cancelled || !data || typeof data.theme !== 'string') return
        if (!SCENE_THEMES.some((t) => t.id === data.theme)) return

        const serverDefault = data.theme as SceneTheme
        setDefaultScene(serverDefault)

        try {
          const savedScene = localStorage.getItem('portal-scene')
          const lastSeenDefault = localStorage.getItem('portal-default-seen')
          if (!savedScene || lastSeenDefault !== serverDefault) {
            const meta = getSceneMeta(serverDefault)
            const nextDark = meta.preferredDark
            document.documentElement.setAttribute('data-scene', serverDefault)
            document.documentElement.classList.toggle('dark', nextDark)
            setScene(serverDefault)
            setIsDark(nextDark)
            syncMetaThemeColor(serverDefault, nextDark)
            localStorage.setItem('portal-scene', serverDefault)
            localStorage.setItem('portal-theme', nextDark ? 'dark' : 'light')
            localStorage.setItem('portal-default-seen', serverDefault)
          }
        } catch {
          // Ignore storage errors
        }
      })
      .catch(() => {
        // Ignore network errors
      })

    return () => {
      cancelled = true
    }
  }, [])

  const runRippleTransition = useCallback(
    (
      applyDomAndState: () => void,
      origin?: TransitionOrigin,
      accentRgb = '148, 163, 184',
    ) => {
      const doc = document as ViewTransitionDocument
      if (!doc.startViewTransition) {
        applyDomAndState()
        return
      }

      if (activeVtRef.current) {
        try {
          activeVtRef.current.skipTransition()
        } catch {
          // Ignore if already finished
        }
      }

      const x = origin?.x ?? window.innerWidth - 120
      const y = origin?.y ?? 36
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      )

      const tx = x - 160
      const ty = y - 160
      const targetScale = endRadius / 112

      document.documentElement.classList.add('vt-switching')
      const vt = doc.startViewTransition(() => {
        flushSync(() => {
          setRippleRgb(accentRgb)
          applyDomAndState()
        })
      })
      activeVtRef.current = vt

      vt.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 2100,
              easing: RIPPLE_EASING,
              pseudoElement: '::view-transition-new(root)',
            },
          )

          for (const ring of RIPPLE_RING_SPECS) {
            document.documentElement.animate(
              {
                transform: [
                  `translate3d(${tx}px, ${ty}px, 0) scale(0.03)`,
                  `translate3d(${tx}px, ${ty}px, 0) scale(${(targetScale * ring.scaleFactor).toFixed(3)})`,
                ],
                opacity: [...ring.opacity],
              },
              {
                duration: ring.duration,
                delay: ring.delay,
                easing: RIPPLE_EASING,
                fill: 'both',
                pseudoElement: ring.pseudo,
              },
            )
          }
        })
        .catch(() => {
          // Ignore if skipped
        })

      vt.finished
        .catch(() => {
          // Ignore skipped transition rejection
        })
        .finally(() => {
          if (activeVtRef.current === vt) {
            activeVtRef.current = null
            setRippleRgb(null)
            document.documentElement.classList.remove('vt-switching')
          }
        })
    },
    [],
  )

  const toggleTheme = useCallback(
    (origin?: TransitionOrigin) => {
      const next = !document.documentElement.classList.contains('dark')
      const currentMeta = getSceneMeta(scene)
      runRippleTransition(
        () => {
          document.documentElement.classList.toggle('dark', next)
          setIsDark(next)
          syncMetaThemeColor(scene, next)
        },
        origin,
        currentMeta.rippleRgb,
      )
      try {
        localStorage.setItem('portal-theme', next ? 'dark' : 'light')
      } catch {
        // Ignore storage errors
      }
    },
    [scene, runRippleTransition],
  )

  const selectScene = useCallback(
    (nextScene: SceneTheme, origin?: TransitionOrigin) => {
      const nextMeta = getSceneMeta(nextScene)
      const nextDark = nextMeta.preferredDark

      runRippleTransition(
        () => {
          document.documentElement.setAttribute('data-scene', nextScene)
          document.documentElement.classList.toggle('dark', nextDark)
          setScene(nextScene)
          setIsDark(nextDark)
          syncMetaThemeColor(nextScene, nextDark)
        },
        origin,
        nextMeta.rippleRgb,
      )

      try {
        localStorage.setItem('portal-scene', nextScene)
        localStorage.setItem('portal-theme', nextDark ? 'dark' : 'light')
      } catch {
        // Ignore storage errors
      }
    },
    [runRippleTransition],
  )

  const cycleScene = useCallback(
    (origin?: TransitionOrigin) => {
      const currentAttr = (document.documentElement.getAttribute('data-scene') || scene) as SceneTheme
      let bag = randomBagRef.current.filter((id) => id !== currentAttr)
      if (bag.length === 0) {
        bag = SCENE_THEMES.map((s) => s.id).filter((id) => id !== currentAttr)
        for (let i = bag.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1))
          ;[bag[i], bag[j]] = [bag[j], bag[i]]
        }
      }
      const nextScene = bag.pop() ?? SCENE_THEMES[0].id
      randomBagRef.current = bag
      selectScene(nextScene, origin)
    },
    [scene, selectScene],
  )

  const saveDefaultScene = useCallback(
    async (targetScene: SceneTheme): Promise<{ ok: boolean; error?: string }> => {
      setSavingDefault(true)
      try {
        const res = await fetch('/api/default-theme', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'same-origin',
          body: JSON.stringify({ theme: targetScene }),
        })
        const data = (await res.json().catch(() => ({}))) as { error?: string }
        if (!res.ok) {
          return {
            ok: false,
            error: data.error || 'Không thể lưu theme mặc định.',
          }
        }
        setDefaultScene(targetScene)
        try {
          localStorage.setItem('portal-default-seen', targetScene)
        } catch {
          // Ignore storage errors
        }
        return { ok: true }
      } catch {
        return { ok: false, error: 'Lỗi kết nối khi lưu theme mặc định.' }
      } finally {
        setSavingDefault(false)
      }
    },
    [],
  )

  return {
    isDark,
    scene,
    defaultScene,
    savingDefault,
    rippleRgb,
    toggleTheme,
    cycleScene,
    selectScene,
    saveDefaultScene,
  }
}
