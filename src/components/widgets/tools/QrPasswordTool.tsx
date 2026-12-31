import { useCallback, useEffect, useState } from 'react'
import { Check, Copy, Download, RefreshCw } from 'lucide-react'
import QRCode from 'qrcode'

type SubMode = 'qr' | 'password'

const QR_CACHE = new Map<string, string>()

function generateSecurePassword(
  length: number,
  useUpper: boolean,
  useNumbers: boolean,
  useSymbols: boolean,
): string {
  const lower = 'abcdefghijkmnopqrstuvwxyz'
  const upper = 'ABCDEFGHJKLMNPQRSTUVWXYZ'
  const nums = '23456789'
  const syms = '!@#$%^&*_-+='

  let pool = lower
  const guaranteed: string[] = []
  if (useUpper) {
    pool += upper
    guaranteed.push(upper)
  }
  if (useNumbers) {
    pool += nums
    guaranteed.push(nums)
  }
  if (useSymbols) {
    pool += syms
    guaranteed.push(syms)
  }

  const randByte = (max: number) => {
    const arr = new Uint32Array(1)
    crypto.getRandomValues(arr)
    return arr[0] % max
  }

  const chars: string[] = []
  for (const set of guaranteed) {
    chars.push(set[randByte(set.length)])
  }
  while (chars.length < length) {
    chars.push(pool[randByte(pool.length)])
  }
  // Fisher-Yates shuffle
  for (let i = chars.length - 1; i > 0; i--) {
    const j = randByte(i + 1)
    ;[chars[i], chars[j]] = [chars[j], chars[i]]
  }
  return chars.join('')
}

export function QrPasswordTool() {
  const [mode, setMode] = useState<SubMode>('qr')

  // QR state
  const [qrInput, setQrInput] = useState('https://datvu.io.vn')
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(
    () => QR_CACHE.get('https://datvu.io.vn') ?? null,
  )

  // Password state
  const [length, setLength] = useState(18)
  const [useUpper, setUseUpper] = useState(true)
  const [useNumbers, setUseNumbers] = useState(true)
  const [useSymbols, setUseSymbols] = useState(true)
  const [password, setPassword] = useState(() =>
    generateSecurePassword(18, true, true, true),
  )
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    let cancelled = false
    const trimmed = qrInput.trim()
    if (!trimmed) {
      setQrDataUrl(null)
      return
    }
    const cached = QR_CACHE.get(trimmed)
    if (cached) {
      setQrDataUrl(cached)
      return
    }
    QRCode.toDataURL(trimmed, {
      width: 220,
      margin: 2,
      color: { dark: '#191919', light: '#ffffff' },
    })
      .then((url) => {
        if (QR_CACHE.size > 20) QR_CACHE.clear()
        QR_CACHE.set(trimmed, url)
        if (!cancelled) setQrDataUrl(url)
      })
      .catch(() => {
        if (!cancelled) setQrDataUrl(null)
      })
    return () => {
      cancelled = true
    }
  }, [qrInput])

  const regenerate = useCallback(
    (len = length, up = useUpper, num = useNumbers, sym = useSymbols) => {
      setPassword(generateSecurePassword(len, up, num, sym))
      setCopied(false)
    },
    [length, useUpper, useNumbers, useSymbols],
  )

  const copyPassword = () => {
    navigator.clipboard?.writeText(password).then(() => {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1400)
    })
  }

  const strengthLabel =
    length >= 16 && useUpper && useNumbers && useSymbols
      ? { text: 'Rất mạnh', cls: 'text-emerald-600 dark:text-emerald-400' }
      : length >= 12
        ? { text: 'Mạnh', cls: 'text-sky-600 dark:text-sky-400' }
        : { text: 'Trung bình', cls: 'text-amber-600 dark:text-amber-400' }

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-1 rounded-xl border border-stone-900/[0.05] dark:border-white/8 bg-stone-900/[0.035] dark:bg-white/[0.04] p-1">
        {[
          { id: 'qr' as const, label: 'Tạo mã QR' },
          { id: 'password' as const, label: 'Tạo mật khẩu' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMode(tab.id)}
            className={`rounded-lg py-1.5 text-[11.5px] font-medium transition-colors cursor-pointer ${
              mode === tab.id
                ? 'bg-white dark:bg-white/14 text-[#191919] dark:text-stone-100 shadow-2xs'
                : 'text-[#6b6965] dark:text-stone-400 hover:text-[#191919] dark:hover:text-stone-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {mode === 'qr' ? (
        <div className="space-y-3">
          <input
            value={qrInput}
            onChange={(e) => setQrInput(e.target.value)}
            placeholder="Dán link hoặc đoạn chữ cần tạo mã QR…"
            className="w-full rounded-xl border border-stone-200/80 dark:border-white/12 bg-white/65 dark:bg-white/6 px-3 py-2 text-xs text-[#191919] dark:text-stone-100 outline-none focus:border-emerald-500/70 focus:ring-2 focus:ring-emerald-500/15"
          />

          <div className="flex flex-col items-center justify-center rounded-2xl border border-stone-200/70 dark:border-white/10 bg-white/85 dark:bg-white/[0.04] py-5 px-4 shadow-[0_2px_12px_-6px_rgba(0,0,0,0.06)]">
            {qrDataUrl ? (
              <>
                <img
                  src={qrDataUrl}
                  alt="Mã QR"
                  className="w-40 h-40 rounded-xl border border-stone-200/80 bg-white p-1.5 shadow-xs"
                />
                <a
                  href={qrDataUrl}
                  download="qr-code.png"
                  className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-[#191919] dark:bg-stone-100 text-white dark:text-[#191919] px-3.5 py-1.5 text-xs font-medium hover:opacity-90 transition-opacity"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Tải ảnh QR (PNG)</span>
                </a>
              </>
            ) : (
              <p className="text-xs text-stone-400">Nhập nội dung để tạo mã QR tức thì</p>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="rounded-2xl border border-stone-200/70 dark:border-white/10 bg-white/85 dark:bg-white/[0.04] px-4 py-3 shadow-[0_2px_12px_-6px_rgba(0,0,0,0.06)]">
            <div className="flex items-center justify-between text-[10.5px] font-medium uppercase tracking-wider text-stone-400 mb-1">
              <span>Mật khẩu ngẫu nhiên</span>
              <span className={`font-semibold ${strengthLabel.cls}`}>
                {strengthLabel.text}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <div className="font-mono-code text-sm font-semibold text-[#191919] dark:text-stone-100 break-all select-all">
                {password}
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => regenerate()}
                  title="Tạo mật khẩu mới"
                  aria-label="Tạo mật khẩu mới"
                  className="p-1.5 rounded-lg border border-stone-200/80 dark:border-white/12 bg-white dark:bg-white/8 text-stone-500 hover:text-[#191919] dark:text-stone-300 dark:hover:text-white cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={copyPassword}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#191919] dark:bg-stone-100 text-white dark:text-[#191919] px-2.5 py-1.5 text-xs font-medium hover:opacity-90 cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Đã chép' : 'Chép'}</span>
                </button>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-stone-200/70 dark:border-white/10 bg-white/85 dark:bg-white/[0.04] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-stone-600 dark:text-stone-300">Độ dài</span>
              <span className="font-mono-code font-semibold text-[#191919] dark:text-stone-100">
                {length} ký tự
              </span>
            </div>
            <input
              type="range"
              min={10}
              max={32}
              value={length}
              onChange={(e) => {
                const next = Number(e.target.value)
                setLength(next)
                regenerate(next, useUpper, useNumbers, useSymbols)
              }}
              className="w-full accent-emerald-600 dark:accent-emerald-400 h-1.5 cursor-pointer"
            />
            <div className="flex flex-wrap gap-3 pt-1 text-xs text-stone-600 dark:text-stone-300">
              <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={useUpper}
                  onChange={(e) => {
                    setUseUpper(e.target.checked)
                    regenerate(length, e.target.checked, useNumbers, useSymbols)
                  }}
                  className="accent-emerald-600 cursor-pointer"
                />
                <span>Chữ hoa (A-Z)</span>
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={useNumbers}
                  onChange={(e) => {
                    setUseNumbers(e.target.checked)
                    regenerate(length, useUpper, e.target.checked, useSymbols)
                  }}
                  className="accent-emerald-600 cursor-pointer"
                />
                <span>Số (0-9)</span>
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={useSymbols}
                  onChange={(e) => {
                    setUseSymbols(e.target.checked)
                    regenerate(length, useUpper, useNumbers, e.target.checked)
                  }}
                  className="accent-emerald-600 cursor-pointer"
                />
                <span>Ký tự (!@#)</span>
              </label>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
