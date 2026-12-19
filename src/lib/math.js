// Tính biểu thức đơn giản an toàn (chỉ số và + − × ÷ ngoặc). Trả về null nếu không tính được.
export function evalExpr(input) {
  if (input == null) return null
  let s = String(input)
    .replace(/(\d)\s*[xX]\s*(?=\d)/g, '$1*')
    .replace(/[×·]/g, '*')
    .replace(/[÷:]/g, '/')
    .replace(/[−–—]/g, '-')
    .replace(/\p{L}+/gu, '')
    .replace(/,/g, '.')
  if (!/\d/.test(s) || !/^[\d\s+\-*/().]+$/.test(s)) return null
  try {
    const v = Function(`"use strict";return (${s})`)()
    return Number.isFinite(v) ? Math.round(v * 1e9) / 1e9 : null
  } catch {
    return null
  }
}

export const fmt = (n) => (n == null ? '' : String(n))

export function calcVertical(a, b, op) {
  const x = Number(a), y = Number(b)
  if (!Number.isFinite(x) || !Number.isFinite(y)) return null
  return op === '−' || op === '-' ? x - y : x + y
}

// Dịch tất cả số trong một chuỗi đi d đơn vị.
export const shiftNumbers = (str, d) =>
  typeof str === 'string' ? str.replace(/\d+/g, (m) => String(Math.max(0, Number(m) + d))) : str

export function minNumber(str) {
  const m = typeof str === 'string' ? str.match(/\d+/g) : null
  return m ? Math.min(...m.map(Number)) : Infinity
}

export const hasCarryAdd = (a, b) => {
  let c = 0
  while (a > 0 || b > 0) {
    if ((a % 10) + (b % 10) + c >= 10) return true
    a = Math.floor(a / 10); b = Math.floor(b / 10)
  }
  return false
}
export const hasBorrow = (a, b) => {
  while (b > 0) {
    if (a % 10 < b % 10) return true
    a = Math.floor(a / 10); b = Math.floor(b / 10)
  }
  return false
}

const DIGITS_VI = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín']

export function readViNumber(n) {
  const num = Math.max(0, Math.min(100, Math.round(Number(n) || 0)))
  if (num < 10) return DIGITS_VI[num]
  if (num === 10) return 'mười'
  if (num === 100) return 'một trăm'
  const chuc = Math.floor(num / 10)
  const dv = num % 10
  if (chuc === 1) {
    if (dv === 5) return 'mười lăm'
    return `mười ${DIGITS_VI[dv]}`
  }
  const chucStr = `${DIGITS_VI[chuc]} mươi`
  if (dv === 0) return chucStr
  if (dv === 1) return `${chucStr} mốt`
  if (dv === 4) return `${chucStr} tư`
  if (dv === 5) return `${chucStr} lăm`
  return `${chucStr} ${DIGITS_VI[dv]}`
}
