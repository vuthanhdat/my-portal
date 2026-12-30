export type SceneTheme =
  | 'paper'
  | 'summer'
  | 'sunset'
  | 'cosmos'
  | 'aurora'
  | 'sakura'
  | 'cyber'
  | 'rain'

export type ViewMode = 'bento' | 'index'

export interface TransitionOrigin {
  x: number
  y: number
}

export interface SceneThemeMeta {
  id: SceneTheme
  preferredDark: boolean
  swatchGradient: string
  rippleRgb: string
  themeColorLight: string
  themeColorDark: string
}

export const SCENE_THEMES: SceneThemeMeta[] = [
  {
    id: 'paper',
    preferredDark: false,
    swatchGradient: 'linear-gradient(135deg, #f7f6f2 0%, #d6d3d1 55%, #292524 100%)',
    rippleRgb: '168, 162, 158',
    themeColorLight: '#f7f6f2',
    themeColorDark: '#121211',
  },
  {
    id: 'summer',
    preferredDark: false,
    swatchGradient: 'linear-gradient(135deg, #34d399 0%, #2dd4bf 48%, #38bdf8 100%)',
    rippleRgb: '45, 212, 191',
    themeColorLight: '#eafaf6',
    themeColorDark: '#06191d',
  },
  {
    id: 'sunset',
    preferredDark: false,
    swatchGradient: 'linear-gradient(135deg, #fbbf24 0%, #fb7185 52%, #a855f7 100%)',
    rippleRgb: '251, 146, 60',
    themeColorLight: '#fff1e6',
    themeColorDark: '#170c14',
  },
  {
    id: 'cosmos',
    preferredDark: true,
    swatchGradient: 'linear-gradient(135deg, #090d24 0%, #1e1b4b 55%, #f59e0b 100%)',
    rippleRgb: '251, 191, 36',
    themeColorLight: '#eef2ff',
    themeColorDark: '#060813',
  },
  {
    id: 'aurora',
    preferredDark: true,
    swatchGradient: 'linear-gradient(135deg, #042f2e 0%, #10b981 50%, #38bdf8 100%)',
    rippleRgb: '52, 211, 153',
    themeColorLight: '#e8faf4',
    themeColorDark: '#040d17',
  },
  {
    id: 'sakura',
    preferredDark: false,
    swatchGradient: 'linear-gradient(135deg, #ffe4e6 0%, #f472b6 55%, #c084fc 100%)',
    rippleRgb: '244, 114, 182',
    themeColorLight: '#fff5f7',
    themeColorDark: '#150d17',
  },
  {
    id: 'cyber',
    preferredDark: true,
    swatchGradient: 'linear-gradient(135deg, #090b1a 0%, #06b6d4 52%, #a855f7 100%)',
    rippleRgb: '34, 211, 238',
    themeColorLight: '#eef2ff',
    themeColorDark: '#070814',
  },
  {
    id: 'rain',
    preferredDark: true,
    swatchGradient: 'linear-gradient(135deg, #0f172a 0%, #38bdf8 52%, #f59e0b 100%)',
    rippleRgb: '125, 211, 252',
    themeColorLight: '#edf2f7',
    themeColorDark: '#0a0f1a',
  },
]

export function getSceneMeta(scene: SceneTheme): SceneThemeMeta {
  return SCENE_THEMES.find((s) => s.id === scene) ?? SCENE_THEMES[0]
}

export function syncMetaThemeColor(scene: SceneTheme, isDark: boolean): void {
  const meta = document.querySelector('meta[name="theme-color"]')
  if (!meta) return
  const sceneMeta = getSceneMeta(scene)
  meta.setAttribute('content', isDark ? sceneMeta.themeColorDark : sceneMeta.themeColorLight)
}
