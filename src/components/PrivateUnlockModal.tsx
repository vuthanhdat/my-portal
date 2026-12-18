import { useEffect, useRef, useState } from 'react'
import { Lock, X } from 'lucide-react'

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
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) {
      setPassword('')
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
      className="fixed inset-0 z-50 flex items-start justify-center pt-[18vh] px-4 bg-black/40 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-2xl border border-stone-200 bg-white text-[#37352f] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-stone-200/80">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-stone-100 text-stone-600">
              <Lock className="w-4 h-4" />
            </div>
            <h2 className="text-sm font-semibold text-[#191919]">
              Không gian riêng tư
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="p-1 rounded-md text-stone-400 hover:text-stone-700 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="private-portal-password"
              className="block text-xs text-[#787774]"
            >
              Nhập mật khẩu để hiển thị các ứng dụng cá nhân
            </label>
            <input
              ref={inputRef}
              id="private-portal-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                if (error) setError(null)
              }}
              placeholder="Mật khẩu..."
              disabled={submitting}
              className="w-full rounded-lg border border-stone-200 bg-stone-50/50 px-3 py-2 text-sm text-[#191919] outline-none focus:border-stone-400 focus:bg-white transition-colors"
            />
            {error && <p className="text-xs text-rose-600">{error}</p>}
          </div>

          <div className="flex items-center justify-between gap-3 pt-1">
            <span className="text-[11px] text-stone-400">
              Tự nhớ 30 ngày trên trình duyệt này
            </span>
            <button
              type="submit"
              disabled={submitting || !password.trim()}
              className="rounded-lg bg-[#191919] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#37352f] disabled:opacity-40 transition-colors cursor-pointer"
            >
              {submitting ? 'Đang kiểm tra...' : 'Mở khóa'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
