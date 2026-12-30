import { Lock, Unlock } from 'lucide-react'
import { PROFILE } from '../../data/portal'

interface PortalFooterProps {
  isPrivateUnlocked: boolean
  onOpenUnlockModal: () => void
  onLockPrivate: () => void
  totalShortcutCount: number
  isMac: boolean
}

export function PortalFooter({
  isPrivateUnlocked,
  onOpenUnlockModal,
  onLockPrivate,
  totalShortcutCount,
  isMac,
}: PortalFooterProps) {
  const shortcutFooter = isMac ? '⌘ + K' : 'Ctrl + K'

  return (
    <footer className="mt-4 pt-7 border-t border-stone-300/50 dark:border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#6b6965] dark:text-stone-400">
      <div className="flex items-center gap-2">
        <span className="font-serif-editorial italic text-sm text-stone-700 dark:text-stone-300">
          {PROFILE.name}
        </span>
        <span className="text-stone-300 dark:text-stone-700">·</span>
        <span className="font-mono-code text-[11.5px]">
          © {new Date().getFullYear()} {PROFILE.domain}
        </span>
        <button
          type="button"
          onClick={isPrivateUnlocked ? onLockPrivate : onOpenUnlockModal}
          title={
            isPrivateUnlocked
              ? 'Khóa không gian riêng tư'
              : 'Mở khóa không gian riêng tư'
          }
          aria-label={
            isPrivateUnlocked
              ? 'Khóa không gian riêng tư'
              : 'Mở khóa không gian riêng tư'
          }
          className="p-1 rounded text-stone-400/70 dark:text-stone-600 hover:text-stone-700 dark:hover:text-stone-300 transition-colors cursor-pointer"
        >
          {isPrivateUnlocked ? (
            <Unlock className="w-3 h-3" />
          ) : (
            <Lock className="w-3 h-3" />
          )}
        </button>
      </div>

      <div className="hidden sm:flex items-center gap-2">
        <span>Phím tắt:</span>
        <kbd className="scene-plaque font-mono-code text-[10.5px] px-1.5 py-0.5 rounded border">
          1–{totalShortcutCount}
        </kbd>
        <span>mở ứng dụng</span>
        <span className="text-stone-300 dark:text-stone-700">·</span>
        <kbd className="scene-plaque font-mono-code text-[10.5px] px-1.5 py-0.5 rounded border">
          {shortcutFooter}
        </kbd>
        <span>tìm kiếm</span>
      </div>
    </footer>
  )
}
