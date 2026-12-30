import { lazy, Suspense } from 'react'
import type { SceneTheme } from '../lib/themes'
import { SCENE_CONTAINER_STYLE } from './scenes/sceneData'

const CosmosScene = lazy(() =>
  import('./scenes/CosmosScene').then((m) => ({ default: m.CosmosScene })),
)
const SummerScene = lazy(() =>
  import('./scenes/NatureScenes').then((m) => ({ default: m.SummerScene })),
)
const SunsetScene = lazy(() =>
  import('./scenes/NatureScenes').then((m) => ({ default: m.SunsetScene })),
)
const SakuraScene = lazy(() =>
  import('./scenes/NatureScenes').then((m) => ({ default: m.SakuraScene })),
)
const AuroraScene = lazy(() =>
  import('./scenes/NightScenes').then((m) => ({ default: m.AuroraScene })),
)
const CyberScene = lazy(() =>
  import('./scenes/NightScenes').then((m) => ({ default: m.CyberScene })),
)
const RainScene = lazy(() =>
  import('./scenes/NightScenes').then((m) => ({ default: m.RainScene })),
)
const TetScene = lazy(() =>
  import('./scenes/FestiveScenes').then((m) => ({ default: m.TetScene })),
)
const TetNightScene = lazy(() =>
  import('./scenes/FestiveScenes').then((m) => ({ default: m.TetNightScene })),
)
const HanabiScene = lazy(() =>
  import('./scenes/FestiveScenes').then((m) => ({ default: m.HanabiScene })),
)
const FujiScene = lazy(() =>
  import('./scenes/JapanScenes').then((m) => ({ default: m.FujiScene })),
)
const KyotoScene = lazy(() =>
  import('./scenes/JapanScenes').then((m) => ({ default: m.KyotoScene })),
)
const AnimeSkyScene = lazy(() =>
  import('./scenes/JapanScenes').then((m) => ({ default: m.AnimeSkyScene })),
)
const MangaScene = lazy(() =>
  import('./scenes/JapanScenes').then((m) => ({ default: m.MangaScene })),
)
const SaturnHorizonScene = lazy(() =>
  import('./scenes/SaturnHorizonScene').then((m) => ({ default: m.SaturnHorizonScene })),
)

interface AmbientBackgroundProps {
  scene: SceneTheme
  isDark: boolean
}

export function AmbientBackground({ scene, isDark }: AmbientBackgroundProps) {
  if (scene === 'paper') {
    return (
      <div
        style={SCENE_CONTAINER_STYLE}
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute inset-0 editorial-paper-dots" />
        <div className="absolute inset-0 paper-grain" />
      </div>
    )
  }

  return (
    <Suspense fallback={null}>
      {scene === 'summer' ? (
        <SummerScene isDark={isDark} />
      ) : scene === 'sunset' ? (
        <SunsetScene isDark={isDark} />
      ) : scene === 'sakura' ? (
        <SakuraScene isDark={isDark} />
      ) : scene === 'aurora' ? (
        <AuroraScene isDark={isDark} />
      ) : scene === 'cyber' ? (
        <CyberScene isDark={isDark} />
      ) : scene === 'rain' ? (
        <RainScene isDark={isDark} />
      ) : scene === 'tet' ? (
        <TetScene isDark={isDark} />
      ) : scene === 'tet-night' ? (
        <TetNightScene isDark={isDark} />
      ) : scene === 'hanabi' ? (
        <HanabiScene isDark={isDark} />
      ) : scene === 'fuji' ? (
        <FujiScene isDark={isDark} />
      ) : scene === 'kyoto' ? (
        <KyotoScene isDark={isDark} />
      ) : scene === 'anime-sky' ? (
        <AnimeSkyScene isDark={isDark} />
      ) : scene === 'manga' ? (
        <MangaScene isDark={isDark} />
      ) : scene === 'saturn' ? (
        <SaturnHorizonScene isDark={isDark} />
      ) : (
        <CosmosScene isDark={isDark} />
      )}
    </Suspense>
  )
}
