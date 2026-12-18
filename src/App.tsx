import { useCallback, useEffect, useMemo, useState } from 'react'
import { CommandPalette } from './components/CommandPalette'
import { PrivateUnlockModal } from './components/PrivateUnlockModal'
import { EditorialView } from './components/themes/EditorialView'
import { PORTAL_APPS, type PortalApp } from './data/portal'

function getGreeting(hour: number): string {
  if (hour < 12) return 'Chào buổi sáng'
  if (hour < 18) return 'Chào buổi chiều'
  return 'Chào buổi tối'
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

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30_000)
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

  const handleUnlock = useCallback(async (password: string) => {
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
      return { ok: true }
    } catch {
      return { ok: false, error: 'Không kết nối được tới server.' }
    }
  }, [])

  const handleLock = useCallback(async () => {
    try {
      await fetch('/api/private-apps', {
        method: 'DELETE',
        credentials: 'same-origin',
      })
    } finally {
      setIsPrivateUnlocked(false)
      setPrivateApps([])
    }
  }, [])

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
        month: 'long',
        year: 'numeric',
      }).format(now),
    [now],
  )

  return (
    <>
      <EditorialView
        onOpenPalette={() => setPaletteOpen(true)}
        greeting={greeting}
        dateLabel={dateLabel}
        privateApps={privateApps}
        isPrivateUnlocked={isPrivateUnlocked}
        onOpenUnlockModal={() => setUnlockModalOpen(true)}
        onLockPrivate={handleLock}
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
      />

      <PrivateUnlockModal
        open={unlockModalOpen}
        onClose={() => setUnlockModalOpen(false)}
        onUnlock={handleUnlock}
      />
    </>
  )
}
