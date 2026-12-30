/**
 * Vietnamese Lunar Calendar (Lịch Âm Việt Nam — UTC+7) astronomical conversion.
 * Based on Ho Ngoc Duc's standard Vietnamese lunar calendar algorithm.
 */

export interface LunarDate {
  day: number
  month: number
  year: number
  isLeap: boolean
  jd: number
}

export interface CanChiInfo {
  year: string
  month: string
  day: string
}

const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'] as const
const CHI = [
  'Tý',
  'Sửu',
  'Dần',
  'Mão',
  'Thìn',
  'Tỵ',
  'Ngọ',
  'Mùi',
  'Thân',
  'Dậu',
  'Tuất',
  'Hợi',
] as const

const PI = Math.PI

function int(d: number): number {
  return Math.floor(d)
}

export function jdFromDate(dd: number, mm: number, yy: number): number {
  const a = int((14 - mm) / 12)
  const y = yy + 4800 - a
  const m = mm + 12 * a - 3
  let jd =
    dd +
    int((153 * m + 2) / 5) +
    365 * y +
    int(y / 4) -
    int(y / 100) +
    int(y / 400) -
    32045
  if (jd < 2299161) {
    jd = dd + int((153 * m + 2) / 5) + 365 * y + int(y / 4) - 32083
  }
  return jd
}

function newMoon(k: number): number {
  const T = k / 1236.85
  const T2 = T * T
  const T3 = T2 * T
  const dr = PI / 180
  let Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3
  Jd1 += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr)
  const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3
  const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3
  const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3
  let C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M)
  C1 -= 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr)
  C1 -= 0.0004 * Math.sin(dr * 3 * Mpr)
  C1 += 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr))
  C1 -= 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M))
  C1 -= 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr))
  C1 += 0.001 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M))
  let deltat: number
  if (T < -11) {
    deltat = 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3
  } else {
    deltat = -0.000278 + 0.000265 * T + 0.000262 * T2
  }
  return Jd1 + C1 - deltat
}

function getNewMoonDay(k: number, timeZone: number): number {
  return int(newMoon(k) + 0.5 + timeZone / 24)
}

function sunLongitude(jdn: number): number {
  const T = (jdn - 2451545.0) / 36525
  const T2 = T * T
  const dr = PI / 180
  const M = 357.5291 + 35999.0503 * T - 0.0001559 * T2 - 0.00000048 * T * T2
  const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2
  let DL = (1.9146 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M)
  DL += (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.00029 * Math.sin(dr * 3 * M)
  let L = (L0 + DL) * dr
  L -= PI * 2 * int(L / (PI * 2))
  return L
}

function getSunLongitude(dayNumber: number, timeZone: number): number {
  return int((sunLongitude(dayNumber - 0.5 - timeZone / 24) / PI) * 6)
}

function getLunarMonth11(yy: number, timeZone: number): number {
  const off = jdFromDate(31, 12, yy) - 2415021
  const k = int(off / 29.530588853)
  let nm = getNewMoonDay(k, timeZone)
  const sunLong = getSunLongitude(nm, timeZone)
  if (sunLong >= 9) {
    nm = getNewMoonDay(k - 1, timeZone)
  }
  return nm
}

function getLeapMonthOffset(a11: number, timeZone: number): number {
  const k = int((a11 - 2415021.076998695) / 29.530588853 + 0.5)
  let last = 0
  let i = 1
  let arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone)
  do {
    last = arc
    i++
    arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone)
  } while (arc !== last && i < 14)
  return i - 1
}

export function solarToLunar(
  dd: number,
  mm: number,
  yy: number,
  timeZone = 7,
): LunarDate {
  const dayNumber = jdFromDate(dd, mm, yy)
  const k = int((dayNumber - 2415021.076998695) / 29.530588853)
  let monthStart = getNewMoonDay(k + 1, timeZone)
  if (monthStart > dayNumber) {
    monthStart = getNewMoonDay(k, timeZone)
  }

  let a11 = getLunarMonth11(yy, timeZone)
  let b11 = a11
  let lunarYear: number
  if (a11 >= monthStart) {
    lunarYear = yy
    a11 = getLunarMonth11(yy - 1, timeZone)
  } else {
    lunarYear = yy + 1
    b11 = getLunarMonth11(yy + 1, timeZone)
  }

  const lunarDay = dayNumber - monthStart + 1
  const diff = int((monthStart - a11) / 29)
  let isLeap = false
  let lunarMonth = diff + 11
  if (b11 - a11 > 365) {
    const leapMonthDiff = getLeapMonthOffset(a11, timeZone)
    if (diff >= leapMonthDiff) {
      lunarMonth = diff + 10
      if (diff === leapMonthDiff) {
        isLeap = true
      }
    }
  }

  if (lunarMonth > 12) lunarMonth -= 12
  if (lunarMonth >= 11 && diff < 4) lunarYear -= 1

  return {
    day: lunarDay,
    month: lunarMonth,
    year: lunarYear,
    isLeap,
    jd: dayNumber,
  }
}

export function getCanChi(lunar: LunarDate): CanChiInfo {
  const yearCan = CAN[(lunar.year + 6) % 10]
  const yearChi = CHI[(lunar.year + 8) % 12]

  const monthCan = CAN[(lunar.year * 12 + lunar.month + 3) % 10]
  const monthChi = CHI[(lunar.month + 1) % 12]

  const dayCan = CAN[(lunar.jd + 9) % 10]
  const dayChi = CHI[(lunar.jd + 1) % 12]

  return {
    year: `${yearCan} ${yearChi}`,
    month: `${monthCan} ${monthChi}`,
    day: `${dayCan} ${dayChi}`,
  }
}

export function getVietnameseHoliday(
  solarDay: number,
  solarMonth: number,
  lunar: LunarDate,
): string | null {
  if (!lunar.isLeap) {
    const lunarKey = `${lunar.day}/${lunar.month}`
    const lunarHolidays: Record<string, string> = {
      '1/1': 'Tết Nguyên Đán (Mùng 1)',
      '2/1': 'Mùng 2 Tết',
      '3/1': 'Mùng 3 Tết',
      '15/1': 'Rằm tháng Giêng (Tết Nguyên Tiêu)',
      '3/3': 'Tết Hàn Thực',
      '10/3': 'Giỗ Tổ Hùng Vương',
      '15/4': 'Lễ Phật Đản',
      '5/5': 'Tết Đoan Ngọ',
      '15/7': 'Lễ Vu Lan',
      '15/8': 'Tết Trung Thu',
      '23/12': 'Ông Công Ông Táo',
    }
    if (lunarHolidays[lunarKey]) return lunarHolidays[lunarKey]
  }

  const solarKey = `${solarDay}/${solarMonth}`
  const solarHolidays: Record<string, string> = {
    '1/1': 'Tết Dương Lịch',
    '30/4': 'Giải phóng miền Nam',
    '1/5': 'Quốc tế Lao động',
    '2/9': 'Quốc khánh Việt Nam',
    '20/11': 'Ngày Nhà giáo Việt Nam',
    '24/12': 'Đêm Giáng Sinh',
  }
  return solarHolidays[solarKey] ?? null
}
