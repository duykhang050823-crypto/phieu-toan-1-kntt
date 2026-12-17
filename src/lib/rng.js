export function makeRng(seed = 1) {
  let a = seed >>> 0
  const next = () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  const int = (lo, hi) => lo + Math.floor(next() * (hi - lo + 1))
  const pick = (arr) => arr[int(0, arr.length - 1)]
  const shuffle = (arr) => {
    const r = [...arr]
    for (let i = r.length - 1; i > 0; i--) {
      const j = int(0, i)
      ;[r[i], r[j]] = [r[j], r[i]]
    }
    return r
  }
  return { next, int, pick, shuffle }
}
