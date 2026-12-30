import { useMemo, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import {
  computeCompoundInterest,
  evaluateMathExpression,
  formatVnNumber,
} from '../../../lib/safeCalc'

type CalcMode = 'expr' | 'percent' | 'compound'

export function QuickCalcTool() {
  const [mode, setMode] = useState<CalcMode>('expr')
  const [expr, setExpr] = useState('125tr * 1.12^5')
  const [copied, setCopied] = useState(false)

  // Percent change state
  const [oldVal, setOldVal] = useState('42500')
  const [newVal, setNewVal] = useState('48900')

  // Compound interest state
  const [principal, setPrincipal] = useState('100')
  const [monthly, setMonthly] = useState('10')
  const [rate, setRate] = useState('12')
  const [years, setYears] = useState('10')

  const exprResult = useMemo(() => evaluateMathExpression(expr), [expr])

  const pctResult = useMemo(() => {
    const a = Number(oldVal.replace(/,/g, ''))
    const b = Number(newVal.replace(/,/g, ''))
    if (!Number.isFinite(a) || !Number.isFinite(b) || a === 0) return null
    const diff = b - a
    const pct = (diff / Math.abs(a)) * 100
    return { diff, pct }
  }, [oldVal, newVal])

  const compoundResult = useMemo(() => {
    const p = Number(principal) || 0
    const m = Number(monthly) || 0
    const r = Number(rate) || 0
    const y = Math.min(80, Math.max(0, Number(years) || 0))
    return computeCompoundInterest(p, m, r, y)
  }, [principal, monthly, rate, years])

  const handleCopy = (val: string) => {
    navigator.clipboard?.writeText(val).then(() => {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1200)
    })
  }

  return (
    <div className="space-y-3">
      {/* Sub-mode tabs */}
      <div className="grid grid-cols-3 gap-1 rounded-xl border border-stone-900/[0.05] dark:border-white/8 bg-stone-900/[0.035] dark:bg-white/[0.04] p-1">
        {[
          { id: 'expr' as const, label: 'Tính nhanh' },
          { id: 'percent' as const, label: '% Lời / Lỗ' },
          { id: 'compound' as const, label: 'Lãi kép' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMode(tab.id)}
            className={`rounded-lg py-1.5 text-[11.5px] font-medium transition-all cursor-pointer ${
              mode === tab.id
                ? 'bg-white dark:bg-white/14 text-[#191919] dark:text-stone-100 shadow-2xs'
                : 'text-[#6b6965] dark:text-stone-400 hover:text-[#191919] dark:hover:text-stone-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {mode === 'expr' && (
        <div className="space-y-2.5">
          <div>
            <input
              value={expr}
              onChange={(e) => setExpr(e.target.value)}
              placeholder="VD: (50tr + 12k*100) * 1.15"
              className="w-full rounded-xl border border-stone-200 dark:border-white/15 bg-white/80 dark:bg-white/5 px-3 py-2.5 font-mono-code text-sm text-[#191919] dark:text-stone-100 outline-none focus:border-emerald-500"
            />
            <p className="mt-1 text-[10.5px] text-stone-400 dark:text-stone-500">
              Hỗ trợ <code className="font-mono-code">k</code> (nghìn),{' '}
              <code className="font-mono-code">tr / m</code> (triệu),{' '}
              <code className="font-mono-code">ty / b</code> (tỷ),{' '}
              <code className="font-mono-code">^</code> (lũy thừa),{' '}
              <code className="font-mono-code">%</code>
            </p>
          </div>

          <div className="flex items-center justify-between gap-2 rounded-2xl border border-white/80 dark:border-white/10 bg-white/62 dark:bg-white/[0.04] backdrop-blur-md px-4 py-3 shadow-[0_2px_12px_-6px_rgba(0,0,0,0.08)]">
            <div className="min-w-0">
              <div className="text-[10px] font-mono-code uppercase tracking-wider text-stone-400">
                Kết quả
              </div>
              <div className="font-mono-code text-xl font-semibold text-[#191919] dark:text-stone-100 truncate">
                {exprResult !== null ? formatVnNumber(exprResult, 4) : '—'}
              </div>
            </div>
            {exprResult !== null && (
              <button
                type="button"
                onClick={() => handleCopy(String(Number(exprResult.toFixed(4))))}
                className="inline-flex items-center gap-1 rounded-lg border border-stone-200 dark:border-white/12 bg-white dark:bg-white/8 px-2.5 py-1.5 text-xs font-medium text-[#575551] dark:text-stone-200 hover:text-[#191919] dark:hover:text-white cursor-pointer shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Đã chép' : 'Chép'}</span>
              </button>
            )}
          </div>
        </div>
      )}

      {mode === 'percent' && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            <label className="block">
              <span className="text-[11px] font-medium text-stone-500 dark:text-stone-400">
                Giá mua / Giá cũ
              </span>
              <input
                type="number"
                value={oldVal}
                onChange={(e) => setOldVal(e.target.value)}
                className="mt-1 w-full rounded-xl border border-stone-200 dark:border-white/15 bg-white/80 dark:bg-white/5 px-3 py-2 font-mono-code text-sm text-[#191919] dark:text-stone-100 outline-none focus:border-emerald-500"
              />
            </label>
            <label className="block">
              <span className="text-[11px] font-medium text-stone-500 dark:text-stone-400">
                Giá hiện tại / Giá mới
              </span>
              <input
                type="number"
                value={newVal}
                onChange={(e) => setNewVal(e.target.value)}
                className="mt-1 w-full rounded-xl border border-stone-200 dark:border-white/15 bg-white/80 dark:bg-white/5 px-3 py-2 font-mono-code text-sm text-[#191919] dark:text-stone-100 outline-none focus:border-emerald-500"
              />
            </label>
          </div>

          <div className="rounded-2xl border border-white/80 dark:border-white/10 bg-white/62 dark:bg-white/[0.04] backdrop-blur-md px-4 py-3 flex items-center justify-between shadow-[0_2px_12px_-6px_rgba(0,0,0,0.08)]">
            <div>
              <div className="text-[10px] font-mono-code uppercase tracking-wider text-stone-400">
                Thay đổi (%)
              </div>
              <div
                className={`font-mono-code text-2xl font-semibold ${
                  !pctResult
                    ? 'text-stone-400'
                    : pctResult.pct >= 0
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-rose-600 dark:text-rose-400'
                }`}
              >
                {pctResult
                  ? `${pctResult.pct >= 0 ? '+' : ''}${formatVnNumber(pctResult.pct, 2)}%`
                  : '—'}
              </div>
            </div>
            <div className="text-right">
              <div className="text-[10px] font-mono-code uppercase tracking-wider text-stone-400">
                Chênh lệch
              </div>
              <div className="font-mono-code text-sm font-medium text-[#191919] dark:text-stone-200">
                {pctResult
                  ? `${pctResult.diff >= 0 ? '+' : ''}${formatVnNumber(pctResult.diff, 2)}`
                  : '—'}
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === 'compound' && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <label className="block">
              <span className="text-[11px] text-stone-500 dark:text-stone-400">
                Vốn ban đầu (triệu)
              </span>
              <input
                type="number"
                value={principal}
                onChange={(e) => setPrincipal(e.target.value)}
                className="mt-1 w-full rounded-xl border border-stone-200 dark:border-white/15 bg-white/80 dark:bg-white/5 px-2.5 py-1.5 font-mono-code text-sm text-[#191919] dark:text-stone-100 outline-none focus:border-emerald-500"
              />
            </label>
            <label className="block">
              <span className="text-[11px] text-stone-500 dark:text-stone-400">
                Góp mỗi tháng (triệu)
              </span>
              <input
                type="number"
                value={monthly}
                onChange={(e) => setMonthly(e.target.value)}
                className="mt-1 w-full rounded-xl border border-stone-200 dark:border-white/15 bg-white/80 dark:bg-white/5 px-2.5 py-1.5 font-mono-code text-sm text-[#191919] dark:text-stone-100 outline-none focus:border-emerald-500"
              />
            </label>
            <label className="block">
              <span className="text-[11px] text-stone-500 dark:text-stone-400">
                Lãi suất (%/năm)
              </span>
              <input
                type="number"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
                className="mt-1 w-full rounded-xl border border-stone-200 dark:border-white/15 bg-white/80 dark:bg-white/5 px-2.5 py-1.5 font-mono-code text-sm text-[#191919] dark:text-stone-100 outline-none focus:border-emerald-500"
              />
            </label>
            <label className="block">
              <span className="text-[11px] text-stone-500 dark:text-stone-400">
                Số năm đầu tư
              </span>
              <input
                type="number"
                value={years}
                onChange={(e) => setYears(e.target.value)}
                className="mt-1 w-full rounded-xl border border-stone-200 dark:border-white/15 bg-white/80 dark:bg-white/5 px-2.5 py-1.5 font-mono-code text-sm text-[#191919] dark:text-stone-100 outline-none focus:border-emerald-500"
              />
            </label>
          </div>

          <div className="rounded-2xl border border-white/80 dark:border-white/10 bg-white/62 dark:bg-white/[0.04] backdrop-blur-md px-4 py-3 space-y-1.5 shadow-[0_2px_12px_-6px_rgba(0,0,0,0.08)]">
            <div className="flex items-baseline justify-between">
              <span className="text-[11px] text-stone-500 dark:text-stone-400">Tổng cuối kỳ</span>
              <span className="font-mono-code text-lg font-semibold text-emerald-600 dark:text-emerald-400">
                {formatVnNumber(compoundResult.finalAmount, 1)} triệu
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
              <span>Tổng vốn góp</span>
              <span className="font-mono-code">{formatVnNumber(compoundResult.totalPrincipal, 1)} triệu</span>
            </div>
            <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
              <span>Tiền lãi sinh ra</span>
              <span className="font-mono-code text-amber-600 dark:text-amber-400">
                +{formatVnNumber(compoundResult.totalInterest, 1)} triệu
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
