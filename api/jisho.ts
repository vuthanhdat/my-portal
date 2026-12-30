import type { IncomingMessage, ServerResponse } from 'node:http'

function sendJson(res: ServerResponse, statusCode: number, data: unknown): void {
  res.statusCode = statusCode
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  res.end(JSON.stringify(data))
}

async function translateLinesToVi(lines: string[]): Promise<string[]> {
  if (!lines.length) return []
  try {
    const joined = lines.join('\n')
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=vi&dt=t&q=${encodeURIComponent(joined)}`
    const res = await fetch(url)
    if (!res.ok) return []
    const data = (await res.json()) as unknown
    if (!Array.isArray(data) || !Array.isArray(data[0])) return []
    const full = (data[0] as unknown[])
      .map((part) => (Array.isArray(part) && typeof part[0] === 'string' ? part[0] : ''))
      .join('')
    return full.split('\n').map((s) => s.trim())
  } catch {
    return []
  }
}

interface RawJishoItem {
  japanese?: { word?: string; reading?: string }[]
  jlpt?: string[]
  senses?: { english_definitions?: string[]; parts_of_speech?: string[] }[]
}

const JLPT_PAGE_RANGES: Record<string, number> = {
  n5: 32,
  n4: 28,
  n3: 80,
  n2: 80,
  n1: 140,
}

export default async function handler(
  req: IncomingMessage,
  res: ServerResponse,
): Promise<void> {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET')
    sendJson(res, 405, { error: 'Method not allowed' })
    return
  }

  const parsedUrl = new URL(req.url || '/', 'http://localhost')
  const isRandom = parsedUrl.searchParams.get('random') === '1'
  const levelParam = (parsedUrl.searchParams.get('level') || 'all').toLowerCase()
  const query = (parsedUrl.searchParams.get('q') || '').trim()

  if (!isRandom && !query) {
    sendJson(res, 200, { entries: [] })
    return
  }

  try {
    let jishoUrl = ''
    if (isRandom) {
      const levels = Object.keys(JLPT_PAGE_RANGES)
      const chosenLevel =
        levelParam in JLPT_PAGE_RANGES
          ? levelParam
          : levels[Math.floor(Math.random() * levels.length)]
      const maxPage = JLPT_PAGE_RANGES[chosenLevel]
      const page = 1 + Math.floor(Math.random() * maxPage)
      jishoUrl = `https://jisho.org/api/v1/search/words?keyword=${encodeURIComponent(
        `#jlpt-${chosenLevel}`,
      )}&page=${page}`
    } else {
      jishoUrl = `https://jisho.org/api/v1/search/words?keyword=${encodeURIComponent(query)}`
    }

    const jishoRes = await fetch(jishoUrl, {
      headers: {
        'User-Agent': 'datvu-portal-dictionary/1.0',
        Accept: 'application/json',
      },
    })
    if (!jishoRes.ok) {
      sendJson(res, 502, { error: 'Không thể kết nối từ điển Jisho.' })
      return
    }

    const payload = (await jishoRes.json()) as { data?: RawJishoItem[] }
    let rawList = Array.isArray(payload.data) ? payload.data : []

    if (isRandom) {
      if (rawList.length > 0) {
        rawList = [rawList[Math.floor(Math.random() * rawList.length)]]
      }
    } else {
      rawList = rawList.slice(0, 6)
    }

    const parsed = rawList.map((item) => {
      const jp = item.japanese?.[0] ?? {}
      const word = jp.word || jp.reading || ''
      const reading = jp.reading || ''
      const jlpt = (item.jlpt?.[0] || '').replace(/^jlpt-/i, '').toUpperCase()
      const senses = (item.senses || []).slice(0, 2)
      const enDefs = senses
        .map((s) => (s.english_definitions || []).slice(0, 3).join(', '))
        .filter(Boolean)
      const pos = senses[0]?.parts_of_speech?.[0] || ''

      return { word, reading, jlpt, pos, en: enDefs.join('; ') }
    })

    const viList = await translateLinesToVi(parsed.map((p) => p.en || p.word))
    const entries = parsed.map((p, idx) => ({
      ...p,
      vi: viList[idx] || p.en,
    }))

    sendJson(res, 200, { entries })
  } catch (err) {
    console.error('[jisho] Lookup failed:', err)
    sendJson(res, 502, { error: 'Lỗi tra cứu từ điển.' })
  }
}
