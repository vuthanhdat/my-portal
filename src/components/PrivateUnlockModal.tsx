import { useEffect, useRef, useState } from 'react'
import { Eye, EyeOff, Lock, X } from 'lucide-react'

interface PrivateUnlockModalProps {
  open: boolean
  onClose: () => void
  onUnlock: (password: string) => Promise<{ ok: boolean; error?: string }>
}

export function PrivateUnlockModal({
  open,
  onClose,
  onUnlock,
}: PrivateUnlockModalProps) {
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) {
      setPassword('')
      setShowPassword(false)
      setError(null)
      setSubmitting(false)
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!password.trim() || submitting) return

    setSubmitting(true)
    setError(null)
    const result = await onUnlock(password)
    setSubmitting(false)

    if (result.ok) {
      onClose()
    } else {
      setError(result.error || 'Không thể mở khóa.')
      inputRef.current?.select()
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[18vh] px-4 bg-black/45 dark:bg-black/65 backdrop-blur-xs animate-backdrop-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="private-unlock-title"
    >
      <div
        className="w-full max-w-sm rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#222220] text-[#37352f] dark:text-stone-200 shadow-2xl overflow-hidden animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-stone-200/80 dark:border-stone-800">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300">
              <Lock className="w-4 h-4" />
            </div>
            <h2
              id="private-unlock-title"
              className="text-sm font-semibold text-[#191919] dark:text-stone-100"
            >
              Không gian riêng tư
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="p-1 rounded-md text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="private-portal-password"
              className="block text-xs text-[#6b6965] dark:text-stone-400"
            >
              Nhập mật khẩu để hiển thị các ứng dụng cá nhân
            </label>
            <div className="relative">
              <input
                ref={inputRef}
                id="private-portal-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  if (error) setError(null)
                }}
                placeholder="Mật khẩu..."
                disabled={submitting}
                className="w-full rounded-lg border border-stone-200 dark:border-stone-700 bg-stone-50/50 dark:bg-stone-900/60 pl-3 pr-9 py-2 text-sm text-[#191919] dark:text-stone-100 placeholder:text-stone-400 dark:placeholder:text-stone-500 outline-none focus:border-stone-400 dark:focus:border-stone-500 focus:bg-white dark:focus:bg-stone-900 transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-stone-400 hover:text-stone-600 dark:hover:text-stone-300 transition-colors cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
            {error && <p className="text-xs text-rose-600 dark:text-rose-400">{error}</p>}
          </div>

          <div className="flex items-center justify-between gap-3 pt-1">
            <span className="text-[11px] text-stone-500 dark:text-stone-400">
              Tự nhớ 30 ngày trên trình duyệt này
            </span>
            <button
              type="submit"
              disabled={submitting || !password.trim()}
              className="rounded-lg bg-[#191919] dark:bg-stone-100 px-3.5 py-1.5 text-xs font-medium text-white dark:text-[#191919] hover:bg-[#37352f] dark:hover:bg-stone-200 disabled:opacity-40 transition-colors cursor-pointer"
            >
              {submitting ? 'Đang kiểm tra...' : 'Mở khóa'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
