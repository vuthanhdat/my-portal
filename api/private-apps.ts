import crypto from 'node:crypto'
import type { IncomingMessage, ServerResponse } from 'node:http'

const COOKIE_NAME = 'portal_private_session'
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 30 // 30 days

type AccentColorKey = 'emerald' | 'indigo' | 'sky' | 'amber' | 'rose' | 'violet' | 'stone'

interface AccentTheme {
  text: string
  bg: string
  border: string
  dot: string
}

const COLOR_PRESETS: Record<AccentColorKey, AccentTheme> = {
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

interface RawPrivateApp {
  id?: string
  shortcut?: string
  name: string
  englishName?: string
  pillar?: string
  tagline?: string
  description?: string
  url: string
  icon?: string
  status?: 'live' | 'beta' | 'building'
  version?: string
  color?: AccentColorKey
  accent?: AccentTheme
  deepLinks?: { label: string; url: string }[]
}

function sha256(value: string): Buffer {
  return crypto.createHash('sha256').update(value, 'utf8').digest()
}

function safeEqual(a: string, b: string): boolean {
  return crypto.timingSafeEqual(sha256(a), sha256(b))
}

function getSigningKey(password: string): Buffer {
  return sha256(`datvu-portal-private-session:${password}`)
}

function createSessionToken(password: string): string {
  const expiresAt = Date.now() + SESSION_MAX_AGE_SECONDS * 1000
  const payload = `v1.${expiresAt}`
  const sig = crypto
    .createHmac('sha256', getSigningKey(password))
    .update(payload)
    .digest('hex')
  return `${payload}.${sig}`
}

function verifySessionToken(token: string | undefined, password: string): boolean {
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

function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  if (!cookieHeader) return {}
  const result: Record<string, string> = {}
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=')
    if (idx === -1) continue
    const key = part.slice(0, idx).trim()
    const val = part.slice(idx + 1).trim()
    if (key) {
      result[key] = decodeURIComponent(val)
    }
  }
  return result
}

function isSecureRequest(req: IncomingMessage): boolean {
  const proto = req.headers['x-forwarded-proto']
  if (typeof proto === 'string' && proto.includes('https')) return true
  return process.env.VERCEL === '1'
}

function setSessionCookie(res: ServerResponse, token: string, secure: boolean): void {
  const parts = [
    `${COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${SESSION_MAX_AGE_SECONDS}`,
  ]
  if (secure) parts.push('Secure')
  res.setHeader('Set-Cookie', parts.join('; '))
}

function clearSessionCookie(res: ServerResponse, secure: boolean): void {
  const parts = [
    `${COOKIE_NAME}=`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    'Max-Age=0',
  ]
  if (secure) parts.push('Secure')
  res.setHeader('Set-Cookie', parts.join('; '))
}

function slugify(text: string, fallbackIndex: number): string {
  const slug = text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return slug || `private-app-${fallbackIndex + 1}`
}

function loadPrivateApps(): unknown[] {
  const raw = process.env.PRIVATE_APPS_JSON?.trim()
  if (!raw) return []

  try {
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []

    return parsed
      .filter((item): item is RawPrivateApp => Boolean(item && item.name && item.url))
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

async function readJsonBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  const preParsed = (req as IncomingMessage & { body?: unknown }).body
  if (preParsed && typeof preParsed === 'object') {
    return preParsed as Record<string, unknown>
  }
  if (typeof preParsed === 'string') {
    try {
      return JSON.parse(preParsed) as Record<string, unknown>
    } catch {
      return {}
    }
  }

  return new Promise((resolve) => {
    const chunks: Buffer[] = []
    req.on('data', (chunk: Buffer) => chunks.push(chunk))
    req.on('end', () => {
      try {
        const text = Buffer.concat(chunks).toString('utf8')
        resolve(text ? (JSON.parse(text) as Record<string, unknown>) : {})
      } catch {
        resolve({})
      }
    })
    req.on('error', () => resolve({}))
  })
}

function sendJson(res: ServerResponse, statusCode: number, data: unknown): void {
  res.statusCode = statusCode
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  res.end(JSON.stringify(data))
}

export default async function handler(
  req: IncomingMessage,
  res: ServerResponse,
): Promise<void> {
  const password = process.env.PRIVATE_PORTAL_PASSWORD?.trim()
  const secure = isSecureRequest(req)

  if (req.method === 'GET') {
    if (!password) {
      sendJson(res, 200, { unlocked: false, configured: false, apps: [] })
      return
    }
    const cookies = parseCookies(req.headers.cookie)
    const valid = verifySessionToken(cookies[COOKIE_NAME], password)
    if (!valid) {
      sendJson(res, 200, { unlocked: false, configured: true, apps: [] })
      return
    }
    sendJson(res, 200, { unlocked: true, configured: true, apps: loadPrivateApps() })
    return
  }

  if (req.method === 'POST') {
    if (!password) {
      sendJson(res, 503, {
        error: 'Chưa cấu hình PRIVATE_PORTAL_PASSWORD trên server.',
      })
      return
    }

    const body = await readJsonBody(req)
    const candidate = typeof body.password === 'string' ? body.password.trim() : ''

    if (!candidate || !safeEqual(candidate, password)) {
      sendJson(res, 401, { error: 'Mật khẩu không đúng.' })
      return
    }

    const token = createSessionToken(password)
    setSessionCookie(res, token, secure)
    sendJson(res, 200, { unlocked: true, configured: true, apps: loadPrivateApps() })
    return
  }

  if (req.method === 'DELETE') {
    clearSessionCookie(res, secure)
    sendJson(res, 200, { unlocked: false, configured: Boolean(password), apps: [] })
    return
  }

  res.setHeader('Allow', 'GET, POST, DELETE')
  sendJson(res, 405, { error: 'Method not allowed' })
}
