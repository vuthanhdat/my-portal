import crypto from 'node:crypto'

const COOKIE_NAME = 'portal_private_session'
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 30 // 30 days
const DEFAULT_THEME_KEY = 'default_theme'
const VALID_THEMES = new Set([
  'paper',
  'summer',
  'sunset',
  'cosmos',
  'aurora',
  'sakura',
  'cyber',
  'rain',
  'tet',
  'tet-night',
  'hanabi',
  'fuji',
  'kyoto',
  'anime-sky',
  'manga',
  'saturn',
])

const COLOR_PRESETS = {
  emerald: {
    text: 'text-emerald-700',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200/80',
    dot: 'bg-emerald-500',
  },
  indigo: {
    text: 'text-indigo-700',
    bg: 'bg-indigo-50',
    border: 'border-indigo-200/80',
    dot: 'bg-indigo-500',
  },
  sky: {
    text: 'text-sky-700',
    bg: 'bg-sky-50',
    border: 'border-sky-200/80',
    dot: 'bg-sky-500',
  },
  amber: {
    text: 'text-amber-700',
    bg: 'bg-amber-50',
    border: 'border-amber-200/80',
    dot: 'bg-amber-500',
  },
  rose: {
    text: 'text-rose-700',
    bg: 'bg-rose-50',
    border: 'border-rose-200/80',
    dot: 'bg-rose-500',
  },
  violet: {
    text: 'text-violet-700',
    bg: 'bg-violet-50',
    border: 'border-violet-200/80',
    dot: 'bg-violet-500',
  },
  stone: {
    text: 'text-stone-700',
    bg: 'bg-stone-100',
    border: 'border-stone-200/90',
    dot: 'bg-stone-500',
  },
}

function sha256(value) {
  return crypto.createHash('sha256').update(value, 'utf8').digest()
}

function safeEqual(a, b) {
  return crypto.timingSafeEqual(sha256(a), sha256(b))
}

function getSigningKey(password) {
  return sha256(`datvu-portal-private-session:${password}`)
}

function createSessionToken(password) {
  const expiresAt = Date.now() + SESSION_MAX_AGE_SECONDS * 1000
  const payload = `v1.${expiresAt}`
  const sig = crypto
    .createHmac('sha256', getSigningKey(password))
    .update(payload)
    .digest('hex')
  return `${payload}.${sig}`
}

function verifySessionToken(token, password) {
  if (!token) return false
  const parts = token.split('.')
  if (parts.length !== 3) return false
  const [version, expiresRaw, sig] = parts
  if (version !== 'v1') return false

  const expiresAt = Number(expiresRaw)
  if (!Number.isFinite(expiresAt) || expiresAt <= Date.now()) return false

  const payload = `${version}.${expiresRaw}`
  const expectedSig = crypto
    .createHmac('sha256', getSigningKey(password))
    .update(payload)
    .digest('hex')

  return safeEqual(sig, expectedSig)
}

function parseCookies(cookieHeader) {
  if (!cookieHeader) return {}
  const result = {}
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=')
    if (idx === -1) continue
    const key = part.slice(0, idx).trim()
    const val = part.slice(idx + 1).trim()
    if (key) {
      try {
        result[key] = decodeURIComponent(val)
      } catch {
        result[key] = val
      }
    }
  }
  return result
}

function buildCookieHeader(token, maxAge, secure) {
  const parts = [
    `${COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${maxAge}`,
  ]
  if (secure) parts.push('Secure')
  return parts.join('; ')
}

function slugify(text, fallbackIndex) {
  const slug = text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return slug || `private-app-${fallbackIndex + 1}`
}

function loadPrivateApps(env) {
  const raw = typeof env.PRIVATE_APPS_JSON === 'string' ? env.PRIVATE_APPS_JSON.trim() : ''
  if (!raw) return []

  try {
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []

    return parsed
      .filter((item) => Boolean(item && item.name && item.url))
      .map((item, idx) => {
        const accent =
          item.accent ??
          COLOR_PRESETS[item.color && item.color in COLOR_PRESETS ? item.color : 'stone']

        return {
          id: item.id || slugify(item.name, idx),
          shortcut: item.shortcut || '',
          name: item.name,
          englishName: item.englishName || 'Private Workspace',
          pillar: item.pillar || 'Cá nhân',
          tagline: item.tagline || item.description || 'Ứng dụng riêng tư',
          description: item.description || item.tagline || '',
          url: item.url,
          icon: item.icon || 'lock',
          status: item.status || 'live',
          version: item.version || '',
          accent,
          deepLinks: Array.isArray(item.deepLinks) ? item.deepLinks : [],
          isPrivate: true,
        }
      })
  } catch (err) {
    console.error('[private-apps] Invalid PRIVATE_APPS_JSON:', err)
    return []
  }
}

function jsonResponse(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders,
    },
  })
}

async function handlePrivateApps(request, env) {
  const password =
    typeof env.PRIVATE_PORTAL_PASSWORD === 'string'
      ? env.PRIVATE_PORTAL_PASSWORD.trim()
      : ''
  const url = new URL(request.url)
  const secure = url.protocol === 'https:'

  if (request.method === 'GET') {
    if (!password) {
      return jsonResponse({ unlocked: false, configured: false, apps: [] })
    }
    const cookies = parseCookies(request.headers.get('cookie'))
    const valid = verifySessionToken(cookies[COOKIE_NAME], password)
    if (!valid) {
      return jsonResponse({ unlocked: false, configured: true, apps: [] })
    }
    return jsonResponse({ unlocked: true, configured: true, apps: loadPrivateApps(env) })
  }

  if (request.method === 'POST') {
    if (!password) {
      return jsonResponse({ error: 'Không gian riêng tư hiện không khả dụng.' }, 503)
    }

    let body = {}
    try {
      body = await request.json()
    } catch {
      body = {}
    }

    const candidate = typeof body.password === 'string' ? body.password.trim() : ''
    if (!candidate || !safeEqual(candidate, password)) {
      return jsonResponse({ error: 'Mật khẩu không đúng.' }, 401)
    }

    const token = createSessionToken(password)
    return jsonResponse(
      { unlocked: true, configured: true, apps: loadPrivateApps(env) },
      200,
      { 'Set-Cookie': buildCookieHeader(token, SESSION_MAX_AGE_SECONDS, secure) },
    )
  }

  if (request.method === 'DELETE') {
    return jsonResponse(
      { unlocked: false, configured: Boolean(password), apps: [] },
      200,
      { 'Set-Cookie': buildCookieHeader('', 0, secure) },
    )
  }

  return jsonResponse({ error: 'Method not allowed' }, 405, {
    Allow: 'GET, POST, DELETE',
  })
}

async function handleDefaultTheme(request, env) {
  const password =
    typeof env.PRIVATE_PORTAL_PASSWORD === 'string'
      ? env.PRIVATE_PORTAL_PASSWORD.trim()
      : ''
  const kv = env.PORTAL_CONFIG

  if (request.method === 'GET') {
    let theme = 'paper'
    if (kv) {
      try {
        const stored = await kv.get(DEFAULT_THEME_KEY)
        if (stored && VALID_THEMES.has(stored)) {
          theme = stored
        }
      } catch (err) {
        console.error('[default-theme] KV read error:', err)
      }
    }
    if (theme === 'paper' && typeof env.DEFAULT_THEME === 'string') {
      const envTheme = env.DEFAULT_THEME.trim()
      if (VALID_THEMES.has(envTheme)) theme = envTheme
    }
    return jsonResponse({ theme, storageConfigured: Boolean(kv) })
  }

  if (request.method === 'POST') {
    if (!password) {
      return jsonResponse({ error: 'Không gian riêng tư chưa được cấu hình.' }, 503)
    }
    const cookies = parseCookies(request.headers.get('cookie'))
    if (!verifySessionToken(cookies[COOKIE_NAME], password)) {
      return jsonResponse({ error: 'Cần mở khóa Không gian riêng tư để đổi mặc định.' }, 401)
    }
    if (!kv) {
      return jsonResponse(
        { error: 'Chưa gắn Cloudflare KV (PORTAL_CONFIG) trong wrangler.jsonc.' },
        503,
      )
    }

    let body = {}
    try {
      body = await request.json()
    } catch {
      body = {}
    }

    const theme = typeof body.theme === 'string' ? body.theme.trim() : ''
    if (!VALID_THEMES.has(theme)) {
      return jsonResponse({ error: 'Theme không hợp lệ.' }, 400)
    }

    await kv.put(DEFAULT_THEME_KEY, theme)
    return jsonResponse({ ok: true, theme })
  }

  return jsonResponse({ error: 'Method not allowed' }, 405, {
    Allow: 'GET, POST',
  })
}

async function translateLinesToVi(lines) {
  if (!lines.length) return []
  try {
    const joined = lines.join('\n')
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=vi&dt=t&q=${encodeURIComponent(joined)}`
    const res = await fetch(url)
    if (!res.ok) return []
    const data = await res.json()
    if (!Array.isArray(data) || !Array.isArray(data[0])) return []
    const full = data[0].map((part) => (Array.isArray(part) ? part[0] : '')).join('')
    return full.split('\n').map((s) => s.trim())
  } catch {
    return []
  }
}

const JLPT_PAGE_RANGES = {
  n5: 32,
  n4: 28,
  n3: 80,
  n2: 80,
  n1: 140,
}

async function handleJishoLookup(request) {
  if (request.method !== 'GET') {
    return jsonResponse({ error: 'Method not allowed' }, 405, { Allow: 'GET' })
  }

  const url = new URL(request.url)
  const isRandom = url.searchParams.get('random') === '1'
  const levelParam = (url.searchParams.get('level') || 'all').toLowerCase()
  const query = (url.searchParams.get('q') || '').trim()

  if (!isRandom && !query) {
    return jsonResponse({ entries: [] })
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
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
        Accept: 'application/json, text/plain, */*',
        'Accept-Language': 'en-US,en;q=0.9,ja;q=0.8',
      },
    })
    if (!jishoRes.ok) {
      if (isRandom) {
        return jsonResponse({ entries: [], fallback: true }, 200)
      }
      return jsonResponse({ error: 'Từ điển Jisho tạm thời bận, thử lại sau vài giây.' }, 200)
    }

    const payload = await jishoRes.json()
    let rawList = Array.isArray(payload.data) ? payload.data : []

    if (isRandom) {
      if (rawList.length > 0) {
        const picked = rawList[Math.floor(Math.random() * rawList.length)]
        rawList = [picked]
      }
    } else {
      rawList = rawList.slice(0, 6)
    }

    const parsed = rawList.map((item) => {
      const jp = Array.isArray(item.japanese) && item.japanese[0] ? item.japanese[0] : {}
      const word = jp.word || jp.reading || ''
      const reading = jp.reading || ''
      const jlptRaw = Array.isArray(item.jlpt) && item.jlpt[0] ? String(item.jlpt[0]) : ''
      const jlpt = jlptRaw.replace(/^jlpt-/i, '').toUpperCase()
      const senses = Array.isArray(item.senses) ? item.senses.slice(0, 2) : []
      const enDefs = senses
        .map((s) =>
          Array.isArray(s.english_definitions) ? s.english_definitions.slice(0, 3).join(', ') : '',
        )
        .filter(Boolean)
      const pos =
        senses[0] && Array.isArray(senses[0].parts_of_speech) && senses[0].parts_of_speech[0]
          ? String(senses[0].parts_of_speech[0])
          : ''

      return {
        word,
        reading,
        jlpt,
        pos,
        en: enDefs.join('; '),
      }
    })

    const viList = await translateLinesToVi(parsed.map((p) => p.en || p.word))
    const entries = parsed.map((p, idx) => ({
      ...p,
      vi: viList[idx] || p.en,
    }))

    return jsonResponse({ entries })
  } catch (err) {
    console.error('[jisho] Lookup failed:', err)
    if (isRandom) {
      return jsonResponse({ entries: [], fallback: true }, 200)
    }
    return jsonResponse({ error: 'Không thể kết nối từ điển lúc này.' }, 200)
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (url.pathname === '/api/private-apps') {
      return handlePrivateApps(request, env)
    }
    if (url.pathname === '/api/default-theme') {
      return handleDefaultTheme(request, env)
    }
    if (url.pathname === '/api/jisho') {
      return handleJishoLookup(request)
    }

    const res = await env.ASSETS.fetch(request)
    const contentType = res.headers.get('content-type') || ''
    if (contentType.includes('text/html')) {
      const headers = new Headers(res.headers)
      headers.set('Cache-Control', 'no-cache, must-revalidate')
      return new Response(res.body, {
        status: res.status,
        statusText: res.statusText,
        headers,
      })
    }
    return res
  },
}
