export const SCENE_CONTAINER_STYLE = { contain: 'strict' } as const

export const STARS = [
  { x: 6, y: 9, r: 1.3, group: 0 },
  { x: 14, y: 21, r: 0.9, group: 1 },
  { x: 22, y: 7, r: 1.5, group: 2 },
  { x: 29, y: 31, r: 1.0, group: 0 },
  { x: 37, y: 14, r: 1.2, group: 1 },
  { x: 45, y: 6, r: 0.9, group: 2 },
  { x: 52, y: 24, r: 1.4, group: 0 },
  { x: 61, y: 11, r: 1.1, group: 1 },
  { x: 68, y: 5, r: 1.6, group: 2 },
  { x: 83, y: 9, r: 1.1, group: 0 },
  { x: 91, y: 18, r: 1.5, group: 1 },
  { x: 95, y: 34, r: 0.9, group: 2 },
  { x: 9, y: 44, r: 1.1, group: 2 },
  { x: 18, y: 58, r: 1.4, group: 0 },
  { x: 26, y: 72, r: 0.9, group: 1 },
  { x: 34, y: 49, r: 1.2, group: 2 },
  { x: 43, y: 66, r: 1.0, group: 0 },
  { x: 56, y: 53, r: 1.3, group: 1 },
  { x: 64, y: 77, r: 1.1, group: 2 },
  { x: 76, y: 62, r: 1.5, group: 0 },
  { x: 87, y: 51, r: 1.0, group: 1 },
  { x: 93, y: 73, r: 1.3, group: 2 },
  { x: 7, y: 84, r: 1.2, group: 1 },
  { x: 16, y: 92, r: 0.9, group: 2 },
  { x: 39, y: 88, r: 1.4, group: 0 },
  { x: 51, y: 94, r: 1.0, group: 1 },
  { x: 71, y: 89, r: 1.3, group: 2 },
  { x: 84, y: 85, r: 1.1, group: 0 },
  { x: 12, y: 33, r: 0.8, group: 1 },
  { x: 49, y: 38, r: 0.9, group: 2 },
  { x: 79, y: 40, r: 1.2, group: 0 },
  { x: 62, y: 36, r: 0.85, group: 1 },
] as const

export const FLOATING_MOTES = [
  { left: '12%', bottom: '8%', size: 6, delay: '0s', duration: '13s' },
  { left: '26%', bottom: '14%', size: 9, delay: '2.5s', duration: '16s' },
  { left: '42%', bottom: '6%', size: 5, delay: '5s', duration: '12s' },
  { left: '58%', bottom: '18%', size: 8, delay: '1.2s', duration: '15s' },
  { left: '74%', bottom: '10%', size: 7, delay: '3.8s', duration: '14s' },
  { left: '88%', bottom: '16%', size: 10, delay: '6.4s', duration: '17s' },
] as const

export const SAKURA_PETALS = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 6.7 + 4) % 98}%`,
  size: 8 + (i % 4) * 3,
  delay: `${(i * 0.95) % 12}s`,
  duration: `${11 + (i % 5) * 2.4}s`,
}))

export const RAIN_DROPS = Array.from({ length: 24 }, (_, i) => ({
  left: `${(i * 4.3 + 3) % 103}%`,
  height: 38 + (i % 4) * 16,
  delay: `${(i * 0.17) % 2.2}s`,
  duration: `${1.05 + (i % 3) * 0.25}s`,
  opacity: 0.18 + (i % 3) * 0.12,
}))

export const RAIN_RIPPLES = [
  { left: '18%', bottom: '9%', delay: '0s' },
  { left: '46%', bottom: '6%', delay: '1.5s' },
  { left: '74%', bottom: '11%', delay: '2.8s' },
  { left: '86%', bottom: '5%', delay: '0.8s' },
] as const

export interface PlanetSpec {
  name: string
  diameter: number
  duration: string
  initialAngle: number
  size: number
  colorClass: string
  glow: string
  hasMoon?: boolean
  hasRing?: boolean
  dashed?: boolean
}

export const PLANETS: PlanetSpec[] = [
  {
    name: 'Mercury',
    diameter: 108,
    duration: '18s',
    initialAngle: 35,
    size: 5,
    colorClass: 'bg-stone-300',
    glow: '0 0 8px rgba(214,211,209,0.6)',
  },
  {
    name: 'Venus',
    diameter: 166,
    duration: '29s',
    initialAngle: 145,
    size: 7,
    colorClass: 'bg-amber-200',
    glow: '0 0 12px rgba(252,211,77,0.7)',
  },
  {
    name: 'Earth',
    diameter: 238,
    duration: '42s',
    initialAngle: 235,
    size: 8.5,
    colorClass: 'bg-sky-400',
    glow: '0 0 14px rgba(56,189,248,0.8)',
    hasMoon: true,
  },
  {
    name: 'Mars',
    diameter: 316,
    duration: '58s',
    initialAngle: 75,
    size: 6.5,
    colorClass: 'bg-rose-400',
    glow: '0 0 11px rgba(251,113,133,0.7)',
    dashed: true,
  },
  {
    name: 'Jupiter',
    diameter: 430,
    duration: '88s',
    initialAngle: 305,
    size: 13,
    colorClass: 'bg-gradient-to-br from-amber-200 via-orange-400 to-amber-700',
    glow: '0 0 18px rgba(251,146,60,0.65)',
  },
  {
    name: 'Saturn',
    diameter: 560,
    duration: '122s',
    initialAngle: 188,
    size: 11,
    colorClass: 'bg-gradient-to-br from-amber-100 via-amber-300 to-yellow-600',
    glow: '0 0 16px rgba(253,224,71,0.55)',
    hasRing: true,
  },
  {
    name: 'Uranus',
    diameter: 696,
    duration: '158s',
    initialAngle: 118,
    size: 8.5,
    colorClass: 'bg-cyan-300',
    glow: '0 0 14px rgba(103,232,249,0.6)',
    dashed: true,
  },
  {
    name: 'Neptune',
    diameter: 840,
    duration: '200s',
    initialAngle: 268,
    size: 8,
    colorClass: 'bg-indigo-400',
    glow: '0 0 14px rgba(129,140,248,0.65)',
  },
]

export const TET_BLOSSOMS = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 6.4 + 3) % 97}%`,
  size: 11 + (i % 4) * 3,
  delay: `${(i * 0.85) % 12}s`,
  duration: `${11.5 + (i % 5) * 2.2}s`,
  kind: i % 3 === 0 ? ('dao' as const) : ('mai' as const),
}))

export const SKY_LANTERNS = [
  { left: '8%', size: 32, delay: '0s', duration: '20s', opacity: 0.9 },
  { left: '20%', size: 22, delay: '-6s', duration: '25s', opacity: 0.7 },
  { left: '33%', size: 38, delay: '-11s', duration: '18s', opacity: 0.95 },
  { left: '47%', size: 20, delay: '-3s', duration: '27s', opacity: 0.65 },
  { left: '61%', size: 30, delay: '-14s', duration: '21s', opacity: 0.88 },
  { left: '74%', size: 26, delay: '-8s', duration: '23s', opacity: 0.8 },
  { left: '86%', size: 36, delay: '-16s', duration: '19s', opacity: 0.92 },
  { left: '93%', size: 18, delay: '-2s', duration: '28s', opacity: 0.6 },
  { left: '15%', size: 19, delay: '-13s', duration: '26s', opacity: 0.62 },
  { left: '54%', size: 24, delay: '-18s', duration: '24s', opacity: 0.76 },
] as const

export const SUMMER_SPARKLES = [
  { left: '14%', bottom: '9%', size: 18, delay: '0s', duration: '3.2s' },
  { left: '24%', bottom: '5%', size: 12, delay: '1.1s', duration: '2.8s' },
  { left: '38%', bottom: '11%', size: 22, delay: '0.5s', duration: '3.6s' },
  { left: '52%', bottom: '6%', size: 16, delay: '1.8s', duration: '3.0s' },
  { left: '64%', bottom: '12%', size: 26, delay: '0.3s', duration: '3.4s' },
  { left: '72%', bottom: '8%', size: 20, delay: '2.1s', duration: '2.9s' },
  { left: '79%', bottom: '13%', size: 28, delay: '0.9s', duration: '3.5s' },
  { left: '84%', bottom: '5%', size: 18, delay: '1.5s', duration: '3.1s' },
  { left: '91%', bottom: '10%', size: 14, delay: '2.4s', duration: '2.7s' },
] as const

export const SUMMER_BIRDS = [
  { left: '18%', top: '22%', scale: 0.9, delay: '0s', duration: '26s' },
  { left: '22%', top: '25%', scale: 0.65, delay: '-2.5s', duration: '29s' },
  { left: '62%', top: '18%', scale: 0.75, delay: '-9s', duration: '24s' },
] as const

export const MOMIJI_LEAVES = Array.from({ length: 12 }, (_, i) => ({
  left: `${(i * 8.4 + 5) % 96}%`,
  size: 13 + (i % 4) * 3,
  delay: `${(i * 1.15) % 13}s`,
  duration: `${12 + (i % 4) * 2.6}s`,
}))

export const KYOTO_FIREFLIES = [
  { left: '10%', bottom: '18%', size: 6, delay: '0s', duration: '7.5s' },
  { left: '22%', bottom: '28%', size: 5, delay: '-2.1s', duration: '8.8s' },
  { left: '34%', bottom: '14%', size: 7, delay: '-4.2s', duration: '9.4s' },
  { left: '51%', bottom: '22%', size: 5, delay: '-1.3s', duration: '7.9s' },
  { left: '66%', bottom: '16%', size: 6, delay: '-3.6s', duration: '8.5s' },
  { left: '78%', bottom: '26%', size: 7, delay: '-5.4s', duration: '9.2s' },
  { left: '89%', bottom: '19%', size: 5, delay: '-0.8s', duration: '7.2s' },
  { left: '42%', bottom: '34%', size: 4, delay: '-6.1s', duration: '10.1s' },
] as const

export const MANGA_SPARKLES = [
  { left: '9%', top: '18%', size: 18, delay: '0s', color: '#f472b6' },
  { left: '24%', top: '34%', size: 12, delay: '1.1s', color: '#38bdf8' },
  { left: '76%', top: '16%', size: 20, delay: '0.6s', color: '#fbbf24' },
  { left: '88%', top: '32%', size: 14, delay: '1.7s', color: '#a855f7' },
  { left: '14%', top: '68%', size: 15, delay: '2.2s', color: '#fbbf24' },
  { left: '84%', top: '64%', size: 16, delay: '0.9s', color: '#f472b6' },
] as const
