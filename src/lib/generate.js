import { makeRng } from './rng'
import { evalExpr, hasBorrow, hasCarryAdd, shiftNumbers, minNumber } from './math'
import { THEMES } from './themes'
import { uid } from './id'
import { lessonByNo } from '../data/curriculum'
import { CURATED } from '../data/curated'

export { uid }

const NAMES = ['An', 'Bình', 'Lan', 'Hà', 'Nam', 'Mai', 'Minh', 'Hoa']
const THINGS = ['quả táo', 'bông hoa', 'quả cam', 'cái kẹo', 'viên bi', 'quyển vở', 'bút chì', 'con chim']
const PAIRS = [['cat', 'fish'], ['bee', 'flower'], ['rabbit', 'carrot']]

/* ==================== SINH PHÉP TÍNH CHUẨN TOÁN 1 (TUYỆT ĐỐI KHÔNG NHỚ, KHÔNG × ÷) ==================== */
function genNoCarryAdd(rng, aMin, aMax, bMin, bMax, sumMax = 99) {
  for (let i = 0; i < 400; i++) {
    const a = rng.int(aMin, aMax)
    const b = rng.int(bMin, bMax)
    if (a + b > sumMax) continue
    if (sumMax > 10 && hasCarryAdd(a, b)) continue
    return { a, b, op: '+', r: a + b }
  }
  return { a: 23, b: 14, op: '+', r: 37 }
}

function genNoBorrowSub(rng, aMin, aMax, bMin, bMax) {
  for (let i = 0; i < 400; i++) {
    const a = rng.int(aMin, aMax)
    const b = rng.int(bMin, Math.min(bMax, a))
    if (b > a) continue
    if (a >= 10 && hasBorrow(a, b)) continue
    return { a, b, op: '−', r: a - b }
  }
  return { a: 48, b: 15, op: '−', r: 33 }
}

function genOp(rng, kind, forceOp) {
  const op = forceOp || (
    ['add10', 'add100_21', 'add100_22'].includes(kind) ? '+' :
    ['sub10', 'sub100_21', 'sub100_22'].includes(kind) ? '-' :
    rng.pick(['+', '-'])
  )

  if (kind === 'add100_21') return genNoCarryAdd(rng, 10, 90, 1, 9, 99)
  if (kind === 'add100_22') return genNoCarryAdd(rng, 10, 88, 10, 88, 99)
  if (kind === 'sub100_21') return genNoBorrowSub(rng, 11, 99, 1, 9)
  if (kind === 'sub100_22') return genNoBorrowSub(rng, 21, 99, 10, 89)
  if (kind === 'addsub100' || kind === 'num100' || kind === 'cmp100' || kind === 'table100') {
    return op === '+' ? genNoCarryAdd(rng, 10, 88, 1, 88, 99) : genNoBorrowSub(rng, 12, 99, 1, 88)
  }
  if (kind === 'cm_measure' || kind === 'length_cmp') {
    return op === '+' ? genNoCarryAdd(rng, 2, 14, 1, 14, 19) : genNoBorrowSub(rng, 5, 19, 1, 9)
  }
  // Mặc định: phạm vi 10
  if (op === '+') {
    const a = rng.int(1, 9)
    const b = rng.int(0, 10 - a)
    return { a, b, op: '+', r: a + b }
  }
  const a = rng.int(2, 10)
  const b = rng.int(0, a)
  return { a, b, op: '−', r: a - b }
}

const nOf = (rng, kind, n, forceOp) => {
  const out = []
  const seen = new Set()
  let guard = 0
  while (out.length < n && guard++ < 250) {
    const e = genOp(rng, kind, forceOp)
    const key = `${e.a}${e.op}${e.b}`
    if (!seen.has(key)) {
      seen.add(key)
      out.push(e)
    }
  }
  while (out.length < n) out.push(genOp(rng, kind, forceOp))
  return out
}

/* ==================== HÀM DỰNG MỤC (ITEM) & KHỐI (BLOCK) ==================== */
export const eqItem = (e, unit) => ({
  k: 'eq',
  left: unit ? `${e.a} ${unit} ${e.op} ${e.b} ${unit}` : `${e.a} ${e.op} ${e.b}`,
  unit: unit || '',
  ans: String(e.r),
})
export const eq2Item = (pre, post, ans) => ({ k: 'eq2', pre, post, ans: String(ans) })
export const cellsItem = (vals, blanks, line) => ({
  k: 'cells',
  line: !!line,
  cells: vals.map((v, i) => (blanks.includes(i) ? { a: String(v) } : { t: String(v) })),
})
export const splitItem = (total, a, b, hide) => ({
  k: 'split',
  cells: [
    hide === 't' ? { a: String(total) } : { t: String(total) },
    hide === 'a' ? { a: String(a) } : { t: String(a) },
    hide === 'b' ? { a: String(b) } : { t: String(b) },
  ],
})
export const countItem = (icon, n, label = '') => ({ k: 'count', icon, n, label })
export const groupsItem = (icon, per, groups) => ({ k: 'groups', icon, per, groups })

const block = (type, prompt, extra, goals = ['kp', 'hd', 'lt']) => ({ id: uid(), type, prompt, icon: null, goals, style: {}, ...extra })
export const fill = (prompt, items, icon) => ({ ...block('fill', prompt, { items }), icon: icon || null })
export const vertical = (prompt, items) => block('vertical', prompt, { items })
export const compare = (prompt, items) => block('compare', prompt, { items })
export const truefalse = (prompt, items) => block('truefalse', prompt, { items })
export const match = (prompt, left, right, map) => block('match', prompt, { left, right, map })

/* ---------- Bài toán có lời văn chuẩn Toán 1 (1–2 câu + 5 ô phép tính + 1 dòng Trả lời) ---------- */
export function makeWord(type, v) {
  const { a, b, th, nm, unit } = v
  if (type === 'unit-add') {
    return {
      text: `Băng giấy xanh dài ${a} ${unit || 'cm'}, băng giấy đỏ dài ${b} ${unit || 'cm'}. Hỏi cả hai băng giấy dài bao nhiêu xăng-ti-mét?`,
      a, b, op: '+', unit: unit || 'cm',
      replyPrefix: 'Trả lời: Cả hai băng giấy dài',
      calculation: `${a} + ${b} = ${a + b} (${unit || 'cm'})`,
      finalAnswer: `Đáp số: ${a + b} ${unit || 'cm'}.`,
    }
  }
  if (type === 'unit-sub') {
    return {
      text: `Sợi dây dài ${a} ${unit || 'cm'}, cắt đi ${b} ${unit || 'cm'}. Hỏi sợi dây còn lại dài bao nhiêu xăng-ti-mét?`,
      a, b, op: '−', unit: unit || 'cm',
      replyPrefix: 'Trả lời: Sợi dây còn lại dài',
      calculation: `${a} − ${b} = ${a - b} (${unit || 'cm'})`,
      finalAnswer: `Đáp số: ${a - b} ${unit || 'cm'}.`,
    }
  }
  if (type === 'sub') {
    return {
      text: `${nm} có ${a} ${th}. ${nm} cho bạn ${b} ${th}. Hỏi ${nm} còn lại bao nhiêu ${th}?`,
      a, b, op: '−', unit: th,
      replyPrefix: `Trả lời: ${nm} còn lại`,
      calculation: `${a} − ${b} = ${a - b} (${th})`,
      finalAnswer: `Đáp số: ${a - b} ${th}.`,
    }
  }
  return {
    text: `${nm} có ${a} ${th}. ${nm} được cho thêm ${b} ${th}. Hỏi ${nm} có tất cả bao nhiêu ${th}?`,
    a, b, op: '+', unit: th,
    replyPrefix: `Trả lời: ${nm} có tất cả`,
    calculation: `${a} + ${b} = ${a + b} (${th})`,
    finalAnswer: `Đáp số: ${a + b} ${th}.`,
  }
}

export const wordBlock = (w) => block('word', 'Viết phép tính thích hợp rồi trả lời:', { ...w })

/* ---------- 12 KHỐI SƯ PHẠM SVG TOÁN 1 – KNTT ---------- */
export const g1TraceNumBlock = (opts = {}) => block('g1TraceNum', opts.prompt || 'Tập viết số theo mẫu (tô theo nét đứt):', {
  chars: opts.chars || ['0', '1', '2', '3', '4', '5'],
  repeat: opts.repeat || 6,
})

export const g1SplitMergeBlock = (opts = {}) => block('g1SplitMerge', opts.prompt || 'Số ? (Sơ đồ tách – gộp số):', {
  nodeShape: opts.nodeShape || 'circle',
  items: opts.items || [
    { total: 7, a: 4, b: 3, hide: 'total' },
    { total: 9, a: 5, b: 4, hide: 'b' },
    { total: 10, a: 6, b: 4, hide: 'a' },
  ],
})

export const g1CountVisualBlock = (opts = {}) => block('g1CountVisual', opts.prompt || 'Đếm số hình rồi viết số thích hợp vào ô trống:', {
  items: opts.items || [
    { mode: 'dots', count: 6, label: 'chấm tròn' },
    { mode: 'dots', count: 9, label: 'chấm tròn' },
  ],
})

export const g1Table100Block = (opts = {}) => block('g1Table100', opts.prompt || 'Viết số thích hợp vào ô trống trong bảng:', {
  range: opts.range || '1-20',
  blanks: opts.blanks || [3, 6, 9, 12, 15, 18],
})

export const g1PlaceValueBlock = (opts = {}) => block('g1PlaceValue', opts.prompt || 'Hoàn thành bảng Chục – Đơn vị (Viết số – Đọc số):', {
  rows: opts.rows || [
    { num: 24, hide: ['write', 'read'] },
    { num: 45, hide: ['tens', 'ones', 'read'] },
    { num: 71, hide: ['tens', 'ones', 'write'] },
  ],
})

export const g1VertNoCarryBlock = (opts = {}) => block('g1VertNoCarry', opts.prompt || 'Đặt tính rồi tính (không nhớ):', {
  showCols: opts.showCols ?? true,
  items: opts.items || [
    { a: '34', b: '25', op: '+' },
    { a: '52', b: '6', op: '+' },
    { a: '68', b: '24', op: '−' },
    { a: '47', b: '5', op: '−' },
  ],
})

export const g1Word5BoxBlock = (opts = {}) => block('g1Word5Box', opts.prompt || 'Viết phép tính thích hợp vào ô trống rồi trả lời:', {
  text: opts.text || 'Lan có 5 quả táo. Mẹ cho Lan thêm 3 quả táo. Hỏi Lan có tất cả mấy quả táo?',
  a: opts.a ?? 5,
  b: opts.b ?? 3,
  op: opts.op || '+',
  unit: opts.unit || 'quả táo',
  replyPrefix: opts.replyPrefix || 'Trả lời: Lan có tất cả',
})

export const g1ShapesBlock = (opts = {}) => block('g1Shapes', opts.prompt || 'Quan sát hình rồi đếm số lượng từng hình:', {
  mode: opts.mode || 'flat',
  flatCounts: opts.flatCounts || { square: 2, circle: 3, triangle: 2, rect: 2 },
  solidCounts: opts.solidCounts || { cube: 3, box: 2 },
})

export const g1RulerCmBlock = (opts = {}) => block('g1RulerCm', opts.prompt || 'Quan sát thước đo rồi viết số đo độ dài (cm):', {
  items: opts.items || [
    { obj: 'pencil', len: 7, label: 'Bút chì dài' },
    { obj: 'ribbon', len: 10, label: 'Băng giấy dài' },
  ],
})

export const g1ClockHourBlock = (opts = {}) => block('g1ClockHour', opts.prompt || 'Xem đồng hồ rồi viết giờ đúng vào ô trống:', {
  clocks: opts.clocks || [{ hour: 7 }, { hour: 9 }, { hour: 2 }],
})

export const g1CalendarWeekBlock = (opts = {}) => block('g1CalendarWeek', opts.prompt || 'Quan sát tờ lịch rồi điền vào ô trống:', {
  mode: opts.mode || 'calendar',
  month: opts.month || 4,
  day: opts.day || 15,
  wdIdx: opts.wdIdx ?? 2,
  blanks: opts.blanks || [1, 4, 6],
})

export const g1VisualCompareBlock = (opts = {}) => block('g1VisualCompare', opts.prompt || 'Đếm hình rồi điền dấu >, <, = vào ô tròn:', {
  mode: opts.mode || 'icons',
  items: opts.items || [
    { left: 5, right: 3, iconL: 'apple', iconR: 'apple' },
    { left: 4, right: 6, iconL: 'flower', iconR: 'flower' },
  ],
})

/* ---------- Các khối sinh động khác (chuẩn hóa 100% Toán 1) ---------- */
export const chainBlock = (style = 'train', start = '3', steps = [{ op: '+ 4' }, { op: '− 2' }, { op: '+ 3' }], prompt) =>
  block('chain', prompt || 'Tính nhẩm rồi điền số thích hợp vào dấu ?:', { style, start: String(start), steps })

export const mazeBlock = (opts = {}) => block('maze', opts.prompt || 'Mê cung toán học: Tô màu đường đi theo các số từ 1 đến 5', {
  mazeTheme: opts.mazeTheme || 'bee',
  size: opts.size || 3,
  cells: opts.cells || ['1', '8', '9', '2', '3', '7', '6', '4', '5'],
  path: opts.path || [0, 3, 4, 7, 8],
})

export const colorByBlock = (opts = {}) => block('colorby', opts.prompt || 'Tô màu theo kết quả phép tính:', {
  shape: opts.shape || 'apple',
  threshold: opts.threshold ?? 6,
  hiColor: opts.hiColor || 'đỏ',
  loColor: opts.loColor || 'vàng',
  items: opts.items || [
    { expr: '4 + 3' }, { expr: '2 + 3' }, { expr: '5 + 4' },
    { expr: '9 − 2' }, { expr: '8 − 4' }, { expr: '6 + 3' },
  ],
})

export const spotFixBlock = (opts = {}) => block('spotfix', opts.prompt || 'Giúp Rô-bốt kiểm tra phép tính: Khoanh Đ/S rồi đặt tính lại cho đúng:', {
  icon: 'robot',
  items: opts.items || [
    { a: '34', b: '25', op: '+', shown: '59', misaligned: false },
    { a: '42', b: '5', op: '+', shown: '92', misaligned: true },
    { a: '68', b: '23', op: '−', shown: '45', misaligned: false },
  ],
})

export const measureBlock = (opts = {}) => block('measure', opts.prompt || 'Quan sát thước đo rồi viết số thích hợp vào ô trống:', {
  items: opts.items || [
    { kind: 'ruler', length: 6, unit: 'cm', objIcon: 'pencil', label: 'Bút chì dài' },
    { kind: 'ruler', length: 9, unit: 'cm', objIcon: 'carrot', label: 'Băng giấy dài' },
  ],
})

export const mcqBlock = (opts = {}) => block('mcq', opts.prompt || 'Khoanh tròn vào chữ đặt trước đáp án đúng:', {
  shape: opts.shape || 'cloud',
  question: opts.question || 'Kết quả của phép tính 4 + 5 là bao nhiêu?',
  options: opts.options || [
    { key: 'A', text: '8' },
    { key: 'B', text: '9' },
    { key: 'C', text: '7' },
    { key: 'D', text: '10' },
  ],
  correct: opts.correct ?? 1,
})

/* ---------- Khối Đánh giá & Khen thưởng ---------- */
export const selfEvalBlock = () => block('selfeval', 'Em tự đánh giá', { hidden: false })
export const praiseBlock = (praise = '', stars = 0) => block('praise', 'Lời khen của thầy/cô', { praise, stars, hidden: false })
export const footerBlock = (praise = '', stars = 0) => block('footer', 'Đánh giá & Khen thưởng', {
  evalTitle: 'Em tự đánh giá',
  praiseTitle: 'Lời khen của thầy/cô',
  praise,
  stars,
  showEval: true,
  showPraise: true,
  hidden: false,
})

/* ==================== NGÂN HÀNG CÂU HỎI TRẮC NGHIỆM CHUẨN LỚP 1 ==================== */
const POSITION_MCQS = [
  { q: 'Khi ngồi học viết bằng tay phải, quyển vở nằm ở vị trí nào so với mặt bàn?', opts: ['Ở trên mặt bàn', 'Ở dưới mặt bàn', 'Ở sau cái ghế', 'Ở dưới gầm bàn'], ans: 0 },
  { q: 'Trong hàng xếp: An đứng trước Bình, Bình đứng trước Chi. Ai đứng ở giữa?', opts: ['Bạn An', 'Bạn Bình', 'Bạn Chi', 'Không có ai'], ans: 1 },
  { q: 'Con chim đang bay ở phía nào của cây xanh?', opts: ['Ở dưới gốc cây', 'Ở trên cành cây', 'Ở trong lòng đất', 'Ở sau bức tường'], ans: 1 },
  { q: 'Em cầm bút viết bài bằng tay nào?', opts: ['Tay trái', 'Tay phải', 'Cả hai chân', 'Ở giữa'], ans: 1 },
]

const FLATSHAPE_MCQS = [
  { q: 'Mặt đồng hồ tròn hoặc chiếc đĩa tròn có dạng hình gì?', opts: ['Hình vuông', 'Hình tròn', 'Hình tam giác', 'Hình chữ nhật'], ans: 1 },
  { q: 'Chiếc khăn tay hình vuông có dạng hình gì?', opts: ['Hình tròn', 'Hình tam giác', 'Hình vuông', 'Hình chữ nhật'], ans: 2 },
  { q: 'Biển báo giao thông hình tam giác có mấy cạnh?', opts: ['2 cạnh', '3 cạnh', '4 cạnh', '5 cạnh'], ans: 1 },
  { q: 'Mặt bảng lớp học hoặc trang vở của em có dạng hình gì?', opts: ['Hình chữ nhật', 'Hình tròn', 'Hình tam giác', 'Hình vuông'], ans: 0 },
]

const SOLID1_MCQS = [
  { q: 'Viên xúc xắc hoặc khối rubik có dạng hình khối nào?', opts: ['Khối lập phương', 'Khối hộp chữ nhật', 'Hình tròn', 'Hình tam giác'], ans: 0 },
  { q: 'Hộp sữa tươi hoặc viên gạch xây nhà có dạng hình khối nào?', opts: ['Khối lập phương', 'Khối hộp chữ nhật', 'Hình tròn', 'Hình vuông'], ans: 1 },
  { q: 'Hộp quà có 6 mặt đều là hình vuông có dạng khối gì?', opts: ['Khối hộp chữ nhật', 'Khối lập phương', 'Hình chữ nhật', 'Hình tròn'], ans: 1 },
]

const LENGTH_MCQS = [
  { q: 'Bút chì dài 12 cm, cục tẩy dài 4 cm. Vật nào dài hơn?', opts: ['Bút chì dài hơn', 'Cục tẩy dài hơn', 'Hai vật dài bằng nhau', 'Không so sánh được'], ans: 0 },
  { q: 'Đơn vị xăng-ti-mét được viết tắt là gì?', opts: ['m', 'cm', 'kg', 'giờ'], ans: 1 },
  { q: 'Cây dừa cao hơn cây bụi. Vậy cây bụi như thế nào so với cây dừa?', opts: ['Cao hơn', 'Thấp hơn', 'Bằng nhau', 'Dài hơn'], ans: 1 },
]

function makeShuffledMcq(rng, spec, prompt) {
  const indexed = spec.opts.map((text, idx) => ({ text, ok: idx === spec.ans }))
  const shuffled = rng.shuffle(indexed)
  const keys = ['A', 'B', 'C', 'D']
  return mcqBlock({
    prompt: prompt || 'Khoanh tròn vào chữ đặt trước đáp án đúng:',
    shape: rng.pick(['cloud', 'star', 'leaf']),
    question: spec.q,
    options: shuffled.map((o, i) => ({ key: keys[i], text: o.text })),
    correct: shuffled.findIndex((o) => o.ok),
  })
}

function autoWord(rng, kind) {
  const nm = rng.pick(NAMES)
  const th = rng.pick(THINGS)
  if (kind === 'cm_measure' || kind === 'length_cmp') {
    const e = genOp(rng, kind)
    return g1Word5BoxBlock(makeWord(e.op === '+' ? 'unit-add' : 'unit-sub', { a: e.a, b: e.b, nm, th, unit: 'cm' }))
  }
  const e = genOp(rng, kind)
  return g1Word5BoxBlock(makeWord(e.op === '+' ? 'add' : 'sub', { a: e.a, b: e.b, nm, th }))
}

function compareBlock(rng, kind, n = 4) {
  const items = []
  for (let i = 0; i < n; i++) {
    if (kind === 'cmp10' || kind === 'num0_5' || kind === 'num6_10' || kind === 'moreless10') {
      const hi = kind === 'num0_5' ? 5 : 10
      items.push({ l: String(rng.int(0, hi)), r: String(rng.int(0, hi)) })
    } else if (kind === 'cmp100' || kind === 'num100' || kind === 'table100') {
      items.push({ l: String(rng.int(10, 99)), r: String(rng.int(10, 99)) })
    } else {
      const e = genOp(rng, kind)
      const e2 = genOp(rng, kind)
      const roll = rng.int(0, 2)
      const r = roll === 0 ? String(e2.r) : roll === 1 ? String(e.r) : `${e2.a} ${e2.op} ${e2.b}`
      items.push({ l: `${e.a} ${e.op} ${e.b}`, r })
    }
  }
  return compare('Điền dấu >, <, = thích hợp vào ô tròn:', items)
}

function matchBlock(rng, kind) {
  const pairs = rng.shuffle(PAIRS)
  const used = new Set()
  const es = []
  let guard = 0
  while (es.length < 3 && guard++ < 150) {
    const e = genOp(rng, kind)
    if (!used.has(e.r)) { used.add(e.r); es.push(e) }
  }
  const order = rng.shuffle([0, 1, 2])
  const left = es.map((e, i) => ({ icon: pairs[i][0], label: `${e.a} ${e.op} ${e.b}` }))
  const right = order.map((i) => ({ icon: pairs[i][1], label: String(es[i].r) }))
  const map = left.map((_, i) => order.indexOf(i))
  return match('Nối phép tính với kết quả đúng:', left, right, map)
}

function tfBlock(rng, kind, n = 3) {
  const items = Array.from({ length: n }, () => {
    const e = genOp(rng, kind)
    const wrong = rng.next() > 0.5
    const delta = rng.pick([-2, -1, 1, 2].filter((d) => e.r + d >= 0))
    return { text: `${e.a} ${e.op} ${e.b} = ${wrong ? e.r + delta : e.r}` }
  })
  return truefalse('Đúng ghi Đ, sai ghi S:', items)
}

/* ==================== BỘ SINH ĐỀ ĐỘNG THEO TỪNG CHỦ ĐỀ LỚP 1 KNTT ==================== */
export function generateBlocks(kind, goal, seed) {
  const rng = makeRng(seed)

  // 1. Tiết học đầu tiên & Các số 0–5, 6–10
  if (kind === 'intro' || kind === 'num0_5' || kind === 'num6_10') {
    const isLow = kind !== 'num6_10'
    const chars = isLow ? ['0', '1', '2', '3', '4', '5'] : ['6', '7', '8', '9', '10']
    const lo = isLow ? 1 : 6
    const hi = isLow ? 5 : 10
    const countBlk = g1CountVisualBlock({
      items: [
        { mode: 'dots', count: rng.int(lo, hi), label: 'chấm tròn' },
        { mode: 'dots', count: rng.int(lo, hi), label: 'chấm tròn' },
      ],
    })
    const seqStart = isLow ? 0 : 5
    const seqBlk = fill('Điền số thích hợp vào ô trống:', [
      cellsItem([seqStart, seqStart + 1, seqStart + 2, seqStart + 3, seqStart + 4, seqStart + 5], [1, 3, 5], false),
    ])
    if (goal === 'kp') return [g1TraceNumBlock({ chars: chars.slice(0, 4) }), countBlk]
    if (goal === 'hd') return [countBlk, seqBlk, g1VisualCompareBlock({ mode: 'icons', items: [{ left: rng.int(lo, hi), right: rng.int(lo, hi), iconL: 'apple', iconR: 'apple' }] })]
    return [g1TraceNumBlock({ chars: chars.slice(0, 3) }), countBlk, seqBlk]
  }

  // 2. Nhiều hơn, ít hơn, bằng nhau & So sánh số PV 10
  if (kind === 'moreless10' || kind === 'cmp10') {
    const ic = rng.pick(['apple', 'flower', 'star', 'fish'])
    const ic2 = rng.pick(['bee', 'carrot', 'leaf', 'balloon'])
    const vCmp = g1VisualCompareBlock({
      mode: 'icons',
      items: [
        { left: rng.int(2, 8), right: rng.int(2, 8), iconL: ic, iconR: ic },
        { left: rng.int(2, 9), right: rng.int(2, 9), iconL: ic2, iconR: ic2 },
      ],
    })
    if (goal === 'kp') return [g1TraceNumBlock({ prompt: 'Tập viết dấu >, <, =:', chars: ['>', '<', '='] }), vCmp]
    if (goal === 'hd') return [vCmp, compareBlock(rng, 'cmp10', 4)]
    return [vCmp, compareBlock(rng, 'cmp10', 6), g1CountVisualBlock({ items: [{ mode: 'dots', count: rng.int(3, 10), label: 'chấm tròn' }] })]
  }

  // 3. Mấy và mấy (Tách – gộp số PV 10)
  if (kind === 'split10' || kind === 'num0_10_mix') {
    const mkSplit = () => {
      const t = rng.int(5, 10)
      const a = rng.int(1, t - 1)
      return { total: t, a, b: t - a, hide: rng.pick(['total', 'a', 'b']) }
    }
    const sm = g1SplitMergeBlock({ items: [mkSplit(), mkSplit(), mkSplit()] })
    if (goal === 'kp') return [sm, g1CountVisualBlock({ items: [{ mode: 'dots', count: rng.int(4, 10), label: 'chấm tròn' }] })]
    if (goal === 'hd') return [sm, compareBlock(rng, 'cmp10', 4)]
    return [sm, fill('Điền số thích hợp vào dãy số:', [cellsItem([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].slice(0, 7), [1, 3, 5], false)]), compareBlock(rng, 'cmp10', 4)]
  }

  // 4. Hình phẳng (Bài 7–9, 19)
  if (kind === 'flatshape') {
    const sh = g1ShapesBlock({
      mode: 'flat',
      flatCounts: { square: rng.int(1, 4), circle: rng.int(1, 4), triangle: rng.int(1, 4), rect: rng.int(1, 4) },
    })
    const mcq = makeShuffledMcq(rng, rng.pick(FLATSHAPE_MCQS))
    if (goal === 'kp') return [sh, mcq]
    if (goal === 'hd') return [sh, mcq]
    return [sh, mcq, compareBlock(rng, 'cmp10', 4)]
  }

  // 5. Hình khối (Bài 14, 16)
  if (kind === 'solid1') {
    const sh = g1ShapesBlock({
      mode: 'solid',
      solidCounts: { cube: rng.int(2, 5), box: rng.int(2, 5) },
    })
    const mcq = makeShuffledMcq(rng, rng.pick(SOLID1_MCQS))
    return [sh, mcq, fill('Tính nhẩm (Số ?):', nOf(rng, 'addsub10', 4).map((e) => eqItem(e)))]
  }

  // 6. Vị trí, định hướng không gian (Bài 15)
  if (kind === 'position') {
    const mcq1 = makeShuffledMcq(rng, POSITION_MCQS[rng.int(0, 1)])
    const mcq2 = makeShuffledMcq(rng, POSITION_MCQS[rng.int(2, 3)])
    const tf = truefalse('Đúng ghi Đ, sai ghi S (Quan sát lớp học của em):', [
      { text: 'Mặt bảng ở phía trước chỗ ngồi của em.', v: true },
      { text: 'Bầu trời ở phía dưới mặt đất.', v: false },
      { text: 'Em cầm bút viết bằng tay phải.', v: true },
    ])
    return [mcq1, tf, mcq2]
  }

  // 7. Phép cộng, phép trừ trong phạm vi 10 (Bài 10–13, 18, 20, 38)
  if (kind === 'add10' || kind === 'sub10' || kind === 'addsub10') {
    const calc = fill('Tính nhẩm (Số ?):', nOf(rng, kind, 6).map((e) => eqItem(e)))
    const word = autoWord(rng, kind)
    if (goal === 'kp') {
      const t = rng.int(5, 10)
      const a = rng.int(1, t - 1)
      return [
        g1SplitMergeBlock({ items: [{ total: t, a, b: t - a, hide: 'total' }, { total: rng.int(5, 10), a: 3, b: 4, hide: 'b' }] }),
        fill('Tính nhẩm:', nOf(rng, kind, 4).map((e) => eqItem(e))),
        word,
      ]
    }
    if (goal === 'hd') return [calc, matchBlock(rng, kind), compareBlock(rng, kind, 4)]
    return [calc, compareBlock(rng, kind, 4), word]
  }

  // 8. Các số đến 100, So sánh số 2 chữ số, Bảng 1–100 (Bài 21–24)
  if (kind === 'num100' || kind === 'cmp100' || kind === 'table100') {
    const range = rng.pick(['1-20', '21-40', '41-60', '61-80', '81-100'])
    const start = Number(range.split('-')[0])
    const blanks = [start + 2, start + 5, start + 9, start + 13, start + 17]
    const pv = g1PlaceValueBlock({
      rows: [
        { num: rng.int(12, 39), hide: ['write', 'read'] },
        { num: rng.int(41, 69), hide: ['tens', 'ones', 'read'] },
        { num: rng.int(71, 98), hide: ['tens', 'ones', 'write'] },
      ],
    })
    if (kind === 'table100') {
      return [g1Table100Block({ range, blanks }), pv]
    }
    if (kind === 'cmp100') {
      return [
        g1VisualCompareBlock({
          mode: 'numbers',
          items: [
            { left: rng.int(12, 98), right: rng.int(12, 98) },
            { left: rng.int(12, 98), right: rng.int(12, 98) },
            { left: rng.int(12, 98), right: rng.int(12, 98) },
            { left: rng.int(12, 98), right: rng.int(12, 98) },
          ],
        }),
        g1Table100Block({ range, blanks }),
      ]
    }
    return [
      g1CountVisualBlock({
        items: [
          { mode: 'sticks', count: rng.int(21, 58), label: 'que tính' },
          { mode: 'cubes', count: rng.int(22, 65), label: 'khối lập phương' },
        ],
      }),
      pv,
    ]
  }

  // 9. Độ dài và đo độ dài (Bài 25–28, 40)
  if (kind === 'length_cmp' || kind === 'cm_measure') {
    const ruler = g1RulerCmBlock({
      items: [
        { obj: 'pencil', len: rng.int(4, 12), label: 'Bút chì dài' },
        { obj: 'ribbon', len: rng.int(5, 13), label: 'Băng giấy dài' },
      ],
    })
    const calc = fill('Tính (Số ?):', nOf(rng, 'cm_measure', 4).map((e) => eqItem(e, 'cm')))
    if (kind === 'length_cmp') {
      return [makeShuffledMcq(rng, rng.pick(LENGTH_MCQS)), ruler, calc]
    }
    return [ruler, calc, autoWord(rng, 'cm_measure')]
  }

  // 10. Cộng, trừ KHÔNG NHỚ trong phạm vi 100 (Bài 29–33, 39, 41)
  if (['add100_21', 'add100_22', 'sub100_21', 'sub100_22', 'addsub100'].includes(kind)) {
    const vertItems = nOf(rng, kind, 4).map((e) => ({ a: String(e.a), b: String(e.b), op: e.op }))
    const vertBlk = g1VertNoCarryBlock({ items: vertItems })
    const mental = fill('Tính nhẩm (Số ?):', nOf(rng, kind, 6).map((e) => eqItem(e)))
    const word = autoWord(rng, kind)
    if (goal === 'kp') return [vertBlk, mental]
    if (goal === 'hd') return [vertBlk, compareBlock(rng, kind, 4), word]
    return [vertBlk, compareBlock(rng, kind, 4), word]
  }

  // 11. Thời gian: Xem giờ đúng, Các ngày trong tuần, Xem lịch (Bài 34–37)
  if (kind === 'clock1') {
    const hours = rng.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]).slice(0, 3)
    return [
      g1ClockHourBlock({ clocks: hours.map((h) => ({ hour: h })) }),
      fill('Tính nhẩm (Số ?):', nOf(rng, 'addsub100', 4).map((e) => eqItem(e))),
    ]
  }
  if (kind === 'week1') {
    const blanks = rng.shuffle([0, 1, 2, 3, 4, 5, 6]).slice(0, 3)
    return [
      g1CalendarWeekBlock({ mode: 'week', prompt: 'Điền các ngày còn thiếu trong tuần:', blanks }),
      g1CalendarWeekBlock({ mode: 'calendar', month: rng.int(1, 12), day: rng.int(3, 27), wdIdx: rng.int(0, 6) }),
    ]
  }
  if (kind === 'calendar1') {
    const hours = rng.shuffle([6, 7, 8, 9, 10, 11]).slice(0, 2)
    return [
      g1CalendarWeekBlock({ mode: 'calendar', month: rng.int(1, 12), day: rng.int(3, 27), wdIdx: rng.int(0, 6) }),
      g1ClockHourBlock({ clocks: hours.map((h) => ({ hour: h })) }),
    ]
  }

  return [
    fill('Tính nhẩm (Số ?):', nOf(rng, 'addsub10', 6).map((e) => eqItem(e))),
    compareBlock(rng, 'addsub10', 4),
    autoWord(rng, 'addsub10'),
  ]
}

/* ==================== CẤU HÌNH MẶC ĐỊNH PHIẾU TOÁN 1 ==================== */
export const defaultMeta = () => ({
  lessonNo: 1,
  goal: 'lt',
  theme: 'forest',
  orientation: 'portrait',
  fontPt: 16.5, // Cỡ chữ lớn hơn lớp 2–5, thân thiện trẻ 6–7 tuổi
  margin: 10,
  school: '',
  className: '',
  studentName: '',
  date: '',
  title: 'PHIẾU HỌC TẬP – TOÁN 1',
  praise: '',
  stars: 0,
  deco: [...THEMES.forest.deco],
  showDeco: true,
  bw: false,
  photocopy: false,
  seed: 1,
  layoutMode: 'auto',
  lineStyle: 'dotted',
  bgType: 'solid',
  paperBg: '',
  bgGrad1: '#fff7ed',
  bgGrad2: '#fef3c7',
  bgGradDir: '180deg',
  bgPattern: 'none',
  bgOpacity: 1,
  patternOpacity: 0.55,
  bgImage: '',
  bgImageMode: 'cover',
  frameBorderStyle: 'auto',
  frameBorderWidth: 3,
  frameBorderColor: '',
  printKeepBg: true,
  printEco: false,
  showQr: false,
})

export const createPage = (label = 'Trang 1 – Phiếu bài tập', blocks = [], opts = {}) => ({
  id: uid(),
  label,
  showHeader: opts.showHeader ?? true,
  forceAnswer: opts.forceAnswer ?? false,
  blocks,
  canvasItems: opts.canvasItems || [],
})

export function generateSheet(lessonNo, goal, base = {}, seed = 7) {
  const lesson = lessonByNo(lessonNo)
  const curated = CURATED[lesson.no]
  const rawBlocks = curated && seed === 7
    ? curated(goal)
    : generateBlocks(lesson.kind, goal, seed * 977 + (lesson.no + 1) * 31 + goal.charCodeAt(0))
  const blocks = [...rawBlocks, footerBlock(base.praise || '', base.stars || 0)]
  const meta = { ...defaultMeta(), ...base, lessonNo: lesson.no, goal, seed, kind: lesson.kind }
  return {
    meta,
    pages: [createPage('Trang 1 – Phiếu bài tập', blocks, { showHeader: true, canvasItems: base.canvasItems || [] })],
  }
}

export function refreshMathVizItems(canvasItems = [], seed = 17) {
  const rng = makeRng(seed * 131 + 19)
  return (canvasItems || []).map((item) => {
    if (item.kind !== 'mathviz' || !item.params) return item
    const v = { ...item.params }
    if (item.vizType === 'clock') {
      v.hour = rng.int(1, 12)
      v.minute = 0 // Toán 1 chỉ xem giờ đúng!
    } else if (item.vizType === 'numline') {
      const step = Math.min(10, v.step || 1)
      v.start = step >= 10 ? rng.int(1, 4) * 10 : rng.int(0, 5)
    } else if (item.vizType === 'partwhole') {
      const t = rng.int(5, 10)
      const a = rng.int(1, t - 1)
      v.total = t; v.partA = a; v.partB = t - a
    } else if (item.vizType === 'shapeRuler') {
      v.rulerLen = rng.int(3, 14)
    }
    return { ...item, params: v }
  })
}

export function blocksFingerprint(pages = []) {
  return JSON.stringify(
    (pages || [])
      .filter((pg) => !pg.forceAnswer && !pg.isAnswerSheet)
      .map((pg) => (pg.blocks || []).filter((b) => !['selfeval', 'praise', 'footer'].includes(b.type)).map(({ id, box, ...rest }) => rest)),
  )
}

export function newBlockOfType(type, meta) {
  const kind = meta?.kind || 'addsub10'
  const rng = makeRng(Date.now() % 100000)

  switch (type) {
    // 12 Khối sư phạm SVG Toán 1 – KNTT
    case 'g1TraceNum': return g1TraceNumBlock()
    case 'g1SplitMerge': return g1SplitMergeBlock()
    case 'g1CountVisual': return g1CountVisualBlock({
      items: [
        { mode: 'dots', count: rng.int(3, 10), label: 'chấm tròn' },
        { mode: 'sticks', count: rng.int(12, 38), label: 'que tính' },
      ],
    })
    case 'g1Table100': return g1Table100Block()
    case 'g1PlaceValue': return g1PlaceValueBlock()
    case 'g1VertNoCarry': return g1VertNoCarryBlock({
      items: nOf(rng, 'addsub100', 4).map((e) => ({ a: String(e.a), b: String(e.b), op: e.op })),
    })
    case 'g1Word5Box': return autoWord(rng, kind)
    case 'g1Shapes': return g1ShapesBlock()
    case 'g1RulerCm': return g1RulerCmBlock()
    case 'g1ClockHour': return g1ClockHourBlock()
    case 'g1CalendarWeek': return g1CalendarWeekBlock()
    case 'g1VisualCompare': return g1VisualCompareBlock()
    case 'g1NumberTrain': return block('g1NumberTrain', 'Điền số thích hợp vào các toa tàu còn trống:', {
      nums: [3, 4, 5, 6, 7, 8], blanks: [1, 3, 5],
    })
    case 'g1CircleMaxMin': return block('g1CircleMaxMin', 'Khoanh tròn vào số LỚN NHẤT:', {
      mode: 'max', shape: rng.pick(['apple', 'star', 'jar']), nums: [rng.int(1, 9), rng.int(1, 9), rng.int(1, 10), rng.int(1, 8)],
    })
    case 'g1BoardGame': return block('g1BoardGame', 'Trò chơi nhóm: Bàn cờ Cầu thang – Cầu trượt mini:', {
      cells: [
        { no: 1, label: 'XUẤT PHÁT', ans: '' },
        { no: 2, label: '3 + 4 = ?', ans: '7' },
        { no: 3, label: '5 ? 8', ans: '<' },
        { no: 4, label: 'Leo thang ↑8', ans: '' },
        { no: 5, label: '9 − 3 = ?', ans: '6' },
        { no: 6, label: 'Trượt ↓2', ans: '' },
        { no: 7, label: '10 ? 7', ans: '>' },
        { no: 8, label: '6 + 4 = ?', ans: '10' },
        { no: 9, label: 'ĐÍCH 🏆', ans: '' },
      ],
    })
    case 'g1CompositeShapes': return block('g1CompositeShapes', 'Quan sát hình ghép rồi đếm số lượng từng hình:', {
      model: rng.pick(['house', 'train', 'robot']),
    })

    // Các dạng cơ bản & sinh động chuẩn Toán 1
    case 'vertical': return vertical('Đặt tính rồi tính (không nhớ):', nOf(rng, 'addsub100', 4).map((e) => ({ a: String(e.a), b: String(e.b), op: e.op })))
    case 'fill': return fill('Tính nhẩm (Số ?):', nOf(rng, kind, 6).map((e) => eqItem(e)))
    case 'compare': return compareBlock(rng, kind, 4)
    case 'truefalse': return tfBlock(rng, kind, 3)
    case 'match': return matchBlock(rng, kind)
    case 'chain': return chainBlock(rng.pick(['train', 'caterpillar', 'lotus', 'sprout']), rng.int(2, 5), [{ op: '+ 3' }, { op: '− 2' }, { op: '+ 4' }])
    case 'maze': return mazeBlock({ mazeTheme: rng.pick(['bee', 'rabbit', 'mouse']) })
    case 'colorby': return colorByBlock({ shape: rng.pick(['apple', 'flower', 'butterfly', 'rocket']) })
    case 'spotfix': return spotFixBlock()
    case 'measure': return measureBlock()
    case 'mcq': return mcqBlock({ shape: rng.pick(['cloud', 'star', 'leaf']) })
    case 'mathHouse': return {
      id: uid(), type: 'mathHouse', prompt: 'Điền số thích hợp vào các ô cửa sổ của Ngôi nhà tách – gộp:', icon: 'barn',
      houses: [
        { total: 8, rows: [{ left: '5', right: '', blank: 'right' }, { left: '', right: '2', blank: 'left' }, { left: '4', right: '', blank: 'right' }] },
        { total: 10, rows: [{ left: '6', right: '', blank: 'right' }, { left: '', right: '3', blank: 'left' }, { left: '7', right: '', blank: 'right' }] },
      ],
    }
    case 'mathFlower': return {
      id: uid(), type: 'mathFlower', prompt: 'Tính nhẩm rồi viết kết quả vào cánh hoa:', icon: 'flower',
      coreOp: '+ 2', petals: ['1', '3', '5', '6', '7', '8'],
    }
    case 'addPyramid': return {
      id: uid(), type: 'addPyramid', prompt: 'Điền số vào viên gạch còn trống (số trên bằng tổng 2 số ngay bên dưới):', icon: 'cube',
      pyramids: [
        { base: [2, 3, 1], hide: [3, 4, 5] },
        { base: [3, 2, 4], hide: [4, 5] },
      ],
    }
    case 'balanceCompare': return {
      id: uid(), type: 'balanceCompare', prompt: 'Điền dấu >, <, = thích hợp vào hình tròn ở trụ cân:', icon: 'apple',
      items: [
        { left: '4 + 3', right: '8', unit: '' },
        { left: '9 − 2', right: '5 + 2', unit: '' },
      ],
    }
    case 'pictoChart': return {
      id: uid(), type: 'pictoChart', prompt: 'Đếm số hình trong bảng rồi điền số thích hợp:', icon: 'star',
      cols: [
        { icon: 'apple', label: 'Táo', count: 5 },
        { icon: 'carrot', label: 'Cà rốt', count: 3 },
        { icon: 'flower', label: 'Hoa', count: 6 },
        { icon: 'star', label: 'Sao', count: 4 },
      ],
    }
    case 'selfeval': return selfEvalBlock()
    case 'praise': return praiseBlock()
    case 'footer': return footerBlock()
    default: return autoWord(rng, kind)
  }
}

export function cloneItemBumped(item) {
  if (!item || typeof item !== 'object') return { k: 'eq', left: '3 + 4', unit: '', ans: '7' }
  const it = JSON.parse(JSON.stringify(item))
  const keys = ['left', 'l', 'r', 'text', 'a', 'b', 'pre', 'post', 'expr', 'shown']
  const nums = []
  keys.forEach((k) => { if (typeof it[k] === 'string') nums.push(minNumber(it[k])) })
  if (it.cells) it.cells.forEach((c) => nums.push(minNumber(c.t ?? c.a)))
  const low = Math.min(...nums.filter((x) => Number.isFinite(x)), 9)
  const d = Math.max(Math.floor(Math.random() * 3) - 1 || 1, -low + 1 > 0 ? -low : -9)
  if (it.k === 'split') return it
  keys.forEach((k) => { if (typeof it[k] === 'string' && !['pre', 'post'].includes(k)) it[k] = shiftNumbers(it[k], d) })
  if (it.k === 'eq2') it.ans = shiftNumbers(it.ans, d)
  if (it.cells) it.cells = it.cells.map((c) => (c.t != null ? { t: shiftNumbers(c.t, d) } : { a: shiftNumbers(c.a, d) }))
  if (it.k === 'count') it.n = Math.max(1, Math.min(10, it.n + d))
  if (it.k === 'eq') { const v = evalExpr(it.left); if (v != null) it.ans = String(v) }
  return it
}
