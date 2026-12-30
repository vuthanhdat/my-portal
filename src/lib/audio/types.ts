import type { SceneTheme } from '../themes'

export type SoundChannelId =
  | 'rain'
  | 'thunder'
  | 'ocean'
  | 'stream'
  | 'wind'
  | 'fire'
  | 'furin'
  | 'crickets'
  | 'cafe'
  | 'train'
  | 'brown'
  | 'white'
  | 'ambient'
  | 'binaural'

export interface SoundChannelMeta {
  id: SoundChannelId
  label: string
  hint: string
}

export const SOUND_CHANNELS: SoundChannelMeta[] = [
  { id: 'rain', label: 'Mưa rơi', hint: 'Mưa rào êm kèm tiếng hạt mưa rơi tách tách' },
  { id: 'thunder', label: 'Sấm xa', hint: 'Tiếng sấm rền vang vọng nhiều tầng từ xa' },
  { id: 'ocean', label: 'Sóng biển', hint: 'Sóng vỗ bờ trào bọt và rút êm tự nhiên' },
  { id: 'stream', label: 'Suối chảy', hint: 'Dòng nước róc rách qua khe đá' },
  { id: 'wind', label: 'Gió nhẹ', hint: 'Gió thoảng tự nhiên và tiếng lá xào xạc' },
  { id: 'fire', label: 'Lửa trại', hint: 'Lửa bập bùng ấm áp và củi nổ tí tách' },
  { id: 'furin', label: 'Chuông gió', hint: 'Chuông gió thủy tinh Fūrin ngân vang' },
  { id: 'crickets', label: 'Dế đêm hè', hint: 'Dế chuông Suzumushi ngân dài trong đêm' },
  { id: 'cafe', label: 'Quán cà phê', hint: 'Jazz Kissaten Nhật: Rhodes êm, đĩa than & tách sứ' },
  { id: 'train', label: 'Tàu điện đêm', hint: 'Nhịp tàu Densha gatan-goton êm dịu' },
  { id: 'brown', label: 'Brown noise', hint: 'Âm trầm nhung sâu lắng giúp tập trung' },
  { id: 'white', label: 'White noise', hint: 'Âm nền sáng mịn, lọc chống mỏi tai' },
  { id: 'ambient', label: 'Ambient pad', hint: 'Hòa âm không gian stereo sâu & thư giãn' },
  { id: 'binaural', label: 'Sóng Alpha', hint: 'Sóng não 10Hz tập trung sâu (đeo tai nghe)' },
]

export type SoundMix = Record<SoundChannelId, number>

export const EMPTY_SOUND_MIX: SoundMix = {
  rain: 0,
  thunder: 0,
  ocean: 0,
  stream: 0,
  wind: 0,
  fire: 0,
  furin: 0,
  crickets: 0,
  cafe: 0,
  train: 0,
  brown: 0,
  white: 0,
  ambient: 0,
  binaural: 0,
}

export function getThemePresetMix(scene: SceneTheme): SoundMix {
  switch (scene) {
    case 'rain':
      return { ...EMPTY_SOUND_MIX, rain: 0.65, thunder: 0.38, brown: 0.18 }
    case 'summer':
      return { ...EMPTY_SOUND_MIX, ocean: 0.62, wind: 0.25, furin: 0.32 }
    case 'kyoto':
      return { ...EMPTY_SOUND_MIX, crickets: 0.45, stream: 0.38, furin: 0.3 }
    case 'fuji':
      return { ...EMPTY_SOUND_MIX, wind: 0.36, stream: 0.42, furin: 0.34 }
    case 'sakura':
      return { ...EMPTY_SOUND_MIX, wind: 0.34, furin: 0.44, ambient: 0.32 }
    case 'anime-sky':
      return { ...EMPTY_SOUND_MIX, train: 0.48, wind: 0.26, ambient: 0.32 }
    case 'hanabi':
      return { ...EMPTY_SOUND_MIX, crickets: 0.42, ocean: 0.42, wind: 0.22 }
    case 'saturn':
      return { ...EMPTY_SOUND_MIX, ambient: 0.52, wind: 0.26, brown: 0.2 }
    case 'cosmos':
    case 'aurora':
    case 'cyber':
      return { ...EMPTY_SOUND_MIX, ambient: 0.54, binaural: 0.34, brown: 0.22 }
    case 'tet':
    case 'tet-night':
      return { ...EMPTY_SOUND_MIX, fire: 0.52, crickets: 0.28, ambient: 0.26 }
    case 'sunset':
      return { ...EMPTY_SOUND_MIX, ocean: 0.46, cafe: 0.4, wind: 0.2 }
    case 'manga':
      return { ...EMPTY_SOUND_MIX, cafe: 0.58, rain: 0.34 }
    case 'paper':
    default:
      return { ...EMPTY_SOUND_MIX, cafe: 0.54, rain: 0.36 }
  }
}
