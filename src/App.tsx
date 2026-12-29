import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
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
  const [viewMode, setViewMode] = useState<ViewMode>(getInitialViewMode)
  const [toast, setToast] = useState<string | null>(null)
  const [activeShortcut, setActiveShortcut] = useState<string | null>(null)
  const toastTimerRef = useRef<number | null>(null)
  const shortcutTimerRef = useRef<number | null>(null)

  const isMac = useMemo(() => detectMac(), [])

  const showToast = useCallback((message: string) => {
    setToast(message)
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null)
    }, 2600)
  }, [])

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
      if (shortcutTimerRef.current) window.clearTimeout(shortcutTimerRef.current)
    }
  }, [])

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev
      document.documentElement.classList.toggle('dark', next)
      try {
        localStorage.setItem('portal-theme', next ? 'dark' : 'light')
      } catch {
        // Ignore storage errors
      }
      const meta = document.querySelector('meta[name="theme-color"]')
      if (meta) meta.setAttribute('content', next ? '#121211' : '#f7f6f2')
      return next
    })
  }, [])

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
        onToggleTheme={toggleTheme}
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
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 rounded-full border border-stone-200/80 dark:border-stone-700 bg-[#191919] dark:bg-stone-100 px-4 py-2 text-xs font-medium text-white dark:text-[#191919] shadow-xl animate-toast-in"
        >
          {toast}
        </div>
      )}
    </>
  )
}
