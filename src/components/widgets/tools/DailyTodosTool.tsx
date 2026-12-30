import { useEffect, useState } from 'react'
import { Check, Plus, Trash2 } from 'lucide-react'

interface DailyTodo {
  id: string
  text: string
  done: boolean
}

const STORAGE_KEY = 'portal-daily-todos'

function loadTodos(): DailyTodo[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as DailyTodo[]) : []
  } catch {
    return []
  }
}

export function DailyTodosTool() {
  const [todos, setTodos] = useState<DailyTodo[]>(loadTodos)
  const [draft, setDraft] = useState('')

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
    } catch {
      // Ignore
    }
  }, [todos])

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = draft.trim()
    if (!trimmed || todos.length >= 6) return
    setTodos((prev) => [
      ...prev,
      { id: `td-${Date.now().toString(36)}`, text: trimmed, done: false },
    ])
    setDraft('')
  }

  const toggleTodo = (id: string) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  const removeTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }

  const clearDone = () => {
    setTodos((prev) => prev.filter((t) => !t.done))
  }

  const doneCount = todos.filter((t) => t.done).length
  const progressPct = todos.length ? (doneCount / todos.length) * 100 : 0

  return (
    <div className="space-y-3">
      <form onSubmit={addTodo} className="flex items-center gap-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Thêm việc quan trọng hôm nay (tối đa 6)…"
          disabled={todos.length >= 6}
          className="flex-1 rounded-xl border border-stone-200 dark:border-white/15 bg-white/80 dark:bg-white/5 px-3 py-2 text-xs text-[#191919] dark:text-stone-100 placeholder:text-stone-400 outline-none focus:border-emerald-500 disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={!draft.trim() || todos.length >= 6}
          className="inline-flex items-center justify-center rounded-xl bg-[#191919] dark:bg-stone-100 text-white dark:text-[#191919] px-3 py-2 text-xs font-medium hover:opacity-90 disabled:opacity-40 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </form>

      {todos.length > 0 && (
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[11px] text-stone-500 dark:text-stone-400">
            <span>
              Hoàn thành {doneCount}/{todos.length} việc
            </span>
            {doneCount > 0 && (
              <button
                type="button"
                onClick={clearDone}
                className="text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
              >
                Dọn việc đã xong
              </button>
            )}
          </div>
          <div className="h-1.5 w-full rounded-full bg-stone-200/80 dark:bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      )}

      {todos.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-200 dark:border-white/12 py-7 text-center text-xs text-stone-400 dark:text-stone-500">
          Ghi lại 3 việc quan trọng nhất hôm nay để giữ tập trung.
        </div>
      ) : (
        <div className="space-y-1.5 max-h-56 overflow-y-auto">
          {todos.map((item, idx) => (
            <div
              key={item.id}
              className={`group flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 backdrop-blur-md transition-colors ${
                item.done
                  ? 'border-stone-200/50 dark:border-white/6 bg-white/35 dark:bg-white/[0.02] opacity-65'
                  : 'border-white/80 dark:border-white/10 bg-white/62 dark:bg-white/[0.04] shadow-[0_2px_10px_-6px_rgba(0,0,0,0.08)]'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleTodo(item.id)}
                className="flex-1 flex items-center gap-2.5 text-left min-w-0 cursor-pointer"
              >
                <span
                  className={`inline-flex items-center justify-center w-4 h-4 rounded-md border shrink-0 transition-colors ${
                    item.done
                      ? 'bg-emerald-500 border-emerald-500 text-white'
                      : 'border-stone-300 dark:border-white/25'
                  }`}
                >
                  {item.done && <Check className="w-3 h-3" />}
                </span>
                <span
                  className={`text-xs truncate ${
                    item.done
                      ? 'line-through text-stone-400'
                      : 'text-[#191919] dark:text-stone-100 font-medium'
                  }`}
                >
                  {idx < 3 && !item.done && (
                    <span className="mr-1.5 font-mono-code text-[10px] text-amber-600 dark:text-amber-400">
                      #{idx + 1}
                    </span>
                  )}
                  {item.text}
                </span>
              </button>

              <button
                type="button"
                onClick={() => removeTodo(item.id)}
                aria-label="Xóa việc"
                className="p-1 text-stone-400 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
