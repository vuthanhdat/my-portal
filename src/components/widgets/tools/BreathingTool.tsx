import { useEffect, useState } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'

type BreathingPatternId = 'box' | 'relax'

interface BreathingStep {
  label: string
  seconds: number
  scale: number
}

const PATTERNS: Record<
  BreathingPatternId,
  { name: string; desc: string; steps: BreathingStep[] }
> = {
  box: {
    name: 'Box 4-4-4-4',
    desc: 'Cân bằng & tập trung sâu',
    steps: [
      { label: 'Hít vào', seconds: 4, scale: 1.32 },
      { label: 'Giữ hơi', seconds: 4, scale: 1.32 },
      { label: 'Thở ra', seconds: 4, scale: 0.78 },
      { label: 'Thả lỏng', seconds: 4, scale: 0.78 },
    ],
  },
  relax: {
    name: 'Thư giãn 4-7-8',
    desc: 'Giảm căng thẳng & dịu mắt',
    steps: [
      { label: 'Hít vào', seconds: 4, scale: 1.34 },
      { label: 'Giữ hơi', seconds: 7, scale: 1.34 },
      { label: 'Thở ra chậm', seconds: 8, scale: 0.76 },
    ],
  },
}

export function BreathingTool() {
  const [patternId, setPatternId] = useState<BreathingPatternId>('box')
  const [running, setRunning] = useState(false)
  const [stepIdx, setStepIdx] = useState(0)
  const [secLeft, setSecLeft] = useState(PATTERNS.box.steps[0].seconds)
  const [cycles, setCycles] = useState(0)

  const pattern = PATTERNS[patternId]
  const currentStep = pattern.steps[stepIdx] ?? pattern.steps[0]

  const switchPattern = (id: BreathingPatternId) => {
    setPatternId(id)
    setRunning(false)
    setStepIdx(0)
    setSecLeft(PATTERNS[id].steps[0].seconds)
    setCycles(0)
  }

  const reset = () => {
    setRunning(false)
    setStepIdx(0)
    setSecLeft(pattern.steps[0].seconds)
    setCycles(0)
  }

  useEffect(() => {
    if (!running) return
    const timer = window.setInterval(() => {
      setSecLeft((prev) => {
        if (prev <= 1) {
          setStepIdx((curIdx) => {
            const nextIdx = (curIdx + 1) % pattern.steps.length
            if (nextIdx === 0) setCycles((c) => c + 1)
            setSecLeft(pattern.steps[nextIdx].seconds)
            return nextIdx
          })
          return 1
        }
        return prev - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [running, pattern])

  return (
    <div className="space-y-3.5">
      <div className="grid grid-cols-2 gap-1.5">
        {(['box', 'relax'] as const).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => switchPattern(id)}
            className={`rounded-xl border px-2.5 py-1.5 text-left transition-all cursor-pointer ${
              patternId === id
                ? 'border-sky-400/80 dark:border-sky-500/50 bg-sky-50/80 dark:bg-sky-950/40 text-sky-900 dark:text-sky-200'
                : 'border-stone-200/80 dark:border-white/10 bg-white/60 dark:bg-white/4 text-[#575551] dark:text-stone-300'
            }`}
          >
            <div className="text-xs font-semibold">{PATTERNS[id].name}</div>
            <div className="text-[10.5px] opacity-75">{PATTERNS[id].desc}</div>
          </button>
        ))}
      </div>

      {/* Animated breathing orb */}
      <div className="relative flex flex-col items-center justify-center rounded-2xl border border-white/80 dark:border-white/10 bg-white/55 dark:bg-white/[0.04] backdrop-blur-md py-7 shadow-[0_2px_12px_-6px_rgba(0,0,0,0.08)]">
        <div className="relative w-32 h-32 flex items-center justify-center">
          <div
            style={{
              transform: `scale(${running ? currentStep.scale : 0.95})`,
              transitionDuration: `${running ? currentStep.seconds * 900 : 400}ms`,
            }}
            className="absolute inset-4 rounded-full bg-gradient-to-br from-sky-300/60 via-teal-300/50 to-emerald-300/60 dark:from-sky-400/35 dark:via-teal-400/30 dark:to-emerald-400/35 blur-md transition-transform ease-in-out"
          />
          <div
            style={{
              transform: `scale(${running ? currentStep.scale : 0.95})`,
              transitionDuration: `${running ? currentStep.seconds * 900 : 400}ms`,
            }}
            className="relative w-24 h-24 rounded-full border border-sky-400/50 dark:border-sky-300/35 bg-white/85 dark:bg-[#141a2b]/85 backdrop-blur-md flex flex-col items-center justify-center shadow-sm transition-transform ease-in-out"
          >
            <span className="text-xs font-semibold text-[#191919] dark:text-stone-100">
              {running ? currentStep.label : 'Sẵn sàng'}
            </span>
            <span className="mt-0.5 font-mono-code tabular-nums text-base font-bold text-emerald-600 dark:text-emerald-400">
              {running ? `${secLeft}s` : '1 phút'}
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              running
                ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-400/40'
                : 'bg-[#191919] dark:bg-stone-100 text-white dark:text-[#191919] hover:opacity-90'
            }`}
          >
            {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{running ? 'Tạm dừng' : 'Bắt đầu thở'}</span>
          </button>
          <button
            type="button"
            onClick={reset}
            aria-label="Đặt lại"
            className="p-1.5 rounded-xl border border-stone-200 dark:border-white/12 bg-white dark:bg-white/8 text-stone-500 hover:text-stone-900 dark:text-stone-300 dark:hover:text-white cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="mt-2 text-[11px] font-mono-code text-stone-400">
          Chu kỳ hoàn thành: {cycles}
        </div>
      </div>
    </div>
  )
}
