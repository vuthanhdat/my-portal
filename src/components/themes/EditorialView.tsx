import { useEffect, useMemo, useState } from 'react'
import { Lock } from 'lucide-react'
import { PORTAL_APPS, type PortalApp } from '../../data/portal'
import { formatTwoDigits } from '../../lib/text'
import type { SceneTheme, TransitionOrigin, ViewMode } from '../../lib/themes'
import { AmbientBackground } from '../AmbientBackground'
import { BentoAppCard, IndexAppRow } from '../portal/AppCard'
import { HeroSection } from '../portal/HeroSection'
import { JapaneseDictBar } from '../portal/JapaneseDictBar'
import { PortalFooter } from '../portal/PortalFooter'
import { TopBar } from '../portal/TopBar'
import { WorkspaceToolbar } from '../portal/WorkspaceToolbar'

interface EditorialViewProps {
  onOpenPalette: () => void
  onOpenCalendar: () => void
  greeting: string
  dateLabel: string
  timeLabel: string
  privateApps: PortalApp[]
  isPrivateUnlocked: boolean
  onOpenUnlockModal: () => void
  onLockPrivate: () => void
  isDark: boolean
  onToggleTheme: (origin?: TransitionOrigin) => void
  scene: SceneTheme
  defaultScene: SceneTheme | null
  savingDefaultScene: boolean
  onCycleScene: (origin?: TransitionOrigin) => void
  onSelectScene: (scene: SceneTheme, origin?: TransitionOrigin) => void
  onSetDefaultScene: (scene: SceneTheme) => void
  isMac: boolean
  viewMode: ViewMode
  onChangeViewMode: (mode: ViewMode) => void
  onCopyUrl: (app: PortalApp) => void
  activeShortcut: string | null
  zenMode: boolean
}

function getBentoSpan(index: number, total: number, invertPattern = false): string {
  if (total === 1) return 'md:col-span-12'
  if (total === 2) return 'md:col-span-6'
  if (total === 3) return index === 0 ? 'md:col-span-12' : 'md:col-span-6'
  const standard = ['md:col-span-7', 'md:col-span-5', 'md:col-span-5', 'md:col-span-7']
  const inverted = ['md:col-span-5', 'md:col-span-7', 'md:col-span-7', 'md:col-span-5']
  return (invertPattern ? inverted : standard)[index % 4]
}

function AppCollection({
  apps,
  sourceApps,
  numberOffset,
  invertPattern,
  viewMode,
  isDark,
  onCopyUrl,
  activeShortcut,
}: {
  apps: PortalApp[]
  sourceApps: PortalApp[]
  numberOffset: number
  invertPattern: boolean
  viewMode: ViewMode
  isDark: boolean
  onCopyUrl: (app: PortalApp) => void
  activeShortcut: string | null
}) {
  if (viewMode === 'index') {
    return (
      <div className="space-y-2.5">
        {apps.map((app, index) => (
          <IndexAppRow
            key={app.id}
            app={app}
            displayNumber={numberOffset + sourceApps.indexOf(app) + 1}
            animOrder={index}
            onCopyUrl={onCopyUrl}
            isPressed={Boolean(app.shortcut && activeShortcut === app.shortcut)}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
      {apps.map((app, index) => (
        <BentoAppCard
          key={app.id}
          app={app}
          displayNumber={numberOffset + sourceApps.indexOf(app) + 1}
          animOrder={index}
          colSpanClass={getBentoSpan(index, apps.length, invertPattern)}
          isDark={isDark}
          onCopyUrl={onCopyUrl}
          isPressed={Boolean(app.shortcut && activeShortcut === app.shortcut)}
        />
      ))}
    </div>
  )
}

export function EditorialView({
  onOpenPalette,
  onOpenCalendar,
  greeting,
  dateLabel,
  timeLabel,
  privateApps,
  isPrivateUnlocked,
  onOpenUnlockModal,
  onLockPrivate,
  isDark,
  onToggleTheme,
  scene,
  defaultScene,
  savingDefaultScene,
  onCycleScene,
  onSelectScene,
  onSetDefaultScene,
  isMac,
  viewMode,
  onChangeViewMode,
  onCopyUrl,
  activeShortcut,
  zenMode,
}: EditorialViewProps) {
  const [selectedPillar, setSelectedPillar] = useState<string>('ALL')

  const publicPillars = useMemo(
    () => Array.from(new Set(PORTAL_APPS.map((a) => a.pillar))),
    [],
  )

  const allPillars = useMemo(() => {
    const source = isPrivateUnlocked ? [...PORTAL_APPS, ...privateApps] : PORTAL_APPS
    return Array.from(new Set(source.map((a) => a.pillar)))
  }, [isPrivateUnlocked, privateApps])

  useEffect(() => {
    if (
      selectedPillar !== 'ALL' &&
      selectedPillar !== '__PRIVATE__' &&
      !allPillars.includes(selectedPillar)
    ) {
      setSelectedPillar('ALL')
    }
    if (!isPrivateUnlocked && selectedPillar === '__PRIVATE__') {
      setSelectedPillar('ALL')
    }
  }, [isPrivateUnlocked, allPillars, selectedPillar])

  const filteredPublicApps = useMemo(() => {
    if (selectedPillar === '__PRIVATE__') return []
    if (selectedPillar === 'ALL') return PORTAL_APPS
    return PORTAL_APPS.filter((a) => a.pillar === selectedPillar)
  }, [selectedPillar])

  const filteredPrivateApps = useMemo(() => {
    if (!isPrivateUnlocked) return []
    if (selectedPillar === 'ALL' || selectedPillar === '__PRIVATE__') return privateApps
    return privateApps.filter((a) => a.pillar === selectedPillar)
  }, [isPrivateUnlocked, privateApps, selectedPillar])

  const totalShortcutCount = Math.min(
    9,
    PORTAL_APPS.length + (isPrivateUnlocked ? privateApps.length : 0),
  )

  const showPrivateSection =
    isPrivateUnlocked &&
    (filteredPrivateApps.length > 0 ||
      selectedPillar === 'ALL' ||
      selectedPillar === '__PRIVATE__')

  return (
    <div className="min-h-dvh relative text-[#2c2b28] dark:text-[#dfdeda] selection:bg-emerald-500/20 selection:text-[#191919] dark:selection:text-white">
      <AmbientBackground scene={scene} isDark={isDark} />

      <div
        className={`relative z-10 max-w-5xl mx-auto px-3.5 sm:px-8 pt-3 sm:pt-6 pb-28 sm:pb-14 transition-opacity duration-500 ${
          zenMode ? 'opacity-0 pointer-events-none select-none' : 'opacity-100'
        }`}
      >
        <TopBar
          dateLabel={dateLabel}
          timeLabel={timeLabel}
          isPrivateUnlocked={isPrivateUnlocked}
          onLockPrivate={onLockPrivate}
          onOpenPalette={onOpenPalette}
          onOpenCalendar={onOpenCalendar}
          scene={scene}
          defaultScene={defaultScene}
          savingDefaultScene={savingDefaultScene}
          onCycleScene={onCycleScene}
          onSelectScene={onSelectScene}
          onSetDefaultScene={onSetDefaultScene}
          isDark={isDark}
          onToggleTheme={onToggleTheme}
          isMac={isMac}
        />

        <HeroSection
          greeting={greeting}
          isPrivateUnlocked={isPrivateUnlocked}
          privateApps={privateApps}
          pillarsLabel={(isPrivateUnlocked ? allPillars : publicPillars).join(' · ')}
          totalShortcutCount={totalShortcutCount}
          activeShortcut={activeShortcut}
        />

        <JapaneseDictBar />

        <WorkspaceToolbar
          pillars={allPillars}
          selectedPillar={selectedPillar}
          onSelectPillar={setSelectedPillar}
          isPrivateUnlocked={isPrivateUnlocked}
          viewMode={viewMode}
          onChangeViewMode={onChangeViewMode}
        />

        {filteredPublicApps.length > 0 && (
          <section className="py-6 sm:py-7">
            <div className="flex items-baseline justify-between mb-5">
              <h2 className="font-serif-editorial text-2xl sm:text-[27px] font-medium tracking-[-0.02em] text-[#191919] dark:text-stone-100">
                Bàn làm việc số
              </h2>
              <span className="font-mono-code text-xs text-stone-500 dark:text-stone-400">
                {formatTwoDigits(filteredPublicApps.length)} ứng dụng
              </span>
            </div>

            <AppCollection
              apps={filteredPublicApps}
              sourceApps={PORTAL_APPS}
              numberOffset={0}
              invertPattern={false}
              viewMode={viewMode}
              isDark={isDark}
              onCopyUrl={onCopyUrl}
              activeShortcut={activeShortcut}
            />
          </section>
        )}

        {showPrivateSection && (
          <section
            className={`py-7 sm:py-8 ${
              filteredPublicApps.length > 0
                ? 'border-t border-dashed border-stone-300/60 dark:border-white/12'
                : ''
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="font-serif-editorial text-2xl sm:text-[27px] font-medium tracking-[-0.02em] text-[#191919] dark:text-stone-100">
                    Không gian riêng tư
                  </h2>
                  <span className="scene-plaque inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10.5px] font-medium text-[#5c5a55] dark:text-stone-300">
                    <Lock className="w-2.5 h-2.5" />
                    Chỉ mình bạn thấy
                  </span>
                </div>
                <p className="text-xs text-[#6b6965] dark:text-stone-400 mt-1">
                  Các công cụ vận hành cá nhân &amp; hạ tầng được tải bảo mật từ server
                </p>
              </div>

              <button
                type="button"
                onClick={onLockPrivate}
                className="scene-card inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium text-[#575551] dark:text-stone-300 hover:text-[#191919] dark:hover:text-stone-100 transition-colors cursor-pointer"
              >
                <Lock className="w-3 h-3" />
                <span>Khóa lại</span>
              </button>
            </div>

            {privateApps.length === 0 ? (
              <div className="scene-plaque rounded-2xl border border-dashed p-6 text-center text-xs text-[#6b6965] dark:text-stone-400">
                Đã mở khóa nhưng hiện chưa có ứng dụng riêng tư nào được cấu hình.
              </div>
            ) : (
              <AppCollection
                apps={filteredPrivateApps}
                sourceApps={privateApps}
                numberOffset={PORTAL_APPS.length}
                invertPattern
                viewMode={viewMode}
                isDark={isDark}
                onCopyUrl={onCopyUrl}
                activeShortcut={activeShortcut}
              />
            )}
          </section>
        )}

        <PortalFooter
          isPrivateUnlocked={isPrivateUnlocked}
          onOpenUnlockModal={onOpenUnlockModal}
          onLockPrivate={onLockPrivate}
          totalShortcutCount={totalShortcutCount}
          isMac={isMac}
        />
      </div>
    </div>
  )
}
