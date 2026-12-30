import type { SceneTheme } from '../lib/themes'
import { CosmosScene } from './scenes/CosmosScene'
import { PaperScene, SakuraScene, SummerScene, SunsetScene } from './scenes/NatureScenes'
import { AuroraScene, CyberScene, RainScene } from './scenes/NightScenes'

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
    case 'cosmos':
    default:
      return <CosmosScene isDark={isDark} />
  }
}
