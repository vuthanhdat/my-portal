/**
 * Safe recursive-descent arithmetic expression evaluator (no eval / Function).
 * Supports +, -, *, /, ^, %, parentheses, and VN/EN shorthand suffixes (k, m, tr, b, ty).
 */
export function evaluateMathExpression(input: string): number | null {
  const cleaned = input
    .trim()
    .toLowerCase()
    .replace(/,/g, '')
    .replace(/_/g, '')
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/(\d+(?:\.\d+)?)\s*(?:ty|tỷ|b)\b/g, '($1*1000000000)')
    .replace(/(\d+(?:\.\d+)?)\s*(?:tr|m)\b/g, '($1*1000000)')
    .replace(/(\d+(?:\.\d+)?)\s*k\b/g, '($1*1000)')
    .replace(/(\d+(?:\.\d+)?)%/g, '($1/100)')
    .replace(/\s+/g, '')

  if (!cleaned || !/^[0-9+\-*/^().]+$/.test(cleaned)) {
    return null
  }

  let pos = 0

  const peek = () => cleaned[pos] ?? ''
  const consume = () => cleaned[pos++] ?? ''

  const parseExpression = (): number => {
    let val = parseTerm()
    while (peek() === '+' || peek() === '-') {
      const op = consume()
      const rhs = parseTerm()
      val = op === '+' ? val + rhs : val - rhs
    }
    return val
  }

  const parseTerm = (): number => {
    let val = parsePower()
    while (peek() === '*' || peek() === '/') {
      const op = consume()
      const rhs = parsePower()
      val = op === '*' ? val * rhs : val / rhs
    }
    return val
  }

  const parsePower = (): number => {
    let base = parseUnary()
    if (peek() === '^') {
      consume()
      const exp = parsePower()
      base = Math.pow(base, exp)
    }
    return base
  }

  const parseUnary = (): number => {
    if (peek() === '+') {
      consume()
      return parseUnary()
    }
    if (peek() === '-') {
      consume()
      return -parseUnary()
    }
    return parsePrimary()
  }

  const parsePrimary = (): number => {
    if (peek() === '(') {
      consume()
      const val = parseExpression()
      if (peek() !== ')') throw new Error('Missing closing parenthesis')
      consume()
      return val
    }

    const start = pos
    let hasDot = false
    while ((peek() >= '0' && peek() <= '9') || (peek() === '.' && !hasDot)) {
      if (peek() === '.') hasDot = true
      consume()
    }
    if (start === pos) throw new Error('Unexpected token')
    return Number(cleaned.slice(start, pos))
  }

  try {
    const result = parseExpression()
    if (pos !== cleaned.length || !Number.isFinite(result)) return null
    return result
  } catch {
    return null
  }
}

export function formatVnNumber(value: number, maxFractionDigits = 2): string {
  if (!Number.isFinite(value)) return '—'
  return new Intl.NumberFormat('vi-VN', {
    maximumFractionDigits: maxFractionDigits,
  }).format(value)
}

export function computeCompoundInterest(
  principal: number,
  monthlyContribution: number,
  annualRatePct: number,
  years: number,
): { finalAmount: number; totalPrincipal: number; totalInterest: number } {
  const months = Math.max(0, Math.round(years * 12))
  const r = annualRatePct / 100 / 12
  let balance = Math.max(0, principal)
  for (let i = 0; i < months; i++) {
    balance = balance * (1 + r) + Math.max(0, monthlyContribution)
  }
  const totalPrincipal = Math.max(0, principal) + Math.max(0, monthlyContribution) * months
  return {
    finalAmount: balance,
    totalPrincipal,
    totalInterest: balance - totalPrincipal,
  }
}
