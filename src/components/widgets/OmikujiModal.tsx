import { useEffect, useState } from 'react'
import { Briefcase, Coins, Heart, RefreshCw, Sparkles, Trees, Users, X } from 'lucide-react'
import { getOmikujiRank } from '../../data/omikuji'
import type { OmikujiController } from '../../hooks/useOmikuji'

interface OmikujiModalProps {
  open: boolean
  onClose: () => void
  omikuji: OmikujiController
  isPrivateUnlocked: boolean
}

export function OmikujiModal({
  open,
  onClose,
  omikuji,
  isPrivateUnlocked,
}: OmikujiModalProps) {
  const [shaking, setShaking] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  const { fortune } = omikuji
  const rank = fortune ? getOmikujiRank(fortune.rankId) : null
  const isCaution = rank?.tier === 'caution'

  const handleShakeAndDraw = () => {
    if (shaking) return
    setShaking(true)
    window.setTimeout(() => {
      omikuji.drawFortune()
      setShaking(false)
    }, 680)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-slate-950/30 dark:bg-black/60 backdrop-blur-md animate-backdrop-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Rút quẻ Omikuji song ngữ"
    >
      <div
        className="relative w-full max-w-md max-h-[90dvh] overflow-y-auto rounded-[24px] sm:rounded-[28px] border border-white/75 dark:border-rose-900/45 bg-[#fcfaf4]/94 sm:bg-[#fcfaf4]/84 dark:bg-[#14131c]/94 sm:dark:bg-[#14131c]/84 sm:backdrop-blur-2xl sm:saturate-150 text-[#2c2b28] dark:text-stone-200 shadow-[0_24px_70px_-16px_rgba(15,23,42,0.3),inset_0_1px_0_rgba(255,255,255,0.85)] dark:shadow-[0_28px_80px_-16px_rgba(0,0,0,0.78),inset_0_1px_0_rgba(255,255,255,0.1)] animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-start justify-between px-5 sm:px-6 pt-5 pb-2.5">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-mono-code uppercase tracking-[0.14em] text-rose-600/80 dark:text-rose-400/85">
              <span className="inline-flex h-1.5 w-1.5 rounded-full bg-rose-500" />
              <span>OMIKUJI · DAILY FORTUNE</span>
            </div>
            <h2 className="mt-0.5 font-serif-editorial text-xl font-medium tracking-[-0.02em] text-[#191919] dark:text-stone-100 leading-snug">
              おみくじ · Quẻ đầu ngày
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-stone-200/80 dark:border-white/12 bg-white/65 dark:bg-white/6 text-stone-500 hover:text-[#191919] dark:text-stone-400 dark:hover:text-white transition-all cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="px-5 pb-5 pt-2">
          {!fortune || !rank ? (
            /* Draw Box State */
            <div className="rounded-2xl border border-dashed border-rose-300/70 dark:border-rose-800/60 bg-rose-50/40 dark:bg-rose-950/20 px-6 py-8 text-center">
              <div
                className={`mx-auto mb-5 w-24 h-36 flex items-center justify-center ${
                  shaking ? 'animate-omikuji-shake' : ''
                }`}
              >
                <svg viewBox="0 0 96 144" className="w-full h-full drop-shadow-md" fill="none">
                  {/* Emerging bamboo stick */}
                  <rect
                    x="45"
                    y="6"
                    width="6"
                    height="32"
                    rx="2"
                    fill="#fde68a"
                    stroke="#92400e"
                    strokeWidth="1.5"
                  />
                  {/* Hexagonal wooden Omikuji box */}
                  <polygon
                    points="22,30 74,30 82,42 82,126 74,136 22,136 14,126 14,42"
                    fill="#d97706"
                    fillOpacity="0.22"
                    stroke="#b45309"
                    strokeWidth="2.5"
                  />
                  <rect
                    x="22"
                    y="30"
                    width="52"
                    height="106"
                    fill="#fef3c7"
                    stroke="#b45309"
                    strokeWidth="2.2"
                  />
                  {/* Top & bottom vermilion bands */}
                  <rect x="22" y="30" width="52" height="10" fill="#dc2626" />
                  <rect x="22" y="126" width="52" height="10" fill="#dc2626" />
                  {/* Vertical Kanji */}
                  <text
                    x="48"
                    y="64"
                    textAnchor="middle"
                    fill="#991b1b"
                    fontSize="16"
                    fontWeight="700"
                  >
                    御
                  </text>
                  <text
                    x="48"
                    y="87"
                    textAnchor="middle"
                    fill="#991b1b"
                    fontSize="16"
                    fontWeight="700"
                  >
                    神
                  </text>
                  <text
                    x="48"
                    y="110"
                    textAnchor="middle"
                    fill="#991b1b"
                    fontSize="16"
                    fontWeight="700"
                  >
                    籤
                  </text>
                </svg>
              </div>

              <p className="text-xs font-medium text-stone-700 dark:text-stone-200">
                心を落ち着けて、今日の一枚を引きましょう
              </p>
              <p className="text-xs text-stone-500 dark:text-stone-400 mt-1 mb-5">
                Thả lỏng một nhịp rồi lắc ống rút lá quẻ cho hôm nay
              </p>

              <button
                type="button"
                disabled={shaking}
                onClick={handleShakeAndDraw}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white px-5 py-2.5 text-xs font-semibold shadow-md shadow-rose-600/20 disabled:opacity-70 transition-all cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{shaking ? 'Đang lắc ống quẻ…' : 'おみくじを引く · Rút quẻ hôm nay'}</span>
              </button>
            </div>
          ) : (
            /* Revealed Bilingual Washi Slip */
            <div className="space-y-3.5">
              {/* Outer shrine slip header */}
              <div className="relative rounded-2xl border-2 border-double border-rose-300/90 dark:border-rose-800/70 bg-white/85 dark:bg-white/4 px-4 py-4 text-center">
                <div className="flex items-center justify-between text-[10.5px] font-mono-code text-stone-400 dark:text-stone-500 mb-1">
                  <span>第 {fortune.slipNumber} 番</span>
                  <span>{fortune.dateKey}</span>
                </div>

                <div className={`text-4xl font-serif-editorial font-bold tracking-wider ${rank.accentClass}`}>
                  {rank.kanji}
                </div>
                <div className="mt-1 flex items-center justify-center gap-2">
                  <span className="text-[11px] text-stone-500 dark:text-stone-400">
                    {rank.reading}
                  </span>
                  <span className="text-stone-300 dark:text-stone-600">·</span>
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${rank.badgeClass}`}
                  >
                    {rank.vi}
                  </span>
                </div>

                {/* Mindful bilingual verse */}
                <div className="mt-3 pt-3 border-t border-stone-200/70 dark:border-white/10 space-y-1">
                  <p className="text-xs font-medium text-[#191919] dark:text-stone-100 leading-relaxed">
                    {fortune.verse.ja}
                  </p>
                  <p className="text-xs text-[#6b6965] dark:text-stone-400 leading-relaxed">
                    {fortune.verse.vi}
                  </p>
                </div>
              </div>

              {/* 4 Practical Bilingual Categories */}
              <div className="grid grid-cols-1 gap-2">
                {[
                  { icon: Briefcase, ja: '仕事', vi: 'Công việc', item: fortune.work },
                  { icon: Coins, ja: '金運', vi: 'Tài chính', item: fortune.finance },
                  { icon: Heart, ja: '健康', vi: 'Sức khỏe', item: fortune.health },
                  { icon: Users, ja: '縁談', vi: 'Quan hệ', item: fortune.relation },
                ].map(({ icon: Icon, ja, vi, item }) => (
                  <div
                    key={ja}
                    className="rounded-xl border border-stone-200/80 dark:border-white/10 bg-white/75 dark:bg-white/4 px-3 py-2.5"
                  >
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#191919] dark:text-stone-200 mb-1">
                      <Icon className="w-3.5 h-3.5 text-rose-500 dark:text-rose-400 shrink-0" />
                      <span>{ja}</span>
                      <span className="text-stone-300 dark:text-stone-600">·</span>
                      <span className="text-stone-600 dark:text-stone-300">{vi}</span>
                    </div>
                    <p className="text-[12px] text-[#2c2b28] dark:text-stone-200 leading-relaxed">
                      {item.ja}
                    </p>
                    <p className="text-[11.5px] text-[#6b6965] dark:text-stone-400 leading-relaxed mt-0.5">
                      {item.vi}
                    </p>
                  </div>
                ))}
              </div>

              {/* Lucky color & micro-action */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="rounded-xl border border-stone-200/80 dark:border-white/10 bg-stone-50/80 dark:bg-white/4 px-3 py-2">
                  <div className="text-[10px] font-mono-code uppercase tracking-wider text-stone-400">
                    ラッキーカラー · Màu may mắn
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-xs font-medium text-[#191919] dark:text-stone-100">
                    <span
                      className="w-3.5 h-3.5 rounded-full shrink-0 border border-black/15"
                      style={{ backgroundColor: fortune.luckyColor.hex }}
                    />
                    <span className="truncate">
                      {fortune.luckyColor.ja} · {fortune.luckyColor.vi}
                    </span>
                  </div>
                </div>

                <div className="rounded-xl border border-stone-200/80 dark:border-white/10 bg-stone-50/80 dark:bg-white/4 px-3 py-2">
                  <div className="text-[10px] font-mono-code uppercase tracking-wider text-stone-400">
                    おすすめ · Gợi ý nhỏ
                  </div>
                  <div className="mt-1 text-[11.5px] text-[#191919] dark:text-stone-100 leading-snug">
                    <div>{fortune.luckyAction.ja}</div>
                    <div className="text-[11px] text-stone-500 dark:text-stone-400">
                      {fortune.luckyAction.vi}
                    </div>
                  </div>
                </div>
              </div>

              {/* Tie bad luck ritual (Musubi) if Hung / Dai Hung */}
              {isCaution && (
                <div className="rounded-xl border border-rose-200/80 dark:border-rose-900/50 bg-rose-50/70 dark:bg-rose-950/30 px-3 py-2.5 flex flex-wrap items-center justify-between gap-2">
                  {fortune.tied ? (
                    <>
                      <div className="text-[11.5px] text-rose-800 dark:text-rose-200">
                        <div>悪い運を枝に結びました</div>
                        <div className="text-[11px] opacity-80">
                          Đã buộc quẻ lên cành cây xả xui — chúc bạn một ngày bình an!
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={omikuji.resetForRedraw}
                        className="inline-flex items-center gap-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white px-2.5 py-1.5 text-[11px] font-medium cursor-pointer"
                      >
                        <RefreshCw className="w-3 h-3" />
                        <span>Rút lại quẻ mới</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <span className="text-[11px] text-rose-800 dark:text-rose-200">
                        Theo phong tục Nhật, quẻ Hung có thể buộc lên cây để xả xui
                      </span>
                      <button
                        type="button"
                        onClick={omikuji.tieBadFortune}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white px-3 py-1.5 text-[11px] font-semibold cursor-pointer"
                      >
                        <Trees className="w-3.5 h-3.5" />
                        <span>結び · Buộc quẻ lên cây</span>
                      </button>
                    </>
                  )}
                </div>
              )}

              {/* Admin test redraw button when Private Space is unlocked */}
              {isPrivateUnlocked && (
                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    onClick={handleShakeAndDraw}
                    className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-medium text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 hover:bg-stone-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Rút thử quẻ khác (Admin)</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
