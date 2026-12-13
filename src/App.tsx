import { useEffect, useMemo, useState } from 'react'
import { CommandPalette } from './components/CommandPalette'
import { EditorialView } from './components/themes/EditorialView'
import { PORTAL_APPS } from './data/portal'

function getGreeting(hour: number): string {
  if (hour < 12) return 'Chào buổi sáng'
  if (hour < 18) return 'Chào buổi chiều'
  return 'Chào buổi tối'
}

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30_000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((prev) => !prev)
        return
      }

      if (paletteOpen) return

      const target = e.target as HTMLElement | null
      const isTyping =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable
      if (isTyping || e.ctrlKey || e.metaKey || e.altKey) return

      const matched = PORTAL_APPS.find((app) => app.shortcut === e.key)
      if (matched) {
        window.open(matched.url, '_blank', 'noopener,noreferrer')
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [paletteOpen])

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
      />

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  )
}
