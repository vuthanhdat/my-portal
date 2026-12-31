import { useEffect, useRef, useState } from 'react'
import {
  AudioLines,
  Bell,
  Brain,
  Bug,
  CloudLightning,
  CloudRain,
  Coffee,
  Droplets,
  Flame,
  Headphones,
  Pause,
  Play,
  Radio,
  RotateCcw,
  Sparkles,
  Timer,
  TrainFront,
  Volume2,
  VolumeX,
  Wand2,
  Waves,
  Wind,
} from 'lucide-react'
import {
  EMPTY_SOUND_MIX,
  SOUND_CHANNELS,
  type SoundChannelId,
  type SoundMix,
} from '../../lib/ambientAudio'
import {
  formatCountdown,
  type FocusStudioController,
  type PomodoroMode,
} from '../../hooks/useFocusStudio'

interface FocusStudioPopoverProps {
  studio: FocusStudioController
  open: boolean
  onOpenChange: (open: boolean) => void
  placement?: 'top' | 'bottom'
  showLabel?: boolean
}

const CHANNEL_ICONS: Record<SoundChannelId, typeof CloudRain> = {
  rain: CloudRain,
  thunder: CloudLightning,
  ocean: Waves,
  stream: Droplets,
  wind: Wind,
  fire: Flame,
  furin: Bell,
  crickets: Bug,
  cafe: Coffee,
  train: TrainFront,
  brown: AudioLines,
  white: Radio,
  ambient: Sparkles,
  binaural: Brain,
}

const QUICK_PRESETS: { label: string; mix: SoundMix }[] = [
  { label: 'Cà phê mưa', mix: { ...EMPTY_SOUND_MIX, cafe: 0.58, rain: 0.42 } },
  { label: 'Đêm Kyoto', mix: { ...EMPTY_SOUND_MIX, crickets: 0.42, stream: 0.36, furin: 0.3 } },
  { label: 'Tàu điện đêm', mix: { ...EMPTY_SOUND_MIX, train: 0.55, rain: 0.28 } },
  { label: 'Bão đêm', mix: { ...EMPTY_SOUND_MIX, rain: 0.65, thunder: 0.42, wind: 0.24 } },
  { label: 'Tập trung sâu', mix: { ...EMPTY_SOUND_MIX, brown: 0.5, binaural: 0.35, ambient: 0.24 } },
]

const POMO_MODES: { id: PomodoroMode; label: string; mins: string }[] = [
  { id: 'focus', label: 'Tập trung', mins: '25p' },
  { id: 'short', label: 'Nghỉ ngắn', mins: '5p' },
  { id: 'long', label: 'Nghỉ dài', mins: '15p' },
]

export function FocusStudioPopover({
  studio,
  open,
  onOpenChange,
  placement = 'top',
  showLabel = true,
}: FocusStudioPopoverProps) {
  const [tab, setTab] = useState<'sound' | 'pomodoro'>('sound')
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        onOpenChange(false)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenChange(false)
    }
    window.addEventListener('mousedown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('mousedown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onOpenChange])

  const isActive = studio.isPlaying || studio.pomoRunning

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => onOpenChange(!open)}
        title="Studio Tập trung — Âm thanh nền & Pomodoro"
        aria-label="Studio Tập trung — Âm thanh nền & Pomodoro"
        aria-expanded={open}
        className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium transition-all cursor-pointer select-none ${
          isActive
            ? 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300'
            : 'text-[#575551] dark:text-stone-300 hover:bg-stone-900/[0.06] dark:hover:bg-white/10 hover:text-[#191919] dark:hover:text-stone-100'
        }`}
      >
        <span className="relative inline-flex items-center justify-center">
          <Headphones className="w-3.5 h-3.5" />
          {studio.isPlaying && (
            <span className="absolute -top-0.5 -right-0.5 flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-80" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
            </span>
          )}
        </span>
        {studio.pomoRunning ? (
          <span className="font-mono-code tabular-nums text-[11px]">
            {formatCountdown(studio.secondsLeft)}
          </span>
        ) : (
          showLabel && <span className="hidden sm:inline">Âm thanh</span>
        )}
      </button>

      {open && (
        <div
          className={`fixed left-3 right-3 bottom-20 max-h-[68dvh] overflow-y-auto sm:overflow-visible sm:max-h-none sm:left-auto sm:bottom-auto sm:absolute sm:right-0 ${
            placement === 'top' ? 'sm:bottom-full sm:mb-3' : 'sm:top-full sm:mt-2'
          } sm:w-[340px] rounded-2xl border border-stone-200/90 dark:border-white/15 bg-white/95 dark:bg-[#161822]/96 backdrop-blur-xl p-3 shadow-2xl z-40 animate-modal-in`}
        >
          {/* Tabs */}
          <div className="grid grid-cols-2 gap-1 rounded-xl bg-stone-100/90 dark:bg-white/6 p-1 mb-3">
            <button
              type="button"
              onClick={() => setTab('sound')}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-medium transition-all cursor-pointer ${
                tab === 'sound'
                  ? 'bg-white dark:bg-white/14 text-[#191919] dark:text-stone-100 shadow-2xs'
                  : 'text-[#6b6965] dark:text-stone-400 hover:text-[#191919] dark:hover:text-stone-200'
              }`}
            >
              <Headphones className="w-3.5 h-3.5" />
              <span>Âm thanh</span>
              {studio.isPlaying && studio.activeChannelCount > 0 && (
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setTab('pomodoro')}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-medium transition-all cursor-pointer ${
                tab === 'pomodoro'
                  ? 'bg-white dark:bg-white/14 text-[#191919] dark:text-stone-100 shadow-2xs'
                  : 'text-[#6b6965] dark:text-stone-400 hover:text-[#191919] dark:hover:text-stone-200'
              }`}
            >
              <Timer className="w-3.5 h-3.5" />
              <span>Pomodoro</span>
              {studio.pomoRunning && (
                <span className="font-mono-code text-[10px] text-emerald-600 dark:text-emerald-400">
                  {formatCountdown(studio.secondsLeft)}
                </span>
              )}
            </button>
          </div>

          {tab === 'sound' ? (
            <div className="space-y-3">
              {/* Master transport & volume */}
              <div className="flex items-center gap-2 rounded-xl border border-stone-200/80 dark:border-white/10 bg-stone-50/80 dark:bg-white/4 px-2.5 py-2">
                <button
                  type="button"
                  onClick={studio.togglePlay}
                  aria-label={studio.isPlaying ? 'Tạm dừng âm thanh' : 'Phát âm thanh'}
                  className={`inline-flex items-center justify-center w-8 h-8 rounded-lg shrink-0 transition-all cursor-pointer ${
                    studio.isPlaying
                      ? 'bg-emerald-600 text-white hover:bg-emerald-500 shadow-xs'
                      : 'bg-[#191919] dark:bg-stone-100 text-white dark:text-[#191919] hover:opacity-90'
                  }`}
                >
                  {studio.isPlaying ? (
                    <Pause className="w-3.5 h-3.5" />
                  ) : (
                    <Play className="w-3.5 h-3.5 translate-x-[0.5px]" />
                  )}
                </button>

                <div className="flex-1 flex items-center gap-2 min-w-0">
                  {studio.masterVolume <= 0.01 ? (
                    <VolumeX className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5 text-stone-500 dark:text-stone-400 shrink-0" />
                  )}
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.02}
                    value={studio.masterVolume}
                    onChange={(e) => studio.setMasterVolume(Number(e.target.value))}
                    aria-label="Âm lượng tổng"
                    className="w-full accent-emerald-600 dark:accent-emerald-400 h-1.5 cursor-pointer"
                  />
                </div>

                <button
                  type="button"
                  onClick={studio.applyThemePreset}
                  title="Tự trộn âm thanh khớp với theme hiện tại"
                  className="inline-flex items-center gap-1 rounded-lg border border-stone-200/80 dark:border-white/12 bg-white dark:bg-white/8 px-2 py-1 text-[11px] font-medium text-[#575551] dark:text-stone-200 hover:border-emerald-400 dark:hover:border-emerald-500/50 transition-colors cursor-pointer shrink-0"
                >
                  <Wand2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                  <span>Theo theme</span>
                </button>
              </div>

              {/* Quick presets */}
              <div className="flex flex-wrap gap-1.5">
                {QUICK_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => studio.applyMixPreset(preset.mix)}
                    className="rounded-lg border border-stone-200/80 dark:border-white/10 bg-white/70 dark:bg-white/5 px-2 py-1 text-[11px] font-medium text-[#575551] dark:text-stone-300 hover:border-stone-300 dark:hover:border-white/25 hover:text-[#191919] dark:hover:text-white transition-colors cursor-pointer"
                  >
                    {preset.label}
                  </button>
                ))}
                {studio.activeChannelCount > 0 && (
                  <button
                    type="button"
                    onClick={studio.clearMix}
                    className="ml-auto rounded-lg px-2 py-1 text-[11px] font-medium text-stone-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-pointer"
                  >
                    Tắt hết
                  </button>
                )}
              </div>

              {/* Channel mixer sliders */}
              <div className="max-h-60 overflow-y-auto pr-0.5 space-y-1.5">
                {SOUND_CHANNELS.map((ch) => {
                  const Icon = CHANNEL_ICONS[ch.id]
                  const value = studio.mix[ch.id] ?? 0
                  const active = value > 0.01
                  return (
                    <div
                      key={ch.id}
                      className={`flex items-center gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors ${
                        active
                          ? 'bg-emerald-500/8 dark:bg-emerald-400/10'
                          : 'hover:bg-stone-100/70 dark:hover:bg-white/5'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => studio.toggleChannel(ch.id)}
                        title={ch.hint}
                        className={`inline-flex items-center gap-2 min-w-[116px] text-left text-xs transition-colors cursor-pointer ${
                          active
                            ? 'font-semibold text-emerald-800 dark:text-emerald-300'
                            : 'font-medium text-[#575551] dark:text-stone-300'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{ch.label}</span>
                      </button>

                      <input
                        type="range"
                        min={0}
                        max={1}
                        step={0.02}
                        value={value}
                        onChange={(e) => studio.setChannelVolume(ch.id, Number(e.target.value))}
                        aria-label={`Âm lượng ${ch.label}`}
                        className="flex-1 accent-emerald-600 dark:accent-emerald-400 h-1.5 cursor-pointer"
                      />

                      <span className="w-7 text-right font-mono-code tabular-nums text-[10px] text-stone-400 dark:text-stone-500">
                        {Math.round(value * 100)}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          ) : (
            <div className="space-y-3.5">
              {/* Pomodoro Mode Selector */}
              <div className="grid grid-cols-3 gap-1.5">
                {POMO_MODES.map((m) => {
                  const selected = studio.pomoMode === m.id
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => studio.changePomoMode(m.id)}
                      className={`rounded-xl border py-1.5 px-2 text-center transition-all cursor-pointer ${
                        selected
                          ? 'border-emerald-400/80 dark:border-emerald-500/50 bg-emerald-50/90 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 font-semibold'
                          : 'border-stone-200/80 dark:border-white/10 bg-white/60 dark:bg-white/4 text-[#575551] dark:text-stone-300 hover:border-stone-300 dark:hover:border-white/20'
                      }`}
                    >
                      <div className="text-[11px] leading-tight">{m.label}</div>
                      <div className="font-mono-code text-[10px] opacity-70">{m.mins}</div>
                    </button>
                  )
                })}
              </div>

              {/* Countdown Display */}
              <div className="rounded-2xl border border-stone-200/80 dark:border-white/10 bg-stone-50/80 dark:bg-white/4 px-4 py-5 text-center">
                <div className="font-mono-code tabular-nums text-4xl font-semibold tracking-tight text-[#191919] dark:text-stone-100">
                  {formatCountdown(studio.secondsLeft)}
                </div>
                <div className="mt-3 h-1.5 w-full rounded-full bg-stone-200/80 dark:bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                    style={{ width: `${Math.min(100, Math.max(0, studio.pomoProgress * 100))}%` }}
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={studio.togglePomo}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                      studio.pomoRunning
                        ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-400/40 hover:bg-amber-500/25'
                        : 'bg-[#191919] dark:bg-stone-100 text-white dark:text-[#191919] hover:opacity-90'
                    }`}
                  >
                    {studio.pomoRunning ? (
                      <>
                        <Pause className="w-3.5 h-3.5" />
                        <span>Tạm dừng</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" />
                        <span>Bắt đầu</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={studio.resetPomo}
                    title="Đặt lại đồng hồ"
                    aria-label="Đặt lại đồng hồ"
                    className="inline-flex items-center justify-center rounded-xl border border-stone-200/80 dark:border-white/12 bg-white dark:bg-white/8 p-1.5 text-[#575551] dark:text-stone-300 hover:text-[#191919] dark:hover:text-white transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={studio.playTestChime}
                    title="Nghe thử tiếng chuông"
                    aria-label="Nghe thử tiếng chuông"
                    className="inline-flex items-center justify-center rounded-xl border border-stone-200/80 dark:border-white/12 bg-white dark:bg-white/8 p-1.5 text-[#575551] dark:text-stone-300 hover:text-[#191919] dark:hover:text-white transition-colors cursor-pointer"
                  >
                    <Bell className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Footer options */}
              <div className="flex items-center justify-between gap-2 text-[11px] text-[#6b6965] dark:text-stone-400 px-1">
                <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={studio.autoMuteOnFinish}
                    onChange={(e) => studio.setAutoMuteOnFinish(e.target.checked)}
                    className="rounded accent-emerald-600 cursor-pointer"
                  />
                  <span>Tự tắt âm khi hết giờ</span>
                </label>
                <span className="font-mono-code text-[10.5px]">
                  Đã xong: {studio.completedSessions}
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
