export type SceneTheme =
  | 'paper'
  | 'summer'
  | 'sunset'
  | 'cosmos'
  | 'aurora'
  | 'sakura'
  | 'cyber'
  | 'rain'
  | 'tet'
  | 'tet-night'
  | 'hanabi'
  | 'fuji'
  | 'kyoto'
  | 'anime-sky'
  | 'manga'
  | 'saturn'

export type ViewMode = 'bento' | 'index'

export interface TransitionOrigin {
  x: number
  y: number
}

export interface SceneThemeMeta {
  id: SceneTheme
  label: string
  preferredDark: boolean
  swatchGradient: string
  rippleRgb: string
  themeColorLight: string
  themeColorDark: string
}

export const SCENE_THEMES: SceneThemeMeta[] = [
  {
    id: 'paper',
    label: 'Giấy',
    preferredDark: false,
    swatchGradient: 'linear-gradient(135deg, #f7f6f2 0%, #d6d3d1 55%, #292524 100%)',
    rippleRgb: '168, 162, 158',
    themeColorLight: '#f7f6f2',
    themeColorDark: '#121211',
  },
  {
    id: 'summer',
    label: 'Mùa hè',
    preferredDark: false,
    swatchGradient: 'linear-gradient(135deg, #34d399 0%, #2dd4bf 48%, #38bdf8 100%)',
    rippleRgb: '45, 212, 191',
    themeColorLight: '#eafaf6',
    themeColorDark: '#06191d',
  },
  {
    id: 'sunset',
    label: 'Hoàng hôn',
    preferredDark: false,
    swatchGradient: 'linear-gradient(135deg, #fbbf24 0%, #fb7185 52%, #a855f7 100%)',
    rippleRgb: '251, 146, 60',
    themeColorLight: '#fff1e6',
    themeColorDark: '#170c14',
  },
  {
    id: 'cosmos',
    label: 'Vũ trụ',
    preferredDark: true,
    swatchGradient: 'linear-gradient(135deg, #090d24 0%, #1e1b4b 55%, #f59e0b 100%)',
    rippleRgb: '251, 191, 36',
    themeColorLight: '#eef2ff',
    themeColorDark: '#060813',
  },
  {
    id: 'aurora',
    label: 'Cực quang',
    preferredDark: true,
    swatchGradient: 'linear-gradient(135deg, #042f2e 0%, #10b981 50%, #38bdf8 100%)',
    rippleRgb: '52, 211, 153',
    themeColorLight: '#e8faf4',
    themeColorDark: '#040d17',
  },
  {
    id: 'sakura',
    label: 'Sakura',
    preferredDark: false,
    swatchGradient: 'linear-gradient(135deg, #ffe4e6 0%, #f472b6 55%, #c084fc 100%)',
    rippleRgb: '244, 114, 182',
    themeColorLight: '#fff5f7',
    themeColorDark: '#150d17',
  },
  {
    id: 'cyber',
    label: 'Cyber',
    preferredDark: true,
    swatchGradient: 'linear-gradient(135deg, #090b1a 0%, #06b6d4 52%, #a855f7 100%)',
    rippleRgb: '34, 211, 238',
    themeColorLight: '#eef2ff',
    themeColorDark: '#070814',
  },
  {
    id: 'rain',
    label: 'Mưa đêm',
    preferredDark: true,
    swatchGradient: 'linear-gradient(135deg, #0f172a 0%, #38bdf8 52%, #f59e0b 100%)',
    rippleRgb: '125, 211, 252',
    themeColorLight: '#edf2f7',
    themeColorDark: '#0a0f1a',
  },
  {
    id: 'tet',
    label: 'Tết Hoa Mai',
    preferredDark: false,
    swatchGradient: 'linear-gradient(135deg, #dc2626 0%, #f59e0b 55%, #fde047 100%)',
    rippleRgb: '245, 158, 11',
    themeColorLight: '#fff8eb',
    themeColorDark: '#1a0709',
  },
  {
    id: 'tet-night',
    label: 'Đêm Giao Thừa',
    preferredDark: true,
    swatchGradient: 'linear-gradient(135deg, #450a0a 0%, #b91c1c 50%, #fbbf24 100%)',
    rippleRgb: '251, 146, 60',
    themeColorLight: '#fff3ee',
    themeColorDark: '#15060b',
  },
  {
    id: 'hanabi',
    label: 'Hanabi',
    preferredDark: true,
    swatchGradient: 'linear-gradient(135deg, #090d24 0%, #f43f5e 48%, #fbbf24 100%)',
    rippleRgb: '251, 113, 133',
    themeColorLight: '#eef3ff',
    themeColorDark: '#050816',
  },
  {
    id: 'fuji',
    label: 'Phú Sĩ & Torii',
    preferredDark: false,
    swatchGradient: 'linear-gradient(135deg, #fca5a5 0%, #f43f5e 48%, #3b82f6 100%)',
    rippleRgb: '244, 63, 94',
    themeColorLight: '#fff4f2',
    themeColorDark: '#0e1024',
  },
  {
    id: 'kyoto',
    label: 'Đêm Kyoto',
    preferredDark: true,
    swatchGradient: 'linear-gradient(135deg, #064e3b 0%, #0f172a 52%, #f59e0b 100%)',
    rippleRgb: '251, 191, 36',
    themeColorLight: '#eef7f3',
    themeColorDark: '#070b14',
  },
  {
    id: 'anime-sky',
    label: 'Bầu Trời Anime',
    preferredDark: false,
    swatchGradient: 'linear-gradient(135deg, #38bdf8 0%, #a78bfa 52%, #f472b6 100%)',
    rippleRgb: '96, 165, 250',
    themeColorLight: '#eaf6ff',
    themeColorDark: '#0d0e28',
  },
  {
    id: 'manga',
    label: 'Manga & Chibi',
    preferredDark: false,
    swatchGradient: 'linear-gradient(135deg, #fafaf9 0%, #f472b6 50%, #18181b 100%)',
    rippleRgb: '236, 72, 153',
    themeColorLight: '#fafaf7',
    themeColorDark: '#111116',
  },
  {
    id: 'saturn',
    label: 'Sao Thổ Cận Cảnh',
    preferredDark: true,
    swatchGradient: 'linear-gradient(135deg, #0b142d 0%, #d6a461 52%, #fef3c7 100%)',
    rippleRgb: '217, 165, 98',
    themeColorLight: '#e6f1ff',
    themeColorDark: '#050918',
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
