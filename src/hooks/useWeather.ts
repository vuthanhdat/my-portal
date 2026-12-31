import { useCallback, useEffect, useRef, useState } from 'react'
import type { SceneTheme } from '../lib/themes'

const WEATHER_LOCATION_KEY = 'portal-weather-location'
const WEATHER_CACHE_KEY = 'portal-weather-cache'
const WEATHER_AUTOSYNC_KEY = 'portal-weather-autosync'
const CACHE_TTL_MS = 15 * 60 * 1000

export interface WeatherLocation {
  id: string
  name: string
  lat: number
  lon: number
  isGps?: boolean
}

export const PRESET_CITIES: WeatherLocation[] = [
  { id: 'hanoi', name: 'Hà Nội', lat: 21.0285, lon: 105.8542 },
  { id: 'hcm', name: 'TP.HCM', lat: 10.8231, lon: 106.6297 },
  { id: 'danang', name: 'Đà Nẵng', lat: 16.0544, lon: 108.2022 },
  { id: 'dalat', name: 'Đà Lạt', lat: 11.9404, lon: 108.4583 },
  { id: 'tokyo', name: 'Tokyo', lat: 35.6762, lon: 139.6503 },
  { id: 'kyoto', name: 'Kyoto', lat: 35.0116, lon: 135.7681 },
]

export type WeatherIconKind =
  | 'sun'
  | 'moon'
  | 'cloud-sun'
  | 'cloud'
  | 'fog'
  | 'drizzle'
  | 'rain'
  | 'storm'
  | 'snow'

export interface WeatherSnapshot {
  locationId: string
  temp: number
  feelsLike: number
  humidity: number
  windSpeed: number
  weatherCode: number
  isDay: boolean
  updatedAt: number
}

export interface WeatherInterpretation {
  label: string
  icon: WeatherIconKind
  recommendedScene: SceneTheme
  reason: string
}

export function interpretWeather(data: WeatherSnapshot): WeatherInterpretation {
  const { weatherCode: code, isDay, temp } = data
  const hour = new Date().getHours()

  // Thunderstorm
  if (code === 95 || code === 96 || code === 99) {
    return {
      label: 'Dông sét',
      icon: 'storm',
      recommendedScene: 'rain',
      reason: 'Trời có dông sét',
    }
  }

  // Rain / Showers
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) {
    return {
      label: code >= 65 || code === 82 ? 'Mưa to' : 'Có mưa',
      icon: 'rain',
      recommendedScene: 'rain',
      reason: 'Ngoài trời đang mưa',
    }
  }

  // Drizzle
  if (code >= 51 && code <= 57) {
    return {
      label: 'Mưa phùn nhẹ',
      icon: 'drizzle',
      recommendedScene: 'rain',
      reason: 'Trời lất phất mưa phùn',
    }
  }

  // Snow
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    return {
      label: 'Tuyết rơi',
      icon: 'snow',
      recommendedScene: 'aurora',
      reason: 'Trời lạnh có tuyết',
    }
  }

  // Fog / Mist
  if (code === 45 || code === 48) {
    return {
      label: 'Sương mù',
      icon: 'fog',
      recommendedScene: 'kyoto',
      reason: 'Phố phủ màn sương mờ',
    }
  }

  // Nighttime clear or cloudy
  if (!isDay) {
    if (code === 0 || code === 1) {
      const isLateNight = hour >= 22 || hour < 4
      return {
        label: 'Đêm quang đãng',
        icon: 'moon',
        recommendedScene: isLateNight ? 'cosmos' : 'kyoto',
        reason: isLateNight ? 'Đêm khuya trời đầy sao' : 'Buổi tối trời trong',
      }
    }
    return {
      label: code === 2 ? 'Đêm ít mây' : 'Đêm nhiều mây',
      icon: 'cloud',
      recommendedScene: 'kyoto',
      reason: 'Không khí đêm tĩnh lặng',
    }
  }

  // Golden hour / Sunset (17:00 - 18:59)
  if (hour >= 17 && hour <= 18) {
    return {
      label: code <= 1 ? 'Chiều nắng vàng' : 'Chiều hoàng hôn',
      icon: code <= 1 ? 'sun' : 'cloud-sun',
      recommendedScene: 'sunset',
      reason: 'Đang vào khung giờ hoàng hôn',
    }
  }

  // Clear sky daytime
  if (code === 0 || code === 1) {
    if (temp >= 30) {
      return {
        label: 'Nắng rực rỡ',
        icon: 'sun',
        recommendedScene: 'summer',
        reason: 'Trời nắng ấm mùa hè',
      }
    }
    return {
      label: 'Nắng đẹp, trời quang',
      icon: 'sun',
      recommendedScene: 'anime-sky',
      reason: 'Bầu trời trong xanh',
    }
  }

  // Partly cloudy
  if (code === 2) {
    return {
      label: 'Có mây nhẹ',
      icon: 'cloud-sun',
      recommendedScene: 'anime-sky',
      reason: 'Trời xanh điểm mây trắng',
    }
  }

  // Overcast
  return {
    label: 'Nhiều mây',
    icon: 'cloud',
    recommendedScene: 'fuji',
    reason: 'Trời dịu mát nhiều mây',
  }
}

function loadSavedLocation(): WeatherLocation {
  if (typeof window === 'undefined') return PRESET_CITIES[0]
  try {
    const raw = localStorage.getItem(WEATHER_LOCATION_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as WeatherLocation
      if (parsed && typeof parsed.lat === 'number' && typeof parsed.lon === 'number' && parsed.name) {
        return parsed
      }
    }
  } catch {
    // Ignore storage errors
  }
  return PRESET_CITIES[0]
}

function loadCachedSnapshot(locationId: string): WeatherSnapshot | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = localStorage.getItem(WEATHER_CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as WeatherSnapshot
    if (
      parsed &&
      parsed.locationId === locationId &&
      Date.now() - parsed.updatedAt < CACHE_TTL_MS
    ) {
      return parsed
    }
  } catch {
    // Ignore
  }
  return null
}

function loadAutoSync(): boolean {
  if (typeof window === 'undefined') return false
  try {
    return localStorage.getItem(WEATHER_AUTOSYNC_KEY) === '1'
  } catch {
    return false
  }
}

export interface WeatherController {
  location: WeatherLocation
  data: WeatherSnapshot | null
  info: WeatherInterpretation | null
  loading: boolean
  locating: boolean
  error: string | null
  autoSync: boolean
  setAutoSync: (enabled: boolean) => void
  selectCity: (city: WeatherLocation) => void
  detectLocation: () => void
  refresh: () => void
}

export function useWeather(
  onAutoMatchScene?: (scene: SceneTheme) => void,
): WeatherController {
  const [location, setLocation] = useState<WeatherLocation>(loadSavedLocation)
  const [data, setData] = useState<WeatherSnapshot | null>(() =>
    loadCachedSnapshot(loadSavedLocation().id),
  )
  const [loading, setLoading] = useState(false)
  const [locating, setLocating] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [autoSync, setAutoSyncState] = useState<boolean>(loadAutoSync)
  const autoSyncedOnceRef = useRef(false)

  const fetchWeather = useCallback(async (loc: WeatherLocation, force = false) => {
    if (!force) {
      const cached = loadCachedSnapshot(loc.id)
      if (cached) {
        setData(cached)
        setError(null)
        return cached
      }
    }

    setLoading(true)
    setError(null)
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${loc.lat.toFixed(4)}&longitude=${loc.lon.toFixed(4)}&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,is_day&timezone=auto`
      const res = await fetch(url)
      if (!res.ok) throw new Error('Weather API error')
      const json = (await res.json()) as {
        current?: {
          temperature_2m: number
          apparent_temperature: number
          relative_humidity_2m: number
          weather_code: number
          wind_speed_10m: number
          is_day: number
        }
      }
      if (!json.current) throw new Error('Missing current weather')

      const snapshot: WeatherSnapshot = {
        locationId: loc.id,
        temp: Math.round(json.current.temperature_2m),
        feelsLike: Math.round(json.current.apparent_temperature),
        humidity: Math.round(json.current.relative_humidity_2m),
        windSpeed: Math.round(json.current.wind_speed_10m),
        weatherCode: json.current.weather_code,
        isDay: json.current.is_day === 1,
        updatedAt: Date.now(),
      }
      setData(snapshot)
      try {
        localStorage.setItem(WEATHER_CACHE_KEY, JSON.stringify(snapshot))
      } catch {
        // Ignore
      }
      return snapshot
    } catch {
      setError('Không thể tải thời tiết lúc này.')
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void fetchWeather(location)
  }, [location, fetchWeather])

  const info = data ? interpretWeather(data) : null

  // Optional auto-match scene once on load when user enabled autoSync
  useEffect(() => {
    if (!autoSync || !info || autoSyncedOnceRef.current) return
    autoSyncedOnceRef.current = true
    onAutoMatchScene?.(info.recommendedScene)
  }, [autoSync, info, onAutoMatchScene])

  const setAutoSync = useCallback((enabled: boolean) => {
    setAutoSyncState(enabled)
    try {
      localStorage.setItem(WEATHER_AUTOSYNC_KEY, enabled ? '1' : '0')
    } catch {
      // Ignore
    }
  }, [])

  const selectCity = useCallback((city: WeatherLocation) => {
    setLocation(city)
    try {
      localStorage.setItem(WEATHER_LOCATION_KEY, JSON.stringify(city))
    } catch {
      // Ignore
    }
  }, [])

  const detectLocation = useCallback(() => {
    if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
      setError('Trình duyệt không hỗ trợ định vị GPS.')
      return
    }
    setLocating(true)
    setError(null)
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const nextLoc: WeatherLocation = {
          id: `gps-${pos.coords.latitude.toFixed(2)}-${pos.coords.longitude.toFixed(2)}`,
          name: 'Vị trí của bạn',
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
          isGps: true,
        }
        setLocating(false)
        selectCity(nextLoc)
      },
      () => {
        setLocating(false)
        setError('Chưa được cấp quyền vị trí. Bạn có thể chọn nhanh thành phố bên dưới.')
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 300000 },
    )
  }, [selectCity])

  const refresh = useCallback(() => {
    void fetchWeather(location, true)
  }, [location, fetchWeather])

  return {
    location,
    data,
    info,
    loading,
    locating,
    error,
    autoSync,
    setAutoSync,
    selectCity,
    detectLocation,
    refresh,
  }
}
