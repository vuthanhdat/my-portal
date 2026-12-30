import crypto from 'node:crypto'
import type { IncomingMessage, ServerResponse } from 'node:http'

const COOKIE_NAME = 'portal_private_session'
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

// In-memory store for local dev testing (production uses Cloudflare KV in worker.js)
let devDefaultTheme: string | null = null

function sha256(value: string): Buffer {
  return crypto.createHash('sha256').update(value, 'utf8').digest()
}

function safeEqual(a: string, b: string): boolean {
  return crypto.timingSafeEqual(sha256(a), sha256(b))
}

function getSigningKey(password: string): Buffer {
  return sha256(`datvu-portal-private-session:${password}`)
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
      try {
        result[key] = decodeURIComponent(val)
      } catch {
        result[key] = val
      }
    }
  }
  return result
}

async function readJsonBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  const preParsed = (req as IncomingMessage & { body?: unknown }).body
  if (preParsed && typeof preParsed === 'object') {
    return preParsed as Record<string, unknown>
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

  if (req.method === 'GET') {
    const envTheme = process.env.DEFAULT_THEME?.trim()
    const fallback = envTheme && VALID_THEMES.has(envTheme) ? envTheme : 'paper'
    sendJson(res, 200, {
      theme: devDefaultTheme ?? fallback,
      storageConfigured: true,
    })
    return
  }

  if (req.method === 'POST') {
    if (!password) {
      sendJson(res, 503, { error: 'Không gian riêng tư chưa được cấu hình.' })
      return
    }
    const cookies = parseCookies(req.headers.cookie)
    if (!verifySessionToken(cookies[COOKIE_NAME], password)) {
      sendJson(res, 401, { error: 'Cần mở khóa Không gian riêng tư để đổi mặc định.' })
      return
    }

    const body = await readJsonBody(req)
    const theme = typeof body.theme === 'string' ? body.theme.trim() : ''
    if (!VALID_THEMES.has(theme)) {
      sendJson(res, 400, { error: 'Theme không hợp lệ.' })
      return
    }

    devDefaultTheme = theme
    sendJson(res, 200, { ok: true, theme })
    return
  }

  res.setHeader('Allow', 'GET, POST')
  sendJson(res, 405, { error: 'Method not allowed' })
}
