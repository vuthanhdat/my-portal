import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { CommandPalette } from './components/CommandPalette'
import { PrivateUnlockModal } from './components/PrivateUnlockModal'
import { ThemeRippleOverlay } from './components/ThemeRippleOverlay'
import { EditorialView } from './components/themes/EditorialView'
import { DeskDock } from './components/widgets/DeskDock'
import { DeskWidgetsLayer } from './components/widgets/DeskWidgetsLayer'
import { OmikujiModal } from './components/widgets/OmikujiModal'
import { PORTAL_APPS, type PortalApp } from './data/portal'
import { useClock } from './hooks/useClock'
import { useDeskWidgets } from './hooks/useDeskWidgets'
import { useFocusStudio } from './hooks/useFocusStudio'
import { useOmikuji } from './hooks/useOmikuji'
import { usePrivateApps } from './hooks/usePrivateApps'
import { useThemeTransition } from './hooks/useThemeTransition'
import { useToast } from './hooks/useToast'
import { getSceneMeta, type SceneTheme, type ViewMode } from './lib/themes'

function getInitialViewMode(): ViewMode {
  if (typeof window === 'undefined') return 'bento'
  try {
    return localStorage.getItem('portal-view-mode') === 'index' ? 'index' : 'bento'
  } catch {
    return 'bento'
  }
}

function detectMac(): boolean {
  if (typeof navigator === 'undefined') return false
  return /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent)
}

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [unlockModalOpen, setUnlockModalOpen] = useState(false)
  const [focusStudioOpen, setFocusStudioOpen] = useState(false)
  const [widgetsMenuOpen, setWidgetsMenuOpen] = useState(false)
  const [omikujiOpen, setOmikujiOpen] = useState(false)
  const [viewMode, setViewMode] = useState<ViewMode>(getInitialViewMode)
  const [activeShortcut, setActiveShortcut] = useState<string | null>(null)
  const shortcutTimerRef = useRef<number | null>(null)

  const isMac = useMemo(() => detectMac(), [])
  const { greeting, dateLabel, timeLabel } = useClock()
  const { toast, showToast } = useToast()
  const { isPrivateUnlocked, privateApps, unlockPrivate, lockPrivate } =
    usePrivateApps(showToast)
  const {
    isDark,
    scene,
    defaultScene,
    savingDefault,
    rippleRgb,
    toggleTheme,
    cycleScene,
    selectScene,
    saveDefaultScene,
  } = useThemeTransition()
  const focusStudio = useFocusStudio(scene, showToast)
  const deskWidgets = useDeskWidgets()
  const omikuji = useOmikuji()

  const handleSetDefaultScene = useCallback(
    async (targetScene: SceneTheme) => {
      const result = await saveDefaultScene(targetScene)
      if (result.ok) {
        const label = getSceneMeta(targetScene).label
        showToast(`Đã đặt "${label}" làm theme mặc định cho mọi người`)
      } else {
        showToast(result.error || 'Không thể đặt theme mặc định')
      }
    },
    [saveDefaultScene, showToast],
  )

  useEffect(() => {
    return () => {
      if (shortcutTimerRef.current) window.clearTimeout(shortcutTimerRef.current)
    }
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
        .then(() => showToast(`Đã sao chép địa chỉ ${app.name}`))
        .catch(() => showToast('Không thể sao chép liên kết'))
    },
    [showToast],
  )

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
        shortcutTimerRef.current = window.setTimeout(() => setActiveShortcut(null), 320)
        window.open(matched.url, '_blank', 'noopener,noreferrer')
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [paletteOpen, unlockModalOpen, allApps])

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
        onLockPrivate={lockPrivate}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        scene={scene}
        defaultScene={defaultScene}
        savingDefaultScene={savingDefault}
        onCycleScene={cycleScene}
        onSelectScene={selectScene}
        onSetDefaultScene={handleSetDefaultScene}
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
          void lockPrivate()
        }}
        isDark={isDark}
        onToggleTheme={() => toggleTheme()}
        onCycleScene={() => cycleScene()}
        onOpenFocusStudio={() => {
          setPaletteOpen(false)
          setFocusStudioOpen(true)
        }}
        onOpenWidgetsMenu={() => {
          setPaletteOpen(false)
          setWidgetsMenuOpen(true)
        }}
        onOpenOmikuji={() => {
          setPaletteOpen(false)
          setOmikujiOpen(true)
        }}
        viewMode={viewMode}
        onChangeViewMode={handleChangeViewMode}
      />

      <PrivateUnlockModal
        open={unlockModalOpen}
        onClose={() => setUnlockModalOpen(false)}
        onUnlock={unlockPrivate}
      />

      <DeskWidgetsLayer desk={deskWidgets} />

      <DeskDock
        deskWidgets={deskWidgets}
        widgetsMenuOpen={widgetsMenuOpen}
        onWidgetsMenuOpenChange={setWidgetsMenuOpen}
        focusStudio={focusStudio}
        focusStudioOpen={focusStudioOpen}
        onFocusStudioOpenChange={setFocusStudioOpen}
        omikuji={omikuji}
        onOpenOmikuji={() => setOmikujiOpen(true)}
      />

      <OmikujiModal
        open={omikujiOpen}
        onClose={() => setOmikujiOpen(false)}
        omikuji={omikuji}
        isPrivateUnlocked={isPrivateUnlocked}
      />

      <ThemeRippleOverlay rgb={rippleRgb} />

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
