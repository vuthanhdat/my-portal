import { LayoutGrid, List, Lock } from 'lucide-react'
import type { ViewMode } from '../../lib/themes'

interface WorkspaceToolbarProps {
  pillars: string[]
  selectedPillar: string
  onSelectPillar: (pillar: string) => void
  isPrivateUnlocked: boolean
  viewMode: ViewMode
  onChangeViewMode: (mode: ViewMode) => void
}

export function WorkspaceToolbar({
  pillars,
  selectedPillar,
  onSelectPillar,
  isPrivateUnlocked,
  viewMode,
  onChangeViewMode,
}: WorkspaceToolbarProps) {
  const pillClass = (active: boolean) =>
    `shrink-0 whitespace-nowrap px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
      active
        ? 'bg-[#191919] dark:bg-stone-100 text-white dark:text-[#191919] shadow-2xs'
        : 'text-stone-600 dark:text-stone-300 hover:text-[#191919] dark:hover:text-white'
    }`

  return (
    <div className="pt-5 sm:pt-10 pb-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
      <div className="scene-plaque flex flex-nowrap overflow-x-auto no-scrollbar sm:flex-wrap items-center gap-1 rounded-xl border p-1">
        <button
          type="button"
          onClick={() => onSelectPillar('ALL')}
          className={pillClass(selectedPillar === 'ALL')}
        >
          Tất cả
        </button>

        {isPrivateUnlocked && (
          <button
            type="button"
            onClick={() => onSelectPillar('__PRIVATE__')}
            className={`inline-flex items-center gap-1 ${pillClass(selectedPillar === '__PRIVATE__')}`}
          >
            <Lock className="w-3 h-3" />
            <span>Riêng tư</span>
          </button>
        )}

        {pillars.map((pillar) => (
          <button
            key={pillar}
            type="button"
            onClick={() => onSelectPillar(pillar)}
            className={pillClass(selectedPillar === pillar)}
          >
            {pillar}
          </button>
        ))}
      </div>

      <div
        role="group"
        aria-label="Chế độ hiển thị"
        className="scene-plaque self-start sm:self-auto inline-flex items-center rounded-xl border p-1 shrink-0"
      >
        <button
          type="button"
          onClick={() => onChangeViewMode('bento')}
          title="Chế độ Bento trực quan"
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
            viewMode === 'bento'
              ? 'bg-stone-900/10 dark:bg-white/15 text-[#191919] dark:text-white'
              : 'text-stone-600 dark:text-stone-400 hover:text-[#191919] dark:hover:text-stone-200'
          }`}
        >
          <LayoutGrid className="w-3.5 h-3.5" />
          <span>Bento</span>
        </button>
        <button
          type="button"
          onClick={() => onChangeViewMode('index')}
          title="Chế độ Danh mục tinh gọn"
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
            viewMode === 'index'
              ? 'bg-stone-900/10 dark:bg-white/15 text-[#191919] dark:text-white'
              : 'text-stone-600 dark:text-stone-400 hover:text-[#191919] dark:hover:text-stone-200'
          }`}
        >
          <List className="w-3.5 h-3.5" />
          <span>Danh mục</span>
        </button>
      </div>
    </div>
  )
}
