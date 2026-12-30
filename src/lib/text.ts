export function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
}

export function formatDisplayHost(url: string): string {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '')
}

export function formatTwoDigits(n: number): string {
  return n < 10 ? `0${n}` : String(n)
}
