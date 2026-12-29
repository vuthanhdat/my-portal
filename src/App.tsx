import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { SCENE_THEMES, type SceneTheme } from './components/AmbientBackground'
import { CommandPalette } from './components/CommandPalette'
import { PrivateUnlockModal } from './components/PrivateUnlockModal'
import { EditorialView, type ViewMode } from './components/themes/EditorialView'
import { PORTAL_APPS, type PortalApp } from './data/portal'

function getGreeting(hour: number): string {
  if (hour < 12) return 'Chào buổi sáng'
  if (hour < 18) return 'Chào buổi chiều'
  return 'Chào buổi tối'
}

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

function getInitialViewMode(): ViewMode {
  if (typeof window === 'undefined') return 'bento'
  try {
    const saved = localStorage.getItem('portal-view-mode')
    return saved === 'index' ? 'index' : 'bento'
  } catch {
    return 'bento'
  }
}

function detectMac(): boolean {
  if (typeof navigator === 'undefined') return false
  return /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent)
}

interface ViewTransitionHandle {
  ready: Promise<void>
  finished: Promise<void>
  skipTransition: () => void
}

interface TransitionOrigin {
  x: number
  y: number
}

type ViewTransitionDocument = Document & {
  startViewTransition?: (updateCallback: () => void) => ViewTransitionHandle
}

function syncMetaThemeColor(scene: SceneTheme, isDark: boolean) {
  const meta = document.querySelector('meta[name="theme-color"]')
  if (!meta) return
  const sceneMeta = SCENE_THEMES.find((s) => s.id === scene) ?? SCENE_THEMES[0]
  meta.setAttribute('content', isDark ? sceneMeta.themeColorDark : sceneMeta.themeColorLight)
}

interface PrivateAppsResponse {
  unlocked?: boolean
  apps?: PortalApp[]
  error?: string
}

function assignPrivateShortcuts(apps: PortalApp[], startNumber: number): PortalApp[] {
  let nextNum = startNumber
  return apps.map((app) => {
    if (app.shortcut) return app
    const shortcut = nextNum <= 9 ? String(nextNum++) : ''
    return { ...app, shortcut }
  })
}

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [unlockModalOpen, setUnlockModalOpen] = useState(false)
  const [isPrivateUnlocked, setIsPrivateUnlocked] = useState(false)
  const [privateApps, setPrivateApps] = useState<PortalApp[]>([])
  const [now, setNow] = useState(() => new Date())
  const [isDark, setIsDark] = useState(getInitialDark)
  const [scene, setScene] = useState<SceneTheme>(getInitialScene)
  const [viewMode, setViewMode] = useState<ViewMode>(getInitialViewMode)
  const [toast, setToast] = useState<string | null>(null)
  const [activeShortcut, setActiveShortcut] = useState<string | null>(null)
  const toastTimerRef = useRef<number | null>(null)
  const shortcutTimerRef = useRef<number | null>(null)
  const activeVtRef = useRef<ViewTransitionHandle | null>(null)

  const isMac = useMemo(() => detectMac(), [])

  const runSmoothTransition = useCallback(
    (applyDomAndState: () => void, origin?: TransitionOrigin) => {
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

      document.documentElement.classList.add('vt-switching')
      const vt = doc.startViewTransition(() => {
        flushSync(() => {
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
              duration: 1100,
              easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
              pseudoElement: '::view-transition-new(root)',
            },
          )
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
            document.documentElement.classList.remove('vt-switching')
          }
        })
    },
    [],
  )

  const showToast = useCallback((message: string) => {
    setToast(message)
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null)
    }, 2600)
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-scene', scene)
  }, [scene])

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
      if (shortcutTimerRef.current) window.clearTimeout(shortcutTimerRef.current)
    }
  }, [])

  const toggleTheme = useCallback(
    (origin?: TransitionOrigin) => {
      const next = !document.documentElement.classList.contains('dark')
      runSmoothTransition(() => {
        document.documentElement.classList.toggle('dark', next)
        setIsDark(next)
        syncMetaThemeColor(scene, next)
      }, origin)
      try {
        localStorage.setItem('portal-theme', next ? 'dark' : 'light')
      } catch {
        // Ignore storage errors
      }
    },
    [scene, runSmoothTransition],
  )

  const handleCycleScene = useCallback(
    (origin?: TransitionOrigin) => {
      const currentAttr = document.documentElement.getAttribute('data-scene') || scene
      const idx = SCENE_THEMES.findIndex((s) => s.id === currentAttr)
      const nextMeta = SCENE_THEMES[(idx + 1) % SCENE_THEMES.length]
      const nextScene = nextMeta.id
      const nextDark = nextMeta.preferredDark

      runSmoothTransition(() => {
        document.documentElement.setAttribute('data-scene', nextScene)
        document.documentElement.classList.toggle('dark', nextDark)
        setScene(nextScene)
        setIsDark(nextDark)
        syncMetaThemeColor(nextScene, nextDark)
      }, origin)

      try {
        localStorage.setItem('portal-scene', nextScene)
        localStorage.setItem('portal-theme', nextDark ? 'dark' : 'light')
      } catch {
        // Ignore storage errors
      }
    },
    [scene, runSmoothTransition],
  )

  const handleChangeViewMode = useCallback((mode: ViewMode) => {
    setViewMode(mode)
    try {
      localStorage.setItem('portal-view-mode', mode)
    } catch {
      // Ignore storage errors
    }
  }, [])

  const handleCopyUrl = useCallback(
    (app: PortalApp) => {
      navigator.clipboard
        ?.writeText(app.url)
        .then(() => {
          showToast(`Đã sao chép địa chỉ ${app.name}`)
        })
        .catch(() => {
          showToast('Không thể sao chép liên kết')
        })
    },
    [showToast],
  )

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1_000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    let cancelled = false
    fetch('/api/private-apps', { credentials: 'same-origin' })
      .then((res) => (res.ok ? (res.json() as Promise<PrivateAppsResponse>) : null))
      .then((data) => {
        if (cancelled || !data) return
        if (data.unlocked && Array.isArray(data.apps)) {
          setIsPrivateUnlocked(true)
          setPrivateApps(assignPrivateShortcuts(data.apps, PORTAL_APPS.length + 1))
        }
      })
      .catch(() => {
        // Bỏ qua lỗi mạng khi kiểm tra phiên riêng tư ở lần tải đầu
      })

    return () => {
      cancelled = true
    }
  }, [])

  const handleUnlock = useCallback(
    async (password: string) => {
      try {
        const res = await fetch('/api/private-apps', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'same-origin',
          body: JSON.stringify({ password }),
        })
        const data = (await res.json().catch(() => ({}))) as PrivateAppsResponse

        if (!res.ok || !data.unlocked) {
          return { ok: false, error: data.error || 'Mật khẩu không đúng.' }
        }

        const apps = Array.isArray(data.apps) ? data.apps : []
        setIsPrivateUnlocked(true)
        setPrivateApps(assignPrivateShortcuts(apps, PORTAL_APPS.length + 1))
        showToast('Đã mở khóa không gian riêng tư')
        return { ok: true }
      } catch {
        return { ok: false, error: 'Không kết nối được tới server.' }
      }
    },
    [showToast],
  )

  const handleLock = useCallback(async () => {
    try {
      await fetch('/api/private-apps', {
        method: 'DELETE',
        credentials: 'same-origin',
      })
    } finally {
      setIsPrivateUnlocked(false)
      setPrivateApps([])
      showToast('Đã khóa không gian riêng tư')
    }
  }, [showToast])

  const allApps = useMemo(
    () => (isPrivateUnlocked ? [...PORTAL_APPS, ...privateApps] : PORTAL_APPS),
    [isPrivateUnlocked, privateApps],
  )

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setUnlockModalOpen(false)
        setPaletteOpen((prev) => !prev)
        return
      }

      if (paletteOpen || unlockModalOpen) return

      const target = e.target as HTMLElement | null
      const isTyping =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable
      if (isTyping || e.ctrlKey || e.metaKey || e.altKey) return

      const matched = allApps.find((app) => app.shortcut && app.shortcut === e.key)
      if (matched) {
        setActiveShortcut(matched.shortcut)
        if (shortcutTimerRef.current) window.clearTimeout(shortcutTimerRef.current)
        shortcutTimerRef.current = window.setTimeout(() => {
          setActiveShortcut(null)
        }, 320)
        window.open(matched.url, '_blank', 'noopener,noreferrer')
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [paletteOpen, unlockModalOpen, allApps])

  const greeting = useMemo(() => getGreeting(now.getHours()), [now])

  const dateLabel = useMemo(
    () =>
      new Intl.DateTimeFormat('vi-VN', {
        weekday: 'long',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      }).format(now),
    [now],
  )

  const timeLabel = useMemo(
    () =>
      new Intl.DateTimeFormat('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(now),
    [now],
  )

  return (
    <>
      <EditorialView
        onOpenPalette={() => setPaletteOpen(true)}
        greeting={greeting}
        dateLabel={dateLabel}
        timeLabel={timeLabel}
        privateApps={privateApps}
        isPrivateUnlocked={isPrivateUnlocked}
        onOpenUnlockModal={() => setUnlockModalOpen(true)}
        onLockPrivate={handleLock}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        scene={scene}
        onCycleScene={handleCycleScene}
        isMac={isMac}
        viewMode={viewMode}
        onChangeViewMode={handleChangeViewMode}
        onCopyUrl={handleCopyUrl}
        activeShortcut={activeShortcut}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        apps={allApps}
        isPrivateUnlocked={isPrivateUnlocked}
        onOpenUnlock={() => {
          setPaletteOpen(false)
          setUnlockModalOpen(true)
        }}
        onLockPrivate={() => {
          setPaletteOpen(false)
          void handleLock()
        }}
        isDark={isDark}
        onToggleTheme={() => toggleTheme()}
        onCycleScene={() => handleCycleScene()}
        viewMode={viewMode}
        onChangeViewMode={handleChangeViewMode}
      />

      <PrivateUnlockModal
        open={unlockModalOpen}
        onClose={() => setUnlockModalOpen(false)}
        onUnlock={handleUnlock}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 rounded-full border border-stone-200/80 dark:border-white/15 bg-[#191919]/95 dark:bg-stone-100/95 backdrop-blur-md px-4 py-2 text-xs font-medium text-white dark:text-[#191919] shadow-xl animate-toast-in"
        >
          {toast}
        </div>
      )}
    </>
  )
}
