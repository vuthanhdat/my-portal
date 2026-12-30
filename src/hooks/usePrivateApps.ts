import { useCallback, useEffect, useState } from 'react'
import { PORTAL_APPS, type PortalApp } from '../data/portal'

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

export function usePrivateApps(onNotify: (message: string) => void) {
  const [isPrivateUnlocked, setIsPrivateUnlocked] = useState(false)
  const [privateApps, setPrivateApps] = useState<PortalApp[]>([])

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

  const unlockPrivate = useCallback(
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
        onNotify('Đã mở khóa không gian riêng tư')
        return { ok: true }
      } catch {
        return { ok: false, error: 'Không kết nối được tới server.' }
      }
    },
    [onNotify],
  )

  const lockPrivate = useCallback(async () => {
    try {
      await fetch('/api/private-apps', {
        method: 'DELETE',
        credentials: 'same-origin',
      })
    } finally {
      setIsPrivateUnlocked(false)
      setPrivateApps([])
      onNotify('Đã khóa không gian riêng tư')
    }
  }, [onNotify])

  return {
    isPrivateUnlocked,
    privateApps,
    unlockPrivate,
    lockPrivate,
  }
}
