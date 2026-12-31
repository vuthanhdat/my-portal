import { useCallback, useEffect, useState } from 'react'
import {
  Bookmark,
  BookMarked,
  Loader2,
  Search,
  Shuffle,
  Trash2,
  Volume2,
  X,
} from 'lucide-react'
import {
  pickRandomJapaneseWord,
  type JapaneseWordEntry,
} from '../../data/japaneseWords'

const SAVED_WORDS_KEY = 'portal-saved-jp-words'
const JLPT_LEVEL_KEY = 'portal-jp-level'

type JlptFilter = 'all' | 'n5' | 'n4' | 'n3' | 'n2' | 'n1'

const JLPT_OPTIONS: { id: JlptFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'n5', label: 'N5' },
  { id: 'n4', label: 'N4' },
  { id: 'n3', label: 'N3' },
  { id: 'n2', label: 'N2' },
  { id: 'n1', label: 'N1' },
]

function loadJlptFilter(): JlptFilter {
  if (typeof window === 'undefined') return 'all'
  try {
    const saved = localStorage.getItem(JLPT_LEVEL_KEY) as JlptFilter | null
    if (saved && JLPT_OPTIONS.some((o) => o.id === saved)) return saved
  } catch {
    // Ignore
  }
  return 'all'
}

function loadSavedWords(): JapaneseWordEntry[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(SAVED_WORDS_KEY)
    const parsed = raw ? (JSON.parse(raw) as JapaneseWordEntry[]) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function speakJapanese(text: string): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
  try {
    window.speechSynthesis.cancel()
    const utter = new SpeechSynthesisUtterance(text)
    utter.lang = 'ja-JP'
    utter.rate = 0.92
    window.speechSynthesis.speak(utter)
  } catch {
    // Ignore speech synthesis errors
  }
}

export function JapaneseDictBar() {
  const [jlptFilter, setJlptFilter] = useState<JlptFilter>(loadJlptFilter)
  const [featured, setFeatured] = useState<JapaneseWordEntry>(() =>
    pickRandomJapaneseWord(),
  )
  const [shuffling, setShuffling] = useState(false)
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<JapaneseWordEntry[] | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showSaved, setShowSaved] = useState(false)
  const [savedWords, setSavedWords] = useState<JapaneseWordEntry[]>(loadSavedWords)

  const fetchLiveRandomWord = useCallback(async (level: JlptFilter) => {
    setShuffling(true)
    try {
      const res = await fetch(`/api/jisho?random=1&level=${encodeURIComponent(level)}`)
      if (res.ok) {
        const data = (await res.json()) as { entries?: JapaneseWordEntry[] }
        const first = data.entries?.[0]
        if (first && first.word) {
          setFeatured(first)
          return
        }
      }
      setFeatured((prev) => pickRandomJapaneseWord(prev.word))
    } catch {
      setFeatured((prev) => pickRandomJapaneseWord(prev.word))
    } finally {
      setShuffling(false)
    }
  }, [])

  // Fetch a live random word from Jisho's ~7,600+ JLPT pool on page open
  useEffect(() => {
    void fetchLiveRandomWord(jlptFilter)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleChangeLevel = (level: JlptFilter) => {
    setJlptFilter(level)
    try {
      localStorage.setItem(JLPT_LEVEL_KEY, level)
    } catch {
      // Ignore
    }
    void fetchLiveRandomWord(level)
  }

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_WORDS_KEY, JSON.stringify(savedWords))
    } catch {
      // Ignore storage errors
    }
  }, [savedWords])

  const isSaved = useCallback(
    (word: string) => savedWords.some((w) => w.word === word),
    [savedWords],
  )

  const toggleSave = useCallback((entry: JapaneseWordEntry) => {
    setSavedWords((prev) => {
      const exists = prev.some((w) => w.word === entry.word)
      if (exists) return prev.filter((w) => w.word !== entry.word)
      return [entry, ...prev].slice(0, 60)
    })
  }, [])

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = query.trim()
    if (!trimmed) {
      setResults(null)
      setError(null)
      return
    }
    setShowSaved(false)
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`/api/jisho?q=${encodeURIComponent(trimmed)}`)
      const data = (await res.json()) as {
        entries?: JapaneseWordEntry[]
        error?: string
      }
      if (!res.ok) {
        setError(data.error || 'Không thể tra cứu lúc này.')
        setResults([])
      } else {
        setResults(Array.isArray(data.entries) ? data.entries : [])
      }
    } catch {
      setError('Lỗi kết nối khi tra từ điển.')
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  const clearSearch = () => {
    setQuery('')
    setResults(null)
    setError(null)
  }

  const featuredSaved = isSaved(featured.word)

  return (
    <section className="pt-5 sm:pt-6">
      <div className="scene-plaque rounded-2xl border p-4 sm:px-5 sm:py-4 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.08)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          {/* Left: Random Japanese Word to learn immediately */}
          <div className="lg:col-span-7 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1.5 font-mono-code text-[10px] uppercase tracking-[0.12em] text-rose-600 dark:text-rose-400">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                Nihongo · Từ ngẫu nhiên
              </span>
              {featured.jlpt && (
                <span className="rounded-md border border-rose-300/70 dark:border-rose-700/60 bg-rose-500/10 px-1.5 py-0.2 font-mono-code text-[10px] font-semibold text-rose-700 dark:text-rose-300">
                  {featured.jlpt}
                </span>
              )}

              {/* JLPT Level Selector (All / N5..N1) */}
              <select
                value={jlptFilter}
                onChange={(e) => handleChangeLevel(e.target.value as JlptFilter)}
                title="Chọn cấp độ JLPT cho từ ngẫu nhiên"
                aria-label="Chọn cấp độ JLPT"
                className="rounded-md border border-stone-200/80 dark:border-white/12 bg-white/70 dark:bg-white/6 px-1.5 py-0.5 font-mono-code text-[10px] text-stone-600 dark:text-stone-300 outline-none cursor-pointer"
              >
                {JLPT_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id} className="bg-white dark:bg-[#161822]">
                    JLPT: {opt.label}
                  </option>
                ))}
              </select>

              <div className="ml-auto sm:ml-1 flex items-center gap-0.5">
                <button
                  type="button"
                  onClick={() => speakJapanese(featured.reading || featured.word)}
                  title="Nghe phát âm tiếng Nhật"
                  aria-label="Nghe phát âm"
                  className="p-1 rounded-lg text-stone-500 hover:text-[#191919] dark:text-stone-400 dark:hover:text-white hover:bg-stone-900/[0.06] dark:hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  disabled={shuffling}
                  onClick={() => void fetchLiveRandomWord(jlptFilter)}
                  title="Lấy từ ngẫu nhiên mới từ kho Jisho (~7.600+ từ)"
                  aria-label="Đổi từ ngẫu nhiên khác"
                  className="p-1 rounded-lg text-stone-500 hover:text-[#191919] dark:text-stone-400 dark:hover:text-white hover:bg-stone-900/[0.06] dark:hover:bg-white/10 disabled:opacity-50 transition-colors cursor-pointer"
                >
                  {shuffling ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Shuffle className="w-3.5 h-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => toggleSave(featured)}
                  title={featuredSaved ? 'Bỏ lưu khỏi sổ từ' : 'Lưu vào sổ từ vựng'}
                  aria-label={featuredSaved ? 'Bỏ lưu' : 'Lưu từ'}
                  className={`p-1 rounded-lg transition-colors cursor-pointer ${
                    featuredSaved
                      ? 'text-amber-600 dark:text-amber-400 bg-amber-500/12'
                      : 'text-stone-500 hover:text-[#191919] dark:text-stone-400 dark:hover:text-white hover:bg-stone-900/[0.06] dark:hover:bg-white/10'
                  }`}
                >
                  <Bookmark className={`w-3.5 h-3.5 ${featuredSaved ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
              <span className="text-xl sm:text-2xl font-semibold tracking-tight text-[#191919] dark:text-stone-50">
                {featured.word}
              </span>
              {featured.reading && featured.reading !== featured.word && (
                <span className="text-xs sm:text-[13px] text-stone-500 dark:text-stone-400">
                  {featured.reading}
                  {featured.romaji ? ` (${featured.romaji})` : ''}
                </span>
              )}
              <span className="text-stone-300 dark:text-stone-600">—</span>
              <span className="text-sm font-medium text-[#2c2b28] dark:text-stone-200">
                {featured.vi}
              </span>
            </div>

            {featured.example ? (
              <p className="mt-1 text-[11.5px] text-[#6b6965] dark:text-stone-400 line-clamp-2 sm:truncate">
                {featured.example.ja}{' '}
                <span className="opacity-80">· {featured.example.vi}</span>
              </p>
            ) : featured.en && featured.en !== featured.vi ? (
              <p className="mt-0.5 text-[11.5px] text-[#6b6965] dark:text-stone-400 line-clamp-2 sm:truncate">
                {featured.en}
              </p>
            ) : null}
          </div>

          {/* Right: Always-ready Dictionary Search + Vocab Notebook toggle */}
          <div className="lg:col-span-5 flex items-center gap-2">
            <form onSubmit={handleSearch} className="relative flex-1 min-w-0">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tra từ Nhật – Việt (Kanji, Kana, Romaji)…"
                className="w-full rounded-xl border border-stone-200/85 dark:border-white/14 bg-white/75 dark:bg-white/6 pl-8 pr-8 py-2 text-[16px] sm:text-xs text-[#191919] dark:text-stone-100 placeholder:text-stone-400 dark:placeholder:text-stone-500 outline-none focus:border-emerald-500/70 focus:ring-2 focus:ring-emerald-500/15 transition-all"
              />
              {loading ? (
                <Loader2 className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-emerald-500 animate-spin" />
              ) : query ? (
                <button
                  type="button"
                  onClick={clearSearch}
                  aria-label="Xóa tìm kiếm"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              ) : null}
            </form>

            <button
              type="button"
              onClick={() => {
                setShowSaved((s) => !s)
                if (!showSaved) setResults(null)
              }}
              title="Sổ từ vựng đã lưu"
              className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs font-medium shrink-0 transition-all cursor-pointer ${
                showSaved
                  ? 'border-amber-400/70 bg-amber-500/15 text-amber-800 dark:text-amber-300'
                  : 'border-stone-200/85 dark:border-white/14 bg-white/70 dark:bg-white/6 text-[#575551] dark:text-stone-300 hover:border-stone-300 dark:hover:border-white/25'
              }`}
            >
              <BookMarked className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sổ từ</span>
              {savedWords.length > 0 && (
                <span className="font-mono-code text-[10.5px] opacity-80">
                  ({savedWords.length})
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Expandable Search Results Panel */}
        {(results !== null || error) && (
          <div className="mt-3.5 pt-3.5 border-t border-stone-200/60 dark:border-white/10">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono-code text-[10.5px] uppercase tracking-wider text-stone-500 dark:text-stone-400">
                Kết quả Jisho · Nhật – Việt ({results?.length ?? 0})
              </span>
              <button
                type="button"
                onClick={clearSearch}
                className="text-[11px] text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 cursor-pointer"
              >
                Đóng
              </button>
            </div>

            {error ? (
              <p className="text-xs text-rose-600 dark:text-rose-400 py-2">{error}</p>
            ) : results && results.length === 0 ? (
              <p className="text-xs text-stone-500 dark:text-stone-400 py-2">
                Không tìm thấy kết quả cho &ldquo;{query}&rdquo;. Thử nhập bằng Hiragana, Kanji, Romaji hoặc tiếng Anh.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {results?.map((item, idx) => {
                  const saved = isSaved(item.word)
                  return (
                    <div
                      key={`${item.word}-${idx}`}
                      className="flex items-start justify-between gap-2.5 rounded-xl border border-white/75 dark:border-white/10 bg-white/65 dark:bg-white/[0.04] px-3 py-2.5"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline gap-1.5">
                          <span className="text-base font-semibold text-[#191919] dark:text-stone-100">
                            {item.word}
                          </span>
                          {item.reading && item.reading !== item.word && (
                            <span className="text-xs text-stone-500 dark:text-stone-400">
                              {item.reading}
                            </span>
                          )}
                          {item.jlpt && (
                            <span className="rounded bg-rose-500/12 px-1.5 py-0.2 font-mono-code text-[9.5px] font-semibold text-rose-700 dark:text-rose-300">
                              {item.jlpt}
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-xs font-medium text-[#2c2b28] dark:text-stone-200">
                          {item.vi}
                        </p>
                        {item.en && item.en !== item.vi && (
                          <p className="text-[11px] text-stone-400 dark:text-stone-500 truncate">
                            {item.en}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-0.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => speakJapanese(item.reading || item.word)}
                          aria-label="Phát âm"
                          className="p-1 rounded-lg text-stone-400 hover:text-[#191919] dark:hover:text-white cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleSave(item)}
                          aria-label="Lưu từ"
                          className={`p-1 rounded-lg cursor-pointer ${
                            saved
                              ? 'text-amber-600 dark:text-amber-400'
                              : 'text-stone-400 hover:text-[#191919] dark:hover:text-white'
                          }`}
                        >
                          <Bookmark className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}

        {/* Expandable Saved Vocabulary Notebook */}
        {showSaved && (
          <div className="mt-3.5 pt-3.5 border-t border-stone-200/60 dark:border-white/10">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono-code text-[10.5px] uppercase tracking-wider text-amber-700 dark:text-amber-400">
                Sổ từ vựng cá nhân ({savedWords.length})
              </span>
              <button
                type="button"
                onClick={() => setShowSaved(false)}
                className="text-[11px] text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 cursor-pointer"
              >
                Đóng
              </button>
            </div>

            {savedWords.length === 0 ? (
              <p className="text-xs text-stone-500 dark:text-stone-400 py-2">
                Chưa có từ nào được lưu. Bấm biểu tượng dấu trang để lưu từ bạn muốn ôn lại!
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-60 overflow-y-auto">
                {savedWords.map((item) => (
                  <div
                    key={item.word}
                    className="flex items-start justify-between gap-2 rounded-xl border border-white/75 dark:border-white/10 bg-white/65 dark:bg-white/[0.04] px-3 py-2"
                  >
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-sm font-semibold text-[#191919] dark:text-stone-100">
                          {item.word}
                        </span>
                        {item.reading && item.reading !== item.word && (
                          <span className="text-[11px] text-stone-500 dark:text-stone-400">
                            {item.reading}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#2c2b28] dark:text-stone-200 truncate">
                        {item.vi}
                      </p>
                    </div>
                    <div className="flex items-center gap-0.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => speakJapanese(item.reading || item.word)}
                        aria-label="Phát âm"
                        className="p-1 text-stone-400 hover:text-[#191919] dark:hover:text-white cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleSave(item)}
                        aria-label="Xóa khỏi sổ từ"
                        className="p-1 text-stone-400 hover:text-rose-500 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
