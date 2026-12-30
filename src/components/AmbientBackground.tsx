import type { SceneTheme } from '../lib/themes'
import { CosmosScene } from './scenes/CosmosScene'
import { HanabiScene, TetNightScene, TetScene } from './scenes/FestiveScenes'
import { AnimeSkyScene, FujiScene, KyotoScene, MangaScene } from './scenes/JapanScenes'
import { PaperScene, SakuraScene, SummerScene, SunsetScene } from './scenes/NatureScenes'
import { AuroraScene, CyberScene, RainScene } from './scenes/NightScenes'
import { SaturnHorizonScene } from './scenes/SaturnHorizonScene'

interface AmbientBackgroundProps {
  scene: SceneTheme
  isDark: boolean
}

export function AmbientBackground({ scene, isDark }: AmbientBackgroundProps) {
  switch (scene) {
    case 'paper':
      return <PaperScene />
    case 'summer':
      return <SummerScene isDark={isDark} />
    case 'sunset':
      return <SunsetScene isDark={isDark} />
    case 'sakura':
      return <SakuraScene isDark={isDark} />
    case 'aurora':
      return <AuroraScene isDark={isDark} />
    case 'cyber':
      return <CyberScene isDark={isDark} />
    case 'rain':
      return <RainScene isDark={isDark} />
    case 'tet':
      return <TetScene isDark={isDark} />
    case 'tet-night':
      return <TetNightScene isDark={isDark} />
    case 'hanabi':
      return <HanabiScene isDark={isDark} />
    case 'fuji':
      return <FujiScene isDark={isDark} />
    case 'kyoto':
      return <KyotoScene isDark={isDark} />
    case 'anime-sky':
      return <AnimeSkyScene isDark={isDark} />
    case 'manga':
      return <MangaScene isDark={isDark} />
    case 'saturn':
      return <SaturnHorizonScene isDark={isDark} />
    case 'cosmos':
    default:
      return <CosmosScene isDark={isDark} />
  }
}
