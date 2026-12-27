import { makeRng } from './rng'
import { evalExpr, hasBorrow, hasCarryAdd, shiftNumbers, minNumber, readViNumber } from './math'
import { THEMES } from './themes'
import { uid } from './id'
import { lessonByNo } from '../data/curriculum'
import { CURATED } from '../data/curated'

export { uid }

export const GENERATOR_VERSION = 3

const NAMES = ['Nam', 'Mai', 'Việt', 'Mi', 'Rô-bốt', 'An', 'Lan', 'Hà']
const SMALL_THINGS = ['quả táo', 'bông hoa', 'quả cam', 'viên kẹo', 'viên bi', 'quyển vở', 'chiếc bút', 'con chim']
const LARGE_THINGS = ['viên bi', 'quyển vở', 'bông hoa', 'viên kẹo', 'chiếc bút', 'quả táo', 'nhãn vở', 'quả cam', 'tờ giấy màu', 'hạt đậu']
const CM_ADD_SCENES = [
  { aLabel: 'Băng giấy xanh', bLabel: 'băng giấy đỏ', reply: 'Trả lời: Cả hai băng giấy dài' },
  { aLabel: 'Đoạn dây đỏ', bLabel: 'đoạn dây vàng', reply: 'Trả lời: Cả hai đoạn dây dài' },
  { aLabel: 'Băng ruy-băng hồng', bLabel: 'băng ruy-băng xanh', reply: 'Trả lời: Cả hai băng ruy-băng dài' },
]
const CM_SUB_SCENES = [
  { item: 'Sợi dây', verb: 'cắt đi', reply: 'Trả lời: Sợi dây còn lại dài' },
  { item: 'Băng giấy', verb: 'cắt bớt', reply: 'Trả lời: Băng giấy còn lại dài' },
  { item: 'Đoạn ruy-băng', verb: 'dùng hết', reply: 'Trả lời: Đoạn ruy-băng còn lại dài' },
]
const THING_ICONS = {
  'quả táo': 'apple',
  'bông hoa': 'flower',
  'quả cam': 'apple',
  'viên kẹo': 'star',
  'cái kẹo': 'star',
  'viên bi': 'star',
  'quyển vở': 'book',
  'nhãn vở': 'book',
  'chiếc bút': 'pencil',
  'bút chì': 'pencil',
  'tờ giấy màu': 'leaf',
  'hạt đậu': 'leaf',
  'con chim': 'chick',
}
const PAIRS = [['cat', 'fish'], ['bee', 'flower'], ['rabbit', 'carrot']]
const WEEKDAYS = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật']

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
  if (kind === 'add100_22') return genNoCarryAdd(rng, 11, 88, 11, 88, 99)
  if (kind === 'sub100_21') return genNoBorrowSub(rng, 12, 99, 1, 9)
  if (kind === 'sub100_22') return genNoBorrowSub(rng, 22, 99, 11, 88)
  if (kind === 'addsub100' || kind === 'num100' || kind === 'cmp100' || kind === 'table100') {
    return op === '+' ? genNoCarryAdd(rng, 11, 88, 1, 88, 99) : genNoBorrowSub(rng, 12, 99, 1, 88)
  }
  if (kind === 'cm_measure' || kind === 'length_cmp') {
    return op === '+' ? genNoCarryAdd(rng, 2, 14, 1, 14, 19) : genNoBorrowSub(rng, 5, 19, 1, 9)
  }
  // Phạm vi 10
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

const uniqueInts = (rng, count, lo, hi) => {
  const s = new Set()
  let guard = 0
  while (s.size < count && guard++ < 200) s.add(rng.int(lo, hi))
  while (s.size < count) s.add(lo + s.size)
  return [...s]
}

// Sinh mảng n số trong [lo, hi] đảm bảo GIÁ TRỊ LỚN NHẤT LÀ DUY NHẤT (không bao giờ hòa nhau ở câu "Loại có nhiều nhất")
const uniqueMaxCounts = (rng, count, lo, hi) => {
  const span = hi - lo + 1
  if (span >= count) return rng.shuffle(uniqueInts(rng, count, lo, hi))
  const maxVal = rng.int(Math.min(hi, lo + 2), hi)
  const others = Array.from({ length: count - 1 }, () => rng.int(lo, Math.max(lo, maxVal - 1)))
  return rng.shuffle([maxVal, ...others])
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
  const { a, b, th, nm, unit, sceneIdx = 0 } = v
  if (type === 'unit-add') {
    const sc = CM_ADD_SCENES[sceneIdx % CM_ADD_SCENES.length]
    return {
      text: `${sc.aLabel} dài ${a} ${unit || 'cm'}, ${sc.bLabel} dài ${b} ${unit || 'cm'}. Hỏi cả hai dài bao nhiêu xăng-ti-mét?`,
      a, b, op: '+', unit: unit || 'cm',
      replyPrefix: sc.reply,
      calculation: `${a} + ${b} = ${a + b} (${unit || 'cm'})`,
      finalAnswer: `Đáp số: ${a + b} ${unit || 'cm'}.`,
    }
  }
  if (type === 'unit-sub') {
    const sc = CM_SUB_SCENES[sceneIdx % CM_SUB_SCENES.length]
    return {
      text: `${sc.item} dài ${a} ${unit || 'cm'}, ${sc.verb} ${b} ${unit || 'cm'}. Hỏi ${sc.item.toLowerCase()} còn lại dài bao nhiêu xăng-ti-mét?`,
      a, b, op: '−', unit: unit || 'cm',
      replyPrefix: sc.reply,
      calculation: `${a} − ${b} = ${a - b} (${unit || 'cm'})`,
      finalAnswer: `Đáp số: ${a - b} ${unit || 'cm'}.`,
    }
  }
  if (type === 'sub') {
    return {
      text: `${nm} có ${a} ${th}. ${nm} tặng bạn ${b} ${th}. Hỏi ${nm} còn lại bao nhiêu ${th}?`,
      a, b, op: '−', unit: th,
      replyPrefix: `Trả lời: ${nm} còn lại`,
      calculation: `${a} − ${b} = ${a - b} (${th})`,
      finalAnswer: `Đáp số: ${a - b} ${th}.`,
    }
  }
  return {
    text: `${nm} có ${a} ${th}. ${nm} được tặng thêm ${b} ${th}. Hỏi ${nm} có tất cả bao nhiêu ${th}?`,
    a, b, op: '+', unit: th,
    replyPrefix: `Trả lời: ${nm} có tất cả`,
    calculation: `${a} + ${b} = ${a + b} (${th})`,
    finalAnswer: `Đáp số: ${a + b} ${th}.`,
  }
}

// Đổi nhanh ngữ cảnh (tên nhân vật Nam/Mai/Việt/Mi/Rô-bốt & đồ vật) 1-Click mà giữ nguyên 100% số liệu phép tính
export function swapWordContext(b) {
  const a = Number(b?.a) || 5
  const bNum = Number(b?.b) || 3
  const isSub = b?.op === '−' || b?.op === '-'
  const isCm = (b?.unit || '').trim().toLowerCase() === 'cm'
  const nextIdx = ((Number(b?._ctxIdx) || 0) + 1)

  if (isCm) {
    const spec = makeWord(isSub ? 'unit-sub' : 'unit-add', { a, b: bNum, unit: 'cm', sceneIdx: nextIdx })
    return { ...b, ...spec, _ctxIdx: nextIdx }
  }

  const heroPool = ['Nam', 'Mai', 'Việt', 'Mi', 'Rô-bốt']
  const thingPool = Math.max(a, bNum) > 10 ? LARGE_THINGS : SMALL_THINGS
  const curText = String(b?.text || '')
  let nm = heroPool[nextIdx % heroPool.length]
  if (curText.startsWith(nm)) nm = heroPool[(nextIdx + 1) % heroPool.length]
  let th = thingPool[nextIdx % thingPool.length]
  if (th === b?.unit) th = thingPool[(nextIdx + 1) % thingPool.length]

  const spec = makeWord(isSub ? 'sub' : 'add', { a, b: bNum, nm, th })
  return {
    ...b,
    ...spec,
    visualIcon: b?.visualIcon ? (THING_ICONS[th] || 'apple') : b?.visualIcon,
    _ctxIdx: nextIdx,
  }
}

export const wordBlock = (w, prompt) => block('word', prompt || 'Bài toán vận dụng: Viết phép tính thích hợp rồi trả lời:', { ...w })

/* ---------- 13 KHỐI SƯ PHẠM SVG TOÁN 1 – KNTT ---------- */
export const g1ExploreModelBlock = (opts = {}) => block('g1ExploreModel', opts.prompt || 'Khám phá kiến thức mới (Quan sát mẫu):', {
  modelType: opts.modelType || 'count',
  caption: opts.caption || 'Quan sát ví dụ mẫu để nhận biết kiến thức mới:',
  ...opts,
})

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
  showOp: !!opts.showOp,
  visualIcon: opts.visualIcon || null,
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

export const g1NumberTrainBlock = (opts = {}) => block('g1NumberTrain', opts.prompt || 'Điền số thích hợp vào các toa tàu còn trống:', {
  nums: opts.nums || [3, 4, 5, 6, 7, 8],
  blanks: opts.blanks || [1, 3, 5],
})

export const g1CircleMaxMinBlock = (opts = {}) => block('g1CircleMaxMin', opts.prompt || (opts.mode === 'min' ? 'Khoanh tròn vào số BÉ NHẤT:' : 'Khoanh tròn vào số LỚN NHẤT:'), {
  mode: opts.mode === 'min' ? 'min' : 'max',
  shape: opts.shape || 'apple',
  nums: opts.nums || [4, 9, 6, 2],
})

export const g1BoardGameBlock = (opts = {}) => block('g1BoardGame', opts.prompt || 'Góc Thử thách – Trò chơi mini (Bàn cờ Cầu thang – Cầu trượt):', {
  cells: opts.cells || [
    { no: 1, label: 'XUẤT PHÁT', ans: '' },
    { no: 2, label: '3 + 4 = ?', ans: '7' },
    { no: 3, label: '5 ? 8', ans: '<' },
    { no: 4, label: 'Leo thang ↑8', ans: '' },
    { no: 5, label: '9 − 3 = ?', ans: '6' },
    { no: 6, label: 'Trượt ↓2', ans: '' },
    { no: 7, label: '10 ? 7', ans: '>' },
    { no: 8, label: '6 + 4 = ?', ans: '10' },
    { no: 9, label: 'ĐÍCH', ans: '' },
  ],
})

export const g1CompositeShapesBlock = (opts = {}) => block('g1CompositeShapes', opts.prompt || 'Quan sát hình ghép rồi đếm số lượng từng hình:', {
  model: opts.model || 'house',
})

/* ---------- Các khối sinh động khác (chuẩn hóa 100% Toán 1) ---------- */
export const chainBlock = (style = 'train', start = '3', steps = [{ op: '+ 4' }, { op: '− 2' }, { op: '+ 3' }], prompt) =>
  block('chain', prompt || 'Tính giá trị dãy phép tính rồi điền số vào dấu ?:', { style, start: String(start), steps })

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
  loColor: opts.loColor || 'xanh',
  items: opts.items || [
    { expr: '4 + 3' }, { expr: '2 + 3' }, { expr: '5 + 4' },
    { expr: '9 − 2' }, { expr: '8 − 4' }, { expr: '6 + 3' },
  ],
})

export const spotFixBlock = (opts = {}) => block('spotfix', opts.prompt || 'Kiểm tra cách đặt tính: Ghi Đ/S rồi đặt tính lại cho đúng:', {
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

export const mathHouseBlock = (opts = {}) => ({
  id: uid(),
  type: 'mathHouse',
  prompt: opts.prompt || 'Hoàn thành Ngôi nhà tách – gộp số (số ở mái bằng tổng 2 số cùng tầng):',
  icon: 'barn',
  style: {},
  houses: opts.houses || [
    { total: 8, rows: [{ left: '5', right: '', blank: 'right' }, { left: '', right: '2', blank: 'left' }, { left: '4', right: '', blank: 'right' }] },
    { total: 10, rows: [{ left: '6', right: '', blank: 'right' }, { left: '', right: '3', blank: 'left' }, { left: '7', right: '', blank: 'right' }] },
  ],
})

export const mathFlowerBlock = (opts = {}) => ({
  id: uid(),
  type: 'mathFlower',
  prompt: opts.prompt || 'Tính nhẩm rồi viết kết quả vào các cánh hoa:',
  icon: 'flower',
  style: {},
  coreOp: opts.coreOp || '+ 2',
  petals: opts.petals || ['1', '3', '4', '5', '6', '8'],
})

export const addPyramidBlock = (opts = {}) => ({
  id: uid(),
  type: 'addPyramid',
  prompt: opts.prompt || 'Tháp cộng số: Điền số vào ô trống (số trên bằng tổng 2 số ngay bên dưới):',
  icon: 'cube',
  style: {},
  pyramids: opts.pyramids || [
    { base: [2, 3, 1], hide: [3, 4, 5] },
    { base: [3, 2, 4], hide: [4, 5] },
  ],
})

export const balanceCompareBlock = (opts = {}) => ({
  id: uid(),
  type: 'balanceCompare',
  prompt: opts.prompt || 'So sánh rồi điền dấu >, <, = thích hợp vào hình tròn ở trụ cân:',
  icon: 'apple',
  style: {},
  items: opts.items || [
    { left: '4 + 3', right: '8', unit: '' },
    { left: '9 − 2', right: '5 + 2', unit: '' },
  ],
})

export const pictoChartBlock = (opts = {}) => ({
  id: uid(),
  type: 'pictoChart',
  prompt: opts.prompt || 'Đếm số hình trong bảng rồi điền số thích hợp:',
  icon: 'star',
  style: {},
  cols: opts.cols || [
    { icon: 'apple', label: 'Táo', count: 5 },
    { icon: 'carrot', label: 'Cà rốt', count: 3 },
    { icon: 'flower', label: 'Hoa', count: 6 },
    { icon: 'star', label: 'Sao', count: 4 },
  ],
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
  { q: 'Em cầm bút viết bài bằng tay nào?', opts: ['Tay trái', 'Tay phải', 'Ở dưới', 'Ở sau'], ans: 1 },
]

const FLATSHAPE_MCQS = [
  { q: 'Mặt đồng hồ tròn hoặc chiếc đĩa tròn có dạng hình gì?', opts: ['Hình vuông', 'Hình tròn', 'Hình tam giác', 'Hình chữ nhật'], ans: 1 },
  { q: 'Chiếc khăn tay hình vuông có dạng hình gì?', opts: ['Hình tròn', 'Hình tam giác', 'Hình vuông', 'Hình chữ nhật'], ans: 2 },
  { q: 'Biển báo giao thông hình tam giác có mấy cạnh?', opts: ['2 cạnh', '3 cạnh', '4 cạnh', '5 cạnh'], ans: 1 },
  { q: 'Mặt bảng lớp học hoặc trang vở của em có dạng hình gì?', opts: ['Hình chữ nhật', 'Hình tròn', 'Hình tam giác', 'Hình vuông'], ans: 0 },
]

const SOLID1_MCQS = [
  { q: 'Viên xúc xắc hoặc khối ru-bích có dạng hình khối nào?', opts: ['Khối lập phương', 'Khối hộp chữ nhật', 'Hình tròn', 'Hình tam giác'], ans: 0 },
  { q: 'Hộp sữa tươi hoặc viên gạch xây nhà có dạng hình khối nào?', opts: ['Khối lập phương', 'Khối hộp chữ nhật', 'Hình tròn', 'Hình vuông'], ans: 1 },
  { q: 'Hộp quà có 6 mặt đều là hình vuông có dạng khối gì?', opts: ['Khối hộp chữ nhật', 'Khối lập phương', 'Hình chữ nhật', 'Hình tròn'], ans: 1 },
]

const LENGTH_MCQS = [
  { q: 'Bút chì dài 12 cm, cục tẩy dài 4 cm. Vật nào dài hơn?', opts: ['Bút chì dài hơn', 'Cục tẩy dài hơn', 'Hai vật dài bằng nhau', 'Không so sánh được'], ans: 0 },
  { q: 'Khi đo độ dài bút chì bằng thước cm, em đặt một đầu bút chì ở vạch số mấy?', opts: ['Vạch số 0', 'Vạch số 1', 'Vạch số 5', 'Vạch số 10'], ans: 0 },
  { q: 'Đơn vị xăng-ti-mét được viết tắt là gì?', opts: ['m', 'cm', 'kg', 'giờ'], ans: 1 },
  { q: 'Cây dừa cao hơn cây bụi. Vậy cây bụi như thế nào so với cây dừa?', opts: ['Cao hơn', 'Thấp hơn', 'Bằng nhau', 'Dài hơn'], ans: 1 },
]

const CLOCK_MCQS = [
  { q: 'Khi đồng hồ chỉ 7 giờ đúng, kim ngắn và kim dài chỉ vào số nào?', opts: ['Kim ngắn số 7, kim dài số 12', 'Kim ngắn số 12, kim dài số 7', 'Cả hai kim chỉ số 7', 'Kim ngắn số 6, kim dài số 12'], ans: 0 },
  { q: 'Bạn Nam đi học vào lúc nào là hợp lí nhất?', opts: ['7 giờ sáng', '12 giờ đêm', '10 giờ tối', '3 giờ sáng'], ans: 0 },
  { q: 'Kim dài chỉ số 12, kim ngắn chỉ số 9. Đồng hồ chỉ mấy giờ?', opts: ['9 giờ', '12 giờ', '3 giờ', '6 giờ'], ans: 0 },
]

const CALENDAR_MCQS = [
  { q: 'Một tuần lễ có bao nhiêu ngày?', opts: ['5 ngày', '6 ngày', '7 ngày', '10 ngày'], ans: 2 },
  { q: 'Nếu hôm nay là Thứ Tư thì ngày mai là thứ mấy?', opts: ['Thứ Ba', 'Thứ Năm', 'Thứ Sáu', 'Chủ nhật'], ans: 1 },
  { q: 'Nếu hôm nay là Thứ Sáu thì hôm qua là thứ mấy?', opts: ['Thứ Năm', 'Thứ Bảy', 'Thứ Tư', 'Chủ nhật'], ans: 0 },
  { q: 'Ngày cuối cùng của một tuần lễ là ngày nào?', opts: ['Thứ Hai', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'], ans: 3 },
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

/* ==================== BỘ TRỢ GIÚP SINH DẠNG BÀI PHÂN HÓA THEO 3 MỤC TIÊU ==================== */
function autoWord(rng, kind, { withOpSign = false } = {}) {
  const nm = rng.pick(NAMES)
  const e = genOp(rng, kind)
  const isLarge = ['add100_21', 'add100_22', 'sub100_21', 'sub100_22', 'addsub100', 'num100', 'cmp100', 'table100'].includes(kind) || Math.max(e.a, e.b, e.r) > 10
  const th = rng.pick(isLarge ? LARGE_THINGS : SMALL_THINGS)
  const spec = (kind === 'cm_measure' || kind === 'length_cmp')
    ? makeWord(e.op === '+' ? 'unit-add' : 'unit-sub', { a: e.a, b: e.b, nm, th, unit: 'cm', sceneIdx: rng.int(0, 2) })
    : makeWord(e.op === '+' ? 'add' : 'sub', { a: e.a, b: e.b, nm, th })

  if (withOpSign) {
    const icon = (kind === 'cm_measure' || kind === 'length_cmp') ? null : (THING_ICONS[th] || 'apple')
    return g1Word5BoxBlock({
      ...spec,
      showOp: true,
      visualIcon: e.a <= 10 && e.b <= 10 ? icon : null,
      prompt: 'Nhìn tình huống rồi điền số vào ô trống (có sẵn dấu phép tính) và trả lời:',
    })
  }
  return wordBlock(spec, 'Bài toán thực tế: Tự chọn phép tính thích hợp (điền cả số và dấu) rồi trả lời:')
}

function compareBlock(rng, kind, n = 4, exprMode = false) {
  const items = []
  for (let i = 0; i < n; i++) {
    if (!exprMode && ['cmp10', 'num0_5', 'num6_10', 'moreless10', 'split10', 'num0_10_mix'].includes(kind)) {
      const hi = kind === 'num0_5' ? 5 : 10
      const a = rng.int(0, hi)
      const b = i === 1 ? a : rng.int(0, hi)
      items.push({ l: String(a), r: String(b) })
    } else if (!exprMode && ['cmp100', 'num100', 'table100'].includes(kind)) {
      const a = rng.int(11, 98)
      const b = i === 1 ? a : rng.int(11, 98)
      items.push({ l: String(a), r: String(b) })
    } else {
      const e = genOp(rng, kind)
      const e2 = genOp(rng, kind)
      const roll = i % 3
      const r = roll === 0 ? String(e2.r) : roll === 1 ? String(e.r) : `${e2.a} ${e2.op} ${e2.b}`
      items.push({ l: `${e.a} ${e.op} ${e.b}`, r })
    }
  }
  return compare('Điền dấu >, <, = thích hợp vào ô tròn:', items)
}

function makeBalanceBlock(rng, kind, unit = '') {
  const items = []
  for (let i = 0; i < 3; i++) {
    if (kind === 'cmp10' || kind === 'moreless10') {
      const a = rng.int(2, 9)
      const b = rng.int(2, 9)
      items.push({ left: String(a), right: String(b), unit })
    } else if (kind === 'cmp100') {
      const n = rng.int(21, 89)
      const ch = Math.floor(n / 10) * 10
      const dv = n % 10
      const other = i === 1 ? n : rng.int(15, 95)
      items.push({ left: `${ch} + ${dv}`, right: String(other), unit })
    } else {
      const e1 = genOp(rng, kind)
      const e2 = genOp(rng, kind)
      const rhs = i === 0 ? String(Math.max(1, e1.r + rng.pick([-1, 1]))) : i === 1 ? String(e1.r) : `${e2.a} ${e2.op} ${e2.b}`
      items.push({ left: `${e1.a} ${e1.op} ${e1.b}`, right: rhs, unit })
    }
  }
  return balanceCompareBlock({
    prompt: unit
      ? `So sánh độ dài rồi điền dấu >, <, = vào hình tròn ở trụ cân (${unit}):`
      : 'So sánh phép tính với số (hoặc hai phép tính) rồi điền dấu >, <, = vào trụ cân:',
    items,
  })
}

function matchBlock(rng, kind, pairExpressions = false) {
  const pairs = rng.shuffle(PAIRS)
  const used = new Set()
  const es = []
  let guard = 0
  while (es.length < 3 && guard++ < 200) {
    const e = genOp(rng, kind)
    if (!used.has(e.r)) { used.add(e.r); es.push(e) }
  }
  const makeTwin = (target) => {
    const isPv100 = ['add100_21', 'add100_22', 'sub100_21', 'sub100_22', 'addsub100'].includes(kind)
    if (isPv100) {
      const tens = Math.floor(target / 10) * 10
      const ones = target % 10
      if (ones > 0 && tens >= 10) return `${tens} + ${ones}`
      if (target >= 20) return `${target - 10} + 10`
      return String(target)
    }
    for (let a = 1; a < target; a++) {
      const b = target - a
      if (a <= 9 && b <= 9) return `${a} + ${b}`
    }
    return String(target)
  }
  const order = rng.shuffle([0, 1, 2])
  const left = es.map((e, i) => ({ icon: pairs[i][0], label: `${e.a} ${e.op} ${e.b}` }))
  const right = order.map((i) => ({
    icon: pairs[i][1],
    label: pairExpressions ? makeTwin(es[i].r) : String(es[i].r),
  }))
  const map = left.map((_, i) => order.indexOf(i))
  return match(
    pairExpressions ? 'Nối hai phép tính có cùng kết quả:' : 'Nối phép tính với kết quả đúng:',
    left,
    right,
    map,
  )
}

function tfBlock(rng, kind, n = 3) {
  const items = Array.from({ length: n }, (_, idx) => {
    const e = genOp(rng, kind)
    const wrong = idx === 1
    const delta = rng.pick([-2, -1, 1, 2].filter((d) => e.r + d >= 0 && e.r + d <= (e.r > 10 ? 99 : 10)))
    const shown = wrong ? e.r + delta : e.r
    return { text: `${e.a} ${e.op} ${e.b} = ${shown}`, v: !wrong }
  })
  return truefalse('Nhận diện nhanh – Đúng ghi Đ, sai ghi S:', items)
}

function genNoCarryChain(rng, kind) {
  const isPv100 = ['add100_21', 'add100_22', 'sub100_21', 'sub100_22', 'addsub100', 'table100'].includes(kind)
  const style = rng.pick(['train', 'caterpillar', 'lotus', 'sprout'])
  if (isPv100) {
    for (let tries = 0; tries < 250; tries++) {
      const start = rng.int(22, 65)
      const ops = []
      let cur = start
      let ok = true
      const wantAddFirst = ['add100_21', 'add100_22'].includes(kind)
      const wantSubFirst = ['sub100_21', 'sub100_22'].includes(kind)
      const stepCount = 3
      for (let s = 0; s < stepCount; s++) {
        const useAdd = s === 0 ? (wantAddFirst ? true : wantSubFirst ? false : rng.next() > 0.5)
          : (cur < 35 ? true : cur > 75 ? false : rng.next() > 0.5)
        const isOneDigit = (kind === 'add100_21' || kind === 'sub100_21') && s === 0
        if (useAdd) {
          const d = isOneDigit ? rng.int(1, 9 - (cur % 10)) : rng.int(10, 35)
          if (d <= 0 || cur + d > 99 || hasCarryAdd(cur, d)) { ok = false; break }
          cur += d
          ops.push({ op: `+ ${d}` })
        } else {
          const maxD = isOneDigit ? Math.min(9, cur % 10) : Math.min(35, cur - 10)
          if (maxD < 1) { ok = false; break }
          const d = isOneDigit ? rng.int(1, maxD) : rng.int(10, maxD)
          if (d <= 0 || cur - d < 0 || hasBorrow(cur, d)) { ok = false; break }
          cur -= d
          ops.push({ op: `− ${d}` })
        }
      }
      if (ok && ops.length === stepCount) {
        return chainBlock(style, String(start), ops, 'Tính giá trị chuỗi phép tính (không nhớ) rồi điền số vào dấu ?:')
      }
    }
    return chainBlock(style, '34', [{ op: '+ 12' }, { op: '− 23' }, { op: '+ 15' }], 'Tính giá trị chuỗi phép tính (không nhớ) rồi điền số vào dấu ?:')
  }

  // Phạm vi 10 (chuỗi 2–3 bước)
  for (let tries = 0; tries < 200; tries++) {
    const start = kind === 'sub10' ? rng.int(7, 10) : rng.int(2, 5)
    const ops = []
    let cur = start
    let ok = true
    for (let s = 0; s < 3; s++) {
      const useAdd = kind === 'add10' ? true : kind === 'sub10' ? false : (cur <= 3 ? true : cur >= 8 ? false : rng.next() > 0.5)
      if (useAdd) {
        if (10 - cur < 1) { ok = false; break }
        const d = rng.int(1, Math.min(4, 10 - cur))
        cur += d
        ops.push({ op: `+ ${d}` })
      } else {
        if (cur < 1) { ok = false; break }
        const d = rng.int(1, Math.min(4, cur))
        cur -= d
        ops.push({ op: `− ${d}` })
      }
    }
    if (ok && ops.length === 3) {
      return chainBlock(style, String(start), ops, 'Tính liên tiếp theo mũi tên rồi điền số vào dấu ?:')
    }
  }
  return chainBlock(style, '3', [{ op: '+ 4' }, { op: '− 2' }, { op: '+ 3' }], 'Tính liên tiếp theo mũi tên rồi điền số vào dấu ?:')
}

function genNoCarryPyramid(rng, isPv100 = false) {
  const makeOne = (hide) => {
    if (isPv100) {
      for (let t = 0; t < 300; t++) {
        const b0 = rng.int(10, 24)
        const b1 = rng.int(10, 23)
        const b2 = rng.int(10, 24)
        if (hasCarryAdd(b0, b1) || hasCarryAdd(b1, b2)) continue
        const m0 = b0 + b1
        const m1 = b1 + b2
        if (m0 + m1 > 99 || hasCarryAdd(m0, m1)) continue
        return { base: [b0, b1, b2], hide }
      }
      return { base: [12, 21, 13], hide }
    }
    for (let t = 0; t < 200; t++) {
      const b0 = rng.int(1, 3)
      const b1 = rng.int(1, 3)
      const b2 = rng.int(1, 3)
      if (b0 + 2 * b1 + b2 <= 10) return { base: [b0, b1, b2], hide }
    }
    return { base: [2, 2, 3], hide }
  }
  return addPyramidBlock({
    prompt: 'Tháp cộng số (tư duy ngược): Điền số thích hợp vào ô trống (ô trên bằng tổng 2 ô ngay bên dưới):',
    pyramids: [makeOne([3, 4, 5]), makeOne([1, 4, 5])],
  })
}

function genMathFlowerG1(rng, kind) {
  if (kind === 'sub10') {
    const sub = rng.int(1, 3)
    const petals = rng.shuffle([4, 5, 6, 7, 8, 9, 10]).slice(0, 6).map(String)
    return mathFlowerBlock({
      prompt: `Bông hoa phép trừ: Tính nhẩm lấy số ở cánh hoa trừ đi ${sub}:`,
      coreOp: `− ${sub}`,
      petals,
    })
  }
  const add = rng.int(1, 3)
  const maxPetal = 10 - add
  const pool = Array.from({ length: maxPetal }, (_, i) => i + 1)
  const petals = rng.shuffle(pool).slice(0, Math.min(6, pool.length)).map(String)
  return mathFlowerBlock({
    prompt: `Bông hoa phép cộng: Tính nhẩm lấy số ở cánh hoa cộng thêm ${add}:`,
    coreOp: `+ ${add}`,
    petals,
  })
}

function genSpotFixNoCarry(rng, kind) {
  const eOk = genOp(rng, kind)
  const eWrong = genOp(rng, kind)
  const wrongAns = Math.max(0, Math.min(99, eWrong.r + (eWrong.r % 10 < 8 ? 2 : -2)))
  const misKind = kind.includes('sub') ? 'sub100_21' : 'add100_21'
  const eMis = genOp(rng, misKind)
  const misShown = eMis.op === '+'
    ? Math.min(99, eMis.a + eMis.b * 10)
    : Math.max(0, eMis.a - eMis.b * 10)
  return spotFixBlock({
    prompt: 'Nhận diện phép đặt tính đúng / sai: Ghi Đ hoặc S rồi đặt tính lại cho đúng:',
    items: [
      { a: String(eOk.a), b: String(eOk.b), op: eOk.op, shown: String(eOk.r), misaligned: false },
      { a: String(eMis.a), b: String(eMis.b), op: eMis.op, shown: String(misShown), misaligned: true },
      { a: String(eWrong.a), b: String(eWrong.b), op: eWrong.op, shown: String(wrongAns), misaligned: false },
    ],
  })
}

function genMathHouseG1(rng, lo = 6, hi = 10) {
  const totals = uniqueInts(rng, 2, lo, hi)
  const houses = totals.map((tot) => {
    const parts = uniqueInts(rng, 3, 1, tot - 1)
    return {
      total: tot,
      rows: [
        { left: String(parts[0]), right: '', blank: 'right' },
        { left: '', right: String(parts[1]), blank: 'left' },
        { left: String(parts[2]), right: '', blank: 'right' },
      ],
    }
  })
  return mathHouseBlock({
    prompt: 'Điền số thích hợp vào các ô cửa sổ của Ngôi nhà tách – gộp:',
    houses,
  })
}

function genNumberSeqMaze(rng, start, step, title, bounds = {}) {
  const seq = [0, 1, 2, 3, 4].map((i) => start + i * step)
  const path = [0, 3, 4, 7, 8]
  // 4 ô nhiễu ở vị trí [1, 2, 5, 6]: đảm bảo không tạo đường đi thay thế hợp lệ và nằm gọn trong [minVal, maxVal]
  const minVal = bounds.minVal ?? Math.max(0, start - step)
  const maxVal = bounds.maxVal ?? (seq[4] + step * 2)
  const pickDecoy = (forbidden) => {
    const cands = []
    for (let v = minVal; v <= maxVal; v += step) {
      if (!forbidden.includes(v)) cands.push(v)
    }
    return cands.length ? rng.pick(cands) : minVal
  }
  const decoyMap = {
    1: pickDecoy([seq[1]]),       // kề ô 0 (seq[0]) -> không được bằng seq[1]
    2: pickDecoy([seq[2], seq[3]]),
    5: pickDecoy([seq[3], seq[4]]), // kề ô 4 (seq[2]) và ô 8 (seq[4]) -> không được bằng seq[3]
    6: pickDecoy([seq[2], seq[3]]), // kề ô 3 (seq[1]) -> không được bằng seq[2]
  }
  const cells = Array(9).fill('')
  path.forEach((p, idx) => { cells[p] = String(seq[idx]) })
  Object.entries(decoyMap).forEach(([idx, val]) => { cells[Number(idx)] = String(val) })
  return mazeBlock({
    prompt: title || `Góc Thử thách – Mê cung: Tô màu đường đi theo thứ tự từ ${seq[0]} đến ${seq[4]}:`,
    mazeTheme: rng.pick(['bee', 'rabbit', 'mouse']),
    size: 3,
    cells,
    path,
  })
}

function genThresholdMaze(rng, threshold, lo, hi) {
  const path = [0, 1, 4, 7, 8]
  const good = uniqueInts(rng, 5, threshold + 1, hi)
  const bad = uniqueInts(rng, 4, lo, threshold - 1)
  const cells = Array(9).fill('')
  path.forEach((p, idx) => { cells[p] = String(good[idx]) })
  let bi = 0
  for (let i = 0; i < 9; i++) {
    if (!cells[i]) cells[i] = String(bad[bi++])
  }
  return mazeBlock({
    prompt: `Góc Thử thách – Mê cung: Tô màu đường đi qua các ô có số LỚN HƠN ${threshold}:`,
    mazeTheme: rng.pick(['bee', 'rabbit', 'mouse']),
    size: 3,
    cells,
    path,
  })
}

/* ==================== BỘ SINH ĐỀ ĐỘNG PHÂN HÓA 3 MỤC TIÊU (KHÁM PHÁ · HOẠT ĐỘNG · LUYỆN TẬP) ==================== */
export function generateBlocks(kind, goal, seed, lessonNo = 1) {
  const rng = makeRng(seed)

  // ---------- CHỦ ĐỀ 1A: TIẾT HỌC ĐẦU TIÊN & CÁC SỐ 0–5, 6–10 (Bài 0, 1, 2) ----------
  if (kind === 'intro' || kind === 'num0_5' || kind === 'num6_10') {
    const isLow = kind !== 'num6_10'
    const chars = isLow ? ['0', '1', '2', '3', '4', '5'] : ['6', '7', '8', '9', '10']
    const lo = isLow ? 1 : 6
    const hi = isLow ? 5 : 10
    const seqStart = isLow ? 0 : 5

    if (goal === 'kp') {
      const [sampleN, checkN] = uniqueInts(rng, 2, lo, hi)
      const nextBase = rng.int(lo, hi - 1)
      return [
        g1ExploreModelBlock({
          modelType: 'count',
          sampleNum: sampleN,
          caption: isLow ? 'Đếm số chấm tròn để lập các số từ 0 đến 5:' : 'Đếm số chấm tròn để lập các số từ 6 đến 10:',
          miniCheck: { label: `Theo mẫu, số "${readViNumber(checkN)}" được viết là:`, ans: String(checkN) },
        }),
        g1TraceNumBlock({ prompt: `Tập viết các số ${chars.join(', ')} theo nét đứt:`, chars: chars.slice(0, 4), repeat: 6 }),
        g1NumberTrainBlock({
          prompt: 'Hoàn thành dãy số trên các toa tàu:',
          nums: [seqStart, seqStart + 1, seqStart + 2, seqStart + 3, seqStart + 4, seqStart + 5],
          blanks: [1, 3, 5],
        }),
        truefalse('Nhận diện nhanh – Đúng ghi Đ, sai ghi S:', [
          { text: `Số đứng ngay sau số ${nextBase} là số ${nextBase + 1}.`, v: true },
          { text: `Khi đếm xuôi, số ${hi} đứng trước số ${lo}.`, v: false },
          { text: `Đọc số ${sampleN} là "${readViNumber(sampleN)}".`, v: true },
        ]),
      ]
    }
    if (goal === 'hd') {
      const [c1, c2, c3] = uniqueInts(rng, 3, lo, hi)
      const qTarget = rng.int(lo, hi - 1)
      const mcqOpts = uniqueInts(rng, 4, seqStart, hi)
      if (!mcqOpts.includes(qTarget + 1)) mcqOpts[0] = qTarget + 1
      const ansIdx = mcqOpts.indexOf(qTarget + 1)
      return [
        g1CountVisualBlock({
          prompt: 'Đếm số chấm tròn rồi viết số thích hợp vào ô trống:',
          items: [
            { mode: 'dots', count: c1, label: 'chấm tròn' },
            { mode: 'dots', count: c2, label: 'chấm tròn' },
            { mode: 'dots', count: c3, label: 'chấm tròn' },
          ],
        }),
        fill('Hoàn thành dãy số theo thứ tự và đếm số lượng đồ vật:', [
          cellsItem([seqStart, seqStart + 1, seqStart + 2, seqStart + 3, seqStart + 4, seqStart + 5], [1, 2, 4], true),
          countItem(rng.pick(['star', 'apple', 'fish', 'flower']), rng.int(lo, hi), 'hình'),
        ]),
        makeShuffledMcq(rng, {
          q: `Khi đếm từ ${seqStart} đến ${hi}, số đứng ngay sau số ${qTarget} là số nào?`,
          opts: mcqOpts.map(String),
          ans: ansIdx,
        }, 'Khoanh tròn vào chữ đặt trước câu trả lời đúng:'),
      ]
    }
    // Luyện tập
    const mNums = uniqueInts(rng, 3, lo, hi)
    const mOrder = rng.shuffle([0, 1, 2])
    const mIcons = rng.shuffle(['apple', 'star', 'flower', 'carrot'])
    const picCounts = uniqueMaxCounts(rng, 4, lo, hi)
    return [
      match(
        'Nối cách đọc số với số tương ứng:',
        mNums.map((n, i) => ({ icon: mIcons[i], label: `Số ${readViNumber(n)}` })),
        mOrder.map((idx, i) => ({ icon: mIcons[i], label: String(mNums[idx]) })),
        mNums.map((_, i) => mOrder.indexOf(i)),
      ),
      g1CircleMaxMinBlock({
        mode: rng.pick(['max', 'min']),
        shape: rng.pick(['apple', 'star', 'jar']),
        nums: uniqueInts(rng, 4, seqStart, hi),
      }),
      pictoChartBlock({
        prompt: 'Kiểm đếm số lượng mỗi loại hình trong bảng rồi điền số thích hợp:',
        cols: [
          { icon: 'apple', label: 'Táo', count: picCounts[0] },
          { icon: 'flower', label: 'Hoa', count: picCounts[1] },
          { icon: 'star', label: 'Sao', count: picCounts[2] },
          { icon: 'carrot', label: 'Cà rốt', count: picCounts[3] },
        ],
      }),
      genNumberSeqMaze(
        rng,
        lo,
        1,
        `Góc Thử thách – Mê cung: Tô màu đường đi theo dãy số tăng dần từ ${lo} đến ${lo + 4}:`,
        { minVal: isLow ? 0 : 5, maxVal: hi },
      ),
    ]
  }

  // ---------- CHỦ ĐỀ 1B: NHIỀU HƠN, ÍT HƠN, BẰNG NHAU & SO SÁNH SỐ PV 10 (Bài 3, 4) ----------
  if (kind === 'moreless10' || kind === 'cmp10') {
    const ic = rng.pick(['apple', 'flower', 'star', 'fish'])
    const ic2 = rng.pick(['bee', 'carrot', 'leaf', 'balloon'])

    if (goal === 'kp') {
      const topC = rng.int(4, 7)
      const botC = rng.int(2, topC - 1)
      return [
        g1ExploreModelBlock({
          modelType: 'pair11',
          topCount: topC,
          botCount: botC,
          iconTop: ic,
          iconBot: ic2,
          caption: 'Nối tương ứng 1–1 để nhận biết nhiều hơn, ít hơn, bằng nhau và dấu >, <, =:',
          miniCheck: { label: `Theo mẫu, điền dấu (>, <, =): ${botC} so với ${topC} là dấu`, ans: '<' },
        }),
        g1TraceNumBlock({ prompt: 'Tập viết các dấu >, <, = theo nét đứt:', chars: ['>', '<', '='], repeat: 6 }),
        g1NumberTrainBlock({
          prompt: 'Điền số vào toa tàu để nhận biết số đứng trước bé hơn, số đứng sau lớn hơn:',
          nums: [2, 3, 4, 5, 6, 7],
          blanks: [1, 3, 5],
        }),
        truefalse('Nhận diện nhanh – Đúng ghi Đ, sai ghi S:', [
          { text: `${topC} lớn hơn ${botC} nên viết ${topC} > ${botC}.`, v: true },
          { text: `${botC} nhiều hơn ${topC}.`, v: false },
          { text: 'Hai nhóm có số lượng như nhau thì điền dấu =.', v: true },
        ]),
      ]
    }
    if (goal === 'hd') {
      const arrAsc = uniqueInts(rng, 4, 1, 10)
      const arrDesc = uniqueInts(rng, 4, 0, 10)
      return [
        g1VisualCompareBlock({
          prompt: 'Đếm hình hai bên rồi điền dấu >, <, = vào ô tròn:',
          mode: 'icons',
          items: [
            { left: rng.int(2, 8), right: rng.int(2, 8), iconL: ic, iconR: ic },
            { left: rng.int(2, 9), right: rng.int(2, 9), iconL: ic2, iconR: ic2 },
          ],
        }),
        compareBlock(rng, 'cmp10', 6),
        fill('Sắp xếp các nhóm số theo thứ tự yêu cầu:', [
          eq2Item(`Từ bé đến lớn (${arrAsc.join(', ')}): `, '', [...arrAsc].sort((a, b) => a - b).join(', ')),
          eq2Item(`Từ lớn đến bé (${arrDesc.join(', ')}): `, '', [...arrDesc].sort((a, b) => b - a).join(', ')),
        ]),
      ]
    }
    // Luyện tập
    const n1 = rng.int(3, 8), n2 = rng.int(3, 9), n3 = rng.int(2, 7)
    return [
      g1CircleMaxMinBlock({
        mode: rng.pick(['max', 'min']),
        shape: rng.pick(['apple', 'star', 'jar']),
        nums: uniqueInts(rng, 4, 1, 10),
      }),
      makeBalanceBlock(rng, 'cmp10'),
      makeShuffledMcq(rng, {
        q: `Trong các số ${n1}, ${Math.min(10, n1 + 2)}, ${Math.max(0, n1 - 2)}, ${n1 + 1 <= 10 ? n1 + 1 : 0}, số nào LỚN NHẤT?`,
        opts: [String(Math.min(10, n1 + 2)), String(n1), String(Math.max(0, n1 - 2)), String(n1 + 1 <= 10 ? n1 + 1 : 0)],
        ans: 0,
      }, 'Suy luận nhanh – Khoanh vào đáp án đúng:'),
      g1BoardGameBlock({
        prompt: 'Góc Thử thách – Bàn cờ So sánh số trong phạm vi 10:',
        cells: [
          { no: 1, label: 'XUẤT PHÁT', ans: '' },
          { no: 2, label: `${n1} ? ${n2}`, ans: n1 > n2 ? '>' : n1 < n2 ? '<' : '=' },
          { no: 3, label: `Bé nhất: 4, 2, 7`, ans: '2' },
          { no: 4, label: 'Leo thang ↑8', ans: '' },
          { no: 5, label: `${n3} ? ${n3}`, ans: '=' },
          { no: 6, label: 'Trượt ↓2', ans: '' },
          { no: 7, label: `Lớn nhất: 5, 9, 6`, ans: '9' },
          { no: 8, label: `10 ? ${n1}`, ans: 10 > n1 ? '>' : '=' },
          { no: 9, label: 'ĐÍCH', ans: '' },
        ],
      }),
    ]
  }

  // ---------- CHỦ ĐỀ 1C: MẤY VÀ MẤY & ÔN TẬP SỐ PV 10 (Bài 5, 6, 17) ----------
  if (kind === 'split10' || kind === 'num0_10_mix') {
    if (goal === 'kp') {
      const tot = rng.int(6, 9)
      const pa = rng.int(2, tot - 2)
      const mkSplit = (hide) => {
        const t = rng.int(5, 10)
        const a = rng.int(1, t - 1)
        return { total: t, a, b: t - a, hide }
      }
      return [
        g1ExploreModelBlock({
          modelType: 'split',
          total: tot,
          partA: pa,
          caption: 'Quan sát cách tách một số thành hai phần và gộp hai phần thành một số:',
          miniCheck: { label: `Theo mẫu: ${tot} gồm ${pa} và`, ans: String(tot - pa) },
        }),
        g1SplitMergeBlock({
          prompt: 'Điền số thích hợp vào sơ đồ tách – gộp (Mấy và mấy):',
          items: [mkSplit('total'), mkSplit('b'), mkSplit('a')],
        }),
        truefalse('Nhận diện nhanh – Đúng ghi Đ, sai ghi S:', [
          { text: `Gộp ${pa} và ${tot - pa} được ${tot}.`, v: true },
          { text: `Số 9 gồm 5 và 3.`, v: false },
          { text: `Số 10 gồm 6 và 4.`, v: true },
        ]),
      ]
    }
    if (goal === 'hd') {
      const [dc1, dc2] = uniqueInts(rng, 2, 4, 10)
      return [
        genMathHouseG1(rng, 6, 10),
        g1CountVisualBlock({
          prompt: 'Đếm số chấm tròn rồi điền số thích hợp vào ô trống:',
          items: [
            { mode: 'dots', count: dc1, label: 'chấm tròn' },
            { mode: 'dots', count: dc2, label: 'chấm tròn' },
          ],
        }),
        compareBlock(rng, 'cmp10', 6),
      ]
    }
    // Luyện tập
    const mTots = uniqueInts(rng, 3, 6, 10)
    const mParts = mTots.map((t) => { const a = rng.int(1, t - 1); return { t, a, b: t - a } })
    const mOrder = rng.shuffle([0, 1, 2])
    const pairs = rng.shuffle(PAIRS)
    return [
      genNoCarryPyramid(rng, false),
      match(
        'Nối hai phần gộp lại với tổng thích hợp:',
        mParts.map((p, i) => ({ icon: pairs[i][0], label: `${p.a} + ${p.b}` })),
        mOrder.map((idx, i) => ({ icon: pairs[i][1], label: String(mParts[idx].t) })),
        mParts.map((_, i) => mOrder.indexOf(i)),
      ),
      g1CircleMaxMinBlock({
        mode: rng.pick(['max', 'min']),
        shape: rng.pick(['apple', 'star', 'jar']),
        nums: uniqueInts(rng, 4, 2, 10),
      }),
      genNumberSeqMaze(rng, rng.int(3, 6), 1, 'Góc Thử thách – Mê cung số: Tô màu đường đi theo thứ tự tăng dần:', { minVal: 0, maxVal: 10 }),
    ]
  }

  // ---------- CHỦ ĐỀ 2: HÌNH PHẲNG (Bài 7, 8, 9, 19) ----------
  if (kind === 'flatshape') {
    if (goal === 'kp') {
      return [
        g1ExploreModelBlock({
          modelType: 'flatshape',
          caption: 'Quan sát 4 hình phẳng quen thuộc và ví dụ đồ vật xung quanh em:',
          miniCheck: { label: 'Theo mẫu, hình tam giác có số cạnh là:', ans: '3', tail: 'cạnh.' },
        }),
        truefalse('Nhận diện nhanh – Đúng ghi Đ, sai ghi S:', [
          { text: 'Mặt đồng hồ tròn có dạng hình tròn.', v: true },
          { text: 'Quyển vở học sinh có dạng hình tam giác.', v: false },
          { text: 'Chiếc khăn tay vuông có dạng hình vuông.', v: true },
        ]),
        makeShuffledMcq(rng, rng.pick(FLATSHAPE_MCQS)),
      ]
    }
    if (goal === 'hd') {
      const sq = rng.int(2, 4), ci = rng.int(2, 4), tr = rng.int(2, 4), re = rng.int(2, 4)
      const order = rng.shuffle([0, 1, 2])
      const objItems = [
        { icon: 'clock', label: 'Mặt đồng hồ' },
        { icon: 'book', label: 'Trang vở' },
        { icon: 'leaf', label: 'Biển báo 3 cạnh' },
      ]
      const shapeLabels = [
        { icon: 'star', label: 'Hình tròn' },
        { icon: 'star', label: 'Hình chữ nhật' },
        { icon: 'star', label: 'Hình tam giác' },
      ]
      return [
        g1ShapesBlock({
          prompt: 'Quan sát các hình phẳng dưới đây rồi đếm số lượng từng loại:',
          mode: 'flat',
          flatCounts: { square: sq, circle: ci, triangle: tr, rect: re },
        }),
        match(
          'Nối đồ vật quen thuộc với dạng hình phẳng tương ứng:',
          objItems,
          order.map((idx) => shapeLabels[idx]),
          [0, 1, 2].map((i) => order.indexOf(i)),
        ),
        fill('Điền số thích hợp vào chỗ trống:', [
          eq2Item('Hình vuông có ', ' cạnh bằng nhau.', '4'),
          eq2Item('Hình tam giác có ', ' cạnh.', '3'),
          eq2Item(`Tổng số hình vuông và hình tròn ở bài trên là ${sq} + ${ci} = `, '', String(sq + ci)),
        ]),
      ]
    }
    // Luyện tập
    const model = lessonNo === 8 ? 'train' : lessonNo === 9 ? 'robot' : rng.pick(['house', 'train', 'robot'])
    return [
      g1CompositeShapesBlock({
        prompt: 'Vận dụng xếp hình – Quan sát hình ghép rồi đếm số lượng từng hình phẳng:',
        model,
      }),
      pictoChartBlock({
        prompt: 'Kiểm đếm số đồ vật trong bảng rồi trả lời loại nào nhiều nhất / ít nhất:',
        cols: (() => {
          const cs = uniqueMaxCounts(rng, 4, 2, 7)
          return [
            { icon: 'clock', label: 'Đồng hồ tròn', count: cs[0] },
            { icon: 'book', label: 'Vở HCN', count: cs[1] },
            { icon: 'star', label: 'Khăn vuông', count: cs[2] },
            { icon: 'leaf', label: 'Cờ tam giác', count: cs[3] },
          ]
        })(),
      }),
      g1BoardGameBlock({
        prompt: 'Góc Thử thách – Quy luật dãy hình & Trò chơi Hình học mini:',
        cells: [
          { no: 1, label: 'XUẤT PHÁT', ans: '' },
          { no: 2, label: '○ △ ○ △ ○ ?', ans: '△' },
          { no: 3, label: '□ có mấy cạnh?', ans: '4' },
          { no: 4, label: 'Leo thang ↑8', ans: '' },
          { no: 5, label: 'Đĩa tròn là hình?', ans: 'Hình tròn' },
          { no: 6, label: 'Trượt ↓2', ans: '' },
          { no: 7, label: '2 tam giác ghép thành?', ans: 'Hình vuông / HCN' },
          { no: 8, label: '□ ○ □ ○ ?', ans: '□' },
          { no: 9, label: 'ĐÍCH', ans: '' },
        ],
      }),
    ]
  }

  // ---------- CHỦ ĐỀ 4A: HÌNH KHỐI (Bài 14, 16) ----------
  if (kind === 'solid1') {
    if (goal === 'kp') {
      return [
        g1ExploreModelBlock({
          modelType: 'solid1',
          caption: 'Làm quen với Khối lập phương và Khối hộp chữ nhật qua đồ vật quen thuộc:',
          miniCheck: { label: 'Theo mẫu, viên xúc xắc có dạng:', ans: 'Khối lập phương' },
        }),
        truefalse('Nhận diện nhanh – Đúng ghi Đ, sai ghi S:', [
          { text: 'Viên xúc xắc có dạng khối lập phương.', v: true },
          { text: 'Hộp sữa tươi có dạng hình tròn.', v: false },
          { text: 'Hộp phấn hoặc viên gạch có dạng khối hộp chữ nhật.', v: true },
        ]),
        makeShuffledMcq(rng, rng.pick(SOLID1_MCQS)),
      ]
    }
    if (goal === 'hd') {
      const cu = rng.int(2, 5), bx = rng.int(2, 5)
      const order = rng.shuffle([0, 1, 2])
      const objs = [
        { icon: 'cube', label: 'Viên xúc xắc' },
        { icon: 'box', label: 'Hộp sữa tươi' },
        { icon: 'book', label: 'Viên gạch' },
      ]
      const kinds = [
        { icon: 'cube', label: 'Khối lập phương' },
        { icon: 'box', label: 'Khối hộp chữ nhật' },
        { icon: 'box', label: 'Khối hộp chữ nhật' },
      ]
      return [
        g1ShapesBlock({
          prompt: 'Đếm số khối lập phương và khối hộp chữ nhật trong hình:',
          mode: 'solid',
          solidCounts: { cube: cu, box: bx },
        }),
        match(
          'Nối đồ vật thực tế với tên hình khối tương ứng:',
          objs,
          order.map((idx) => kinds[idx]),
          [0, 1, 2].map((i) => order.indexOf(i)),
        ),
        fill('Tính tổng số hình khối:', [
          eqItem({ a: cu, b: bx, op: '+', r: cu + bx }),
          eqItem({ a: Math.max(cu, bx) + 2, b: Math.min(cu, bx), op: '−', r: Math.max(cu, bx) + 2 - Math.min(cu, bx) }),
        ]),
      ]
    }
    // Luyện tập
    return [
      g1CompositeShapesBlock({
        prompt: 'Đếm số hình phẳng trên các mặt của mô hình ghép:',
        model: rng.pick(['robot', 'house', 'train']),
      }),
      pictoChartBlock({
        prompt: 'Bảng kiểm đếm các khối đồ chơi trong lớp học:',
        cols: (() => {
          const cs = uniqueMaxCounts(rng, 3, 2, 7)
          return [
            { icon: 'cube', label: 'Lập phương', count: cs[0] },
            { icon: 'box', label: 'Hộp CN', count: cs[1] },
            { icon: 'star', label: 'Ngôi sao', count: cs[2] },
          ]
        })(),
      }),
      g1BoardGameBlock({
        prompt: 'Góc Thử thách – Trò chơi Hình khối & Xếp khối lập phương:',
        cells: [
          { no: 1, label: 'XUẤT PHÁT', ans: '' },
          { no: 2, label: 'Ru-bích là khối gì?', ans: 'Lập phương' },
          { no: 3, label: '3 khối + 4 khối = ?', ans: '7' },
          { no: 4, label: 'Leo thang ↑8', ans: '' },
          { no: 5, label: 'Hộp bút là khối gì?', ans: 'Hộp chữ nhật' },
          { no: 6, label: 'Trượt ↓2', ans: '' },
          { no: 7, label: '9 khối − 4 khối = ?', ans: '5' },
          { no: 8, label: '2 tầng, mỗi tầng 3 khối = ?', ans: '6' },
          { no: 9, label: 'ĐÍCH', ans: '' },
        ],
      }),
    ]
  }

  // ---------- CHỦ ĐỀ 4B: VỊ TRÍ, ĐỊNH HƯỚNG KHÔNG GIAN (Bài 15) ----------
  if (kind === 'position') {
    if (goal === 'kp') {
      return [
        g1ExploreModelBlock({
          modelType: 'position',
          caption: 'Quan sát mẫu để nhận biết: Trên – Dưới, Trước – Ở giữa – Sau, Trái – Phải:',
          miniCheck: { label: 'Trong hàng An → Bình → Chi, bạn đứng ở giữa là:', ans: 'Bình' },
        }),
        truefalse('Nhận diện nhanh – Đúng ghi Đ, sai ghi S:', [
          { text: 'Mặt bảng ở phía trước chỗ ngồi của em.', v: true },
          { text: 'Bầu trời ở phía dưới mặt đất.', v: false },
          { text: 'Em cầm bút viết bằng tay phải.', v: true },
        ]),
        makeShuffledMcq(rng, POSITION_MCQS[rng.int(0, 1)]),
      ]
    }
    if (goal === 'hd') {
      const order = rng.shuffle([0, 1, 2])
      return [
        fill('Điền từ thích hợp (trên, dưới, ở giữa, phải) vào ô trống:', [
          eq2Item('Quyển vở đặt ở ', ' mặt bàn.', 'trên'),
          eq2Item('Cái cặp sách để ở ', ' gầm bàn.', 'dưới'),
          eq2Item('Xếp hàng: Mai – Nam – Hà. Bạn Nam đứng ', '.', 'ở giữa'),
          eq2Item('Em cầm bút bằng tay ', '.', 'phải'),
        ]),
        match(
          'Nối con vật / đồ vật với vị trí thích hợp:',
          [{ icon: 'bee', label: 'Chú ong bay' }, { icon: 'cat', label: 'Chú mèo nằm' }, { icon: 'book', label: 'Quyển sách' }],
          order.map((idx) => [{ icon: 'leaf', label: 'Ở trên bông hoa' }, { icon: 'carrot', label: 'Ở dưới gốc cây' }, { icon: 'star', label: 'Ở trên mặt bàn' }][idx]),
          [0, 1, 2].map((i) => order.indexOf(i)),
        ),
        g1NumberTrainBlock({
          prompt: 'Quan sát đoàn tàu (từ trái sang phải) rồi điền số toa còn thiếu:',
          nums: [1, 2, 3, 4, 5, 6],
          blanks: [1, 3, 4],
        }),
      ]
    }
    // Luyện tập
    return [
      genNumberSeqMaze(rng, 1, 1, 'Góc Thử thách – Mê cung định hướng: Đi sang phải hoặc xuống dưới theo thứ tự 1 → 5:', { minVal: 0, maxVal: 5 }),
      g1CompositeShapesBlock({
        prompt: 'Quan sát vị trí các bộ phận trên hình ghép rồi đếm số hình:',
        model: rng.pick(['house', 'robot', 'train']),
      }),
      g1BoardGameBlock({
        prompt: 'Trò chơi định hướng không gian & suy luận thứ tự:',
        cells: [
          { no: 1, label: 'XUẤT PHÁT', ans: '' },
          { no: 2, label: 'Số ở giữa 4 và 6?', ans: '5' },
          { no: 3, label: 'Mây ở đâu so với nhà?', ans: 'Ở trên' },
          { no: 4, label: 'Leo thang ↑8', ans: '' },
          { no: 5, label: 'An trước Bình: ai sau?', ans: 'Bình' },
          { no: 6, label: 'Trượt ↓2', ans: '' },
          { no: 7, label: 'Đứng trước số 8 là?', ans: '7' },
          { no: 8, label: 'Tay viết bài là tay?', ans: 'Tay phải' },
          { no: 9, label: 'ĐÍCH', ans: '' },
        ],
      }),
    ]
  }

  // ---------- CHỦ ĐỀ 3 & 5 & 10A: PHÉP CỘNG, PHÉP TRỪ TRONG PHẠM VI 10 (Bài 10–13, 18, 20, 38) ----------
  if (kind === 'add10' || kind === 'sub10' || kind === 'addsub10') {
    if (goal === 'kp') {
      const sample = genOp(rng, kind)
      const mkSplit = (hide) => {
        const t = rng.int(5, 10)
        const a = rng.int(1, t - 1)
        return { total: t, a, b: t - a, hide }
      }
      return [
        g1ExploreModelBlock({
          modelType: 'addsub10',
          a: sample.a,
          b: sample.b,
          op: sample.op,
          caption: kind === 'sub10'
            ? 'Quan sát mô hình bớt / tách và chú ý phép trừ với số 0:'
            : 'Quan sát mô hình gộp / thêm và chú ý phép cộng với số 0:',
          miniCheck: {
            label: `Theo mẫu, em tính nhanh: ${sample.a} ${sample.op} 0 =`,
            ans: String(sample.a),
          },
        }),
        g1SplitMergeBlock({
          prompt: 'Từ sơ đồ tách – gộp, em điền số còn thiếu:',
          items: [mkSplit(kind === 'sub10' ? 'b' : 'total'), mkSplit('a'), mkSplit('b')],
        }),
        genMathHouseG1(rng, 7, 10),
        tfBlock(rng, kind, 3),
      ]
    }
    if (goal === 'hd') {
      return [
        fill('Tính nhẩm (Số ?):', nOf(rng, kind, 6).map((e) => eqItem(e))),
        genMathFlowerG1(rng, kind),
        autoWord(rng, kind, { withOpSign: true }),
      ]
    }
    // Luyện tập
    const isMix = kind === 'addsub10'
    return [
      makeBalanceBlock(rng, kind),
      genNoCarryChain(rng, kind),
      matchBlock(rng, kind, true),
      isMix ? genNoCarryPyramid(rng, false) : autoWord(rng, kind, { withOpSign: false }),
    ]
  }

  // ---------- CHỦ ĐỀ 6A: SỐ CÓ HAI CHỮ SỐ (Bài 21, 24) ----------
  if (kind === 'num100') {
    if (goal === 'kp') {
      const sampleN = rng.int(23, 68)
      return [
        g1ExploreModelBlock({
          modelType: 'place100',
          sampleNum: sampleN,
          caption: 'Quan sát bó chục que tính và que lẻ để lập, viết và đọc số có hai chữ số:',
          miniCheck: { label: `Theo mẫu, số gồm ${Math.floor(sampleN / 10)} chục và ${sampleN % 10} đơn vị viết là:`, ans: String(sampleN) },
        }),
        g1PlaceValueBlock({
          prompt: 'Hoàn thành bảng Chục – Đơn vị – Viết số – Đọc số:',
          rows: [
            { num: rng.int(12, 39), hide: ['write', 'read'] },
            { num: rng.int(41, 69), hide: ['tens', 'ones', 'read'] },
            { num: rng.int(71, 98), hide: ['tens', 'ones', 'write'] },
          ],
        }),
        truefalse('Nhận diện nhanh – Đúng ghi Đ, sai ghi S:', [
          { text: `Số ${sampleN} gồm ${Math.floor(sampleN / 10)} chục và ${sampleN % 10} đơn vị.`, v: true },
          { text: 'Số 45 đọc là "bốn mươi năm".', v: false },
          { text: 'Số 60 là số tròn chục gồm 6 chục và 0 đơn vị.', v: true },
        ]),
      ]
    }
    if (goal === 'hd') {
      const [n1, n2] = uniqueInts(rng, 2, 22, 79)
      const [cntSticks, cntCubes] = uniqueInts(rng, 2, 21, 65)
      const roundStart = rng.int(1, 4) * 10
      return [
        g1CountVisualBlock({
          prompt: 'Đếm số bó chục que tính và khối lập phương rồi viết số:',
          items: [
            { mode: 'sticks', count: cntSticks, label: 'que tính' },
            { mode: 'cubes', count: cntCubes, label: 'khối lập phương' },
          ],
        }),
        fill('Phân tích cấu tạo số và tính nhẩm số tròn chục:', [
          eq2Item(`${n1} = ${Math.floor(n1 / 10) * 10} + `, '', String(n1 % 10)),
          eq2Item(`${n2} gồm `, ` chục và ${n2 % 10} đơn vị.`, String(Math.floor(n2 / 10))),
          eqItem({ a: 30, b: 20, op: '+', r: 50 }),
          eqItem({ a: 70, b: 30, op: '−', r: 40 }),
        ]),
        g1NumberTrainBlock({
          prompt: 'Điền các số tròn chục còn thiếu lên toa tàu:',
          nums: [roundStart, roundStart + 10, roundStart + 20, roundStart + 30, roundStart + 40, roundStart + 50],
          blanks: [1, 3, 5],
        }),
      ]
    }
    // Luyện tập
    const range = rng.pick(['21-40', '41-60', '61-80'])
    const start = Number(range.split('-')[0])
    const mNums = uniqueInts(rng, 3, 21, 95)
    const mOrder = rng.shuffle([0, 1, 2])
    const pairs = rng.shuffle(PAIRS)
    const d1 = rng.int(2, 5), d2 = rng.int(6, 9)
    return [
      g1Table100Block({
        prompt: `Hoàn thành đoạn bảng các số từ ${range}:`,
        range,
        blanks: [start + 2, start + 6, start + 10, start + 14, start + 18],
      }),
      match(
        'Nối cách đọc số với số có hai chữ số tương ứng:',
        mNums.map((n, i) => ({ icon: pairs[i][0], label: readViNumber(n) })),
        mOrder.map((idx, i) => ({ icon: pairs[i][1], label: String(mNums[idx]) })),
        mNums.map((_, i) => mOrder.indexOf(i)),
      ),
      g1CircleMaxMinBlock({
        mode: rng.pick(['max', 'min']),
        shape: rng.pick(['apple', 'star', 'jar']),
        nums: uniqueInts(rng, 4, 15, 98),
      }),
      makeShuffledMcq(rng, {
        q: `Từ hai thẻ số [${d1}] và [${d2}], em ghép được số lớn nhất có hai chữ số là số nào?`,
        opts: [String(d2 * 10 + d1), String(d1 * 10 + d2), String(d1 + d2), String(d2 * 10)],
        ans: 0,
      }, 'Góc Thử thách – Ghép thẻ chữ số:'),
    ]
  }

  // ---------- CHỦ ĐỀ 6B: SO SÁNH SỐ CÓ HAI CHỮ SỐ (Bài 22) ----------
  if (kind === 'cmp100') {
    if (goal === 'kp') {
      const a = rng.int(42, 68), b = rng.int(21, 39)
      return [
        g1ExploreModelBlock({
          modelType: 'cmp100',
          sampleNum: a,
          cmpSample: `${a} > ${b} (vì ${Math.floor(a / 10)} chục > ${Math.floor(b / 10)} chục)`,
          caption: 'Quan sát quy tắc so sánh hai số có hai chữ số:',
          miniCheck: { label: `Theo mẫu, điền dấu (>, <, =): ${a} và ${b} là dấu`, ans: '>' },
        }),
        g1PlaceValueBlock({
          prompt: 'Phân tích hàng chục – hàng đơn vị để so sánh các số:',
          rows: [
            { num: a, hide: ['tens', 'ones'] },
            { num: b, hide: ['tens', 'ones'] },
          ],
        }),
        truefalse('Nhận diện nhanh – Đúng ghi Đ, sai ghi S:', [
          { text: `${a} > ${b}`, v: true },
          { text: '58 > 85', v: false },
          { text: '74 < 79 (cùng 7 chục, 4 < 9)', v: true },
        ]),
      ]
    }
    if (goal === 'hd') {
      const arr1 = uniqueInts(rng, 4, 15, 95)
      const arr2 = uniqueInts(rng, 4, 18, 98)
      return [
        g1VisualCompareBlock({
          prompt: 'So sánh hai số rồi điền dấu >, <, = vào ô tròn:',
          mode: 'numbers',
          items: [
            { left: rng.int(12, 98), right: rng.int(12, 98) },
            { left: rng.int(12, 98), right: rng.int(12, 98) },
            { left: rng.int(12, 98), right: rng.int(12, 98) },
            { left: rng.int(12, 98), right: rng.int(12, 98) },
          ],
        }),
        compareBlock(rng, 'cmp100', 6),
        fill('Sắp xếp các số có hai chữ số theo thứ tự:', [
          eq2Item(`Từ bé đến lớn (${arr1.join(', ')}): `, '', [...arr1].sort((a, b) => a - b).join(', ')),
          eq2Item(`Từ lớn đến bé (${arr2.join(', ')}): `, '', [...arr2].sort((a, b) => b - a).join(', ')),
        ]),
      ]
    }
    // Luyện tập
    const d1 = rng.int(1, 4), d2 = rng.int(5, 9)
    return [
      g1CircleMaxMinBlock({
        mode: rng.pick(['max', 'min']),
        shape: rng.pick(['apple', 'star', 'jar']),
        nums: uniqueInts(rng, 4, 20, 99),
      }),
      makeBalanceBlock(rng, 'cmp100'),
      makeShuffledMcq(rng, {
        q: `Ghép hai thẻ số [${d1}] và [${d2}] thành số BÉ NHẤT có hai chữ số khác nhau:`,
        opts: [String(d1 * 10 + d2), String(d2 * 10 + d1), String(d2 * 10), String(d1 * 10)],
        ans: 0,
      }, 'Tư duy ghép số – Khoanh vào đáp án đúng:'),
      genThresholdMaze(rng, 50, 12, 96),
    ]
  }

  // ---------- CHỦ ĐỀ 6C: BẢNG CÁC SỐ TỪ 1 ĐẾN 100 (Bài 23) ----------
  if (kind === 'table100') {
    const range = rng.pick(['1-20', '21-40', '41-60', '61-80', '81-100'])
    const start = Number(range.split('-')[0])
    if (goal === 'kp') {
      const sampleN = rng.int(24, 65)
      return [
        g1ExploreModelBlock({
          modelType: 'table100',
          sampleNum: sampleN,
          caption: 'Khám phá quy luật hàng ngang (+1) và cột dọc (+10) trong Bảng các số 1–100:',
          miniCheck: { label: `Theo quy luật, số nằm ngay bên dưới số ${sampleN} là:`, ans: String(sampleN + 10) },
        }),
        g1Table100Block({
          prompt: `Điền số còn thiếu vào đoạn bảng ${range}:`,
          range,
          blanks: [start + 1, start + 4, start + 8, start + 12, start + 16, start + 19],
        }),
        truefalse('Nhận diện nhanh – Đúng ghi Đ, sai ghi S:', [
          { text: `Số liền sau của 39 là 40.`, v: true },
          { text: `Số liền trước của 50 là 51.`, v: false },
          { text: `Từ 1 đến 100 có các số tròn chục: 10, 20, ..., 90, 100.`, v: true },
        ]),
      ]
    }
    if (goal === 'hd') {
      const n1 = rng.int(25, 75), n2 = rng.int(31, 88)
      const trStart = rng.int(35, 80)
      return [
        g1NumberTrainBlock({
          prompt: 'Điền các số liên tiếp còn thiếu vào các toa tàu:',
          nums: [trStart, trStart + 1, trStart + 2, trStart + 3, trStart + 4, trStart + 5],
          blanks: [1, 3, 5],
        }),
        fill('Điền số liền trước, số liền sau và tính nhẩm tròn chục:', [
          eq2Item(`Số liền trước của ${n1} là: `, '', String(n1 - 1)),
          eq2Item(`Số liền sau của ${n2} là: `, '', String(n2 + 1)),
          eqItem({ a: 40, b: 30, op: '+', r: 70 }),
          eqItem({ a: 90, b: 40, op: '−', r: 50 }),
        ]),
        compareBlock(rng, 'table100', 4),
      ]
    }
    // Luyện tập
    const targetTen = rng.int(3, 8), targetOne = rng.int(1, 9)
    return [
      g1CircleMaxMinBlock({
        mode: rng.pick(['max', 'min']),
        shape: rng.pick(['apple', 'star', 'jar']),
        nums: uniqueInts(rng, 4, 21, 99),
      }),
      genNoCarryChain(rng, 'table100'),
      makeShuffledMcq(rng, {
        q: `Số có hai chữ số mà chữ số hàng chục là ${targetTen}, chữ số hàng đơn vị là ${targetOne} là số nào?`,
        opts: [String(targetTen * 10 + targetOne), String(targetOne * 10 + targetTen), String(targetTen + targetOne), String(targetTen * 10)],
        ans: 0,
      }, 'Suy luận tìm số trên bảng 1–100:'),
      genNumberSeqMaze(rng, rng.int(20, 50), 10, 'Góc Thử thách – Mê cung tròn chục: Tô màu đường đi tăng thêm 10 mỗi bước:', { minVal: 10, maxVal: 100 }),
    ]
  }

  // ---------- CHỦ ĐỀ 7 & 10C: ĐỘ DÀI VÀ ĐO ĐỘ DÀI (Bài 25–28, 40) ----------
  if (kind === 'length_cmp' || kind === 'cm_measure') {
    const isCmp = kind === 'length_cmp'
    if (goal === 'kp') {
      const sampleLen = rng.int(5, 9)
      return [
        g1ExploreModelBlock({
          modelType: 'ruler',
          compareBars: isCmp,
          sampleLen,
          caption: isCmp
            ? 'Quan sát cách đặt thẳng một đầu để nhận biết dài hơn – ngắn hơn:'
            : 'Quan sát mẫu cách đặt thước đo xăng-ti-mét (cm) đúng từ vạch số 0:',
          miniCheck: isCmp
            ? { label: 'Băng giấy 9 cm và băng giấy 5 cm: băng giấy dài hơn là', ans: '9 cm' }
            : { label: 'Đơn vị xăng-ti-mét được viết tắt là:', ans: 'cm' },
        }),
        truefalse('Nhận diện nhanh – Đúng ghi Đ, sai ghi S:', [
          { text: 'Khi đo độ dài bằng thước cm, phải đặt một đầu vật sát vạch số 0.', v: true },
          { text: 'Đặt đầu bút chì ở vạch số 1, đầu kia ở vạch số 7 thì bút chì dài 7 cm.', v: false },
          { text: 'Băng giấy dài 12 cm dài hơn băng giấy dài 8 cm.', v: true },
        ]),
        makeShuffledMcq(rng, rng.pick(LENGTH_MCQS)),
      ]
    }
    if (goal === 'hd') {
      const [len1, len2] = uniqueInts(rng, 2, 4, 13)
      return [
        g1RulerCmBlock({
          prompt: 'Quan sát thước đo rồi đọc độ dài các đồ vật (cm):',
          items: [
            { obj: 'pencil', len: len1, label: 'Bút chì dài' },
            { obj: 'ribbon', len: len2, label: 'Băng giấy dài' },
          ],
        }),
        fill('Tính độ dài theo đơn vị xăng-ti-mét (cm):', nOf(rng, 'cm_measure', 4).map((e) => eqItem(e, 'cm'))),
        autoWord(rng, 'cm_measure', { withOpSign: true }),
      ]
    }
    // Luyện tập
    const [mLen1, mLen2] = uniqueInts(rng, 2, 4, 10)
    return [
      measureBlock({
        prompt: 'Đọc độ dài trên thước rồi so sánh hai vật:',
        items: [
          { kind: 'ruler', length: mLen1, unit: 'cm', objIcon: 'pencil', label: 'Chiếc bút dài' },
          { kind: 'ruler', length: mLen2, unit: 'cm', objIcon: 'carrot', label: 'Băng giấy dài' },
        ],
      }),
      makeBalanceBlock(rng, 'cm_measure', 'cm'),
      autoWord(rng, 'cm_measure', { withOpSign: false }),
      g1BoardGameBlock({
        prompt: 'Góc Thử thách – Ước lượng độ dài (cm, gang tay, sải tay, bước chân):',
        cells: [
          { no: 1, label: 'XUẤT PHÁT', ans: '' },
          { no: 2, label: '10 cm + 5 cm = ?', ans: '15 cm' },
          { no: 3, label: 'Đo quyển vở bằng?', ans: 'gang tay / cm' },
          { no: 4, label: 'Leo thang ↑8', ans: '' },
          { no: 5, label: '18 cm − 6 cm = ?', ans: '12 cm' },
          { no: 6, label: 'Trượt ↓2', ans: '' },
          { no: 7, label: 'Đo chiều dài lớp bằng?', ans: 'bước chân' },
          { no: 8, label: '14 cm ? 9 cm', ans: '>' },
          { no: 9, label: 'ĐÍCH', ans: '' },
        ],
      }),
    ]
  }

  // ---------- CHỦ ĐỀ 8 & 10B: CỘNG, TRỪ KHÔNG NHỚ PV 100 (Bài 29–33, 39, 41) ----------
  if (['add100_21', 'add100_22', 'sub100_21', 'sub100_22', 'addsub100'].includes(kind)) {
    if (goal === 'kp') {
      const sample = genOp(rng, kind)
      return [
        g1ExploreModelBlock({
          modelType: 'vertStep',
          a: sample.a,
          b: sample.b,
          op: sample.op,
          caption: 'Quan sát mẫu đặt tính không nhớ từng bước (Chục thẳng Chục, Đơn vị thẳng Đơn vị):',
          miniCheck: {
            label: `Theo mẫu, kết quả ${sample.a} ${sample.op} ${sample.b} có chữ số hàng đơn vị là:`,
            ans: String(sample.r % 10),
          },
        }),
        g1PlaceValueBlock({
          prompt: 'Phân tích Chục – Đơn vị các số trước khi đặt tính:',
          rows: [
            { num: sample.a, hide: ['tens', 'ones'] },
            { num: Math.max(11, sample.r), hide: ['tens', 'ones', 'read'] },
          ],
        }),
        genSpotFixNoCarry(rng, kind),
        tfBlock(rng, kind, 3),
      ]
    }
    if (goal === 'hd') {
      const vertItems = nOf(rng, kind, 4).map((e) => ({ a: String(e.a), b: String(e.b), op: e.op }))
      const mentalOps = nOf(rng, kind, 4).map((e) => eqItem(e))
      const r1 = genNoCarryAdd(rng, 2, 5, 1, 4, 9)
      const r2 = genNoBorrowSub(rng, 5, 9, 1, 4)
      mentalOps.push(
        eqItem({ a: r1.a * 10, b: r1.b * 10, op: '+', r: r1.r * 10 }),
        eqItem({ a: r2.a * 10, b: r2.b * 10, op: '−', r: r2.r * 10 }),
      )
      return [
        g1VertNoCarryBlock({ prompt: 'Đặt tính rồi tính (không nhớ):', showCols: true, items: vertItems }),
        fill('Tính nhẩm (phép tính không nhớ & số tròn chục):', mentalOps),
        autoWord(rng, kind, { withOpSign: true }),
      ]
    }
    // Luyện tập
    const usePyramid = kind === 'add100_22' || kind === 'addsub100'
    return [
      makeBalanceBlock(rng, kind),
      genNoCarryChain(rng, kind),
      usePyramid ? genNoCarryPyramid(rng, true) : matchBlock(rng, kind, true),
      autoWord(rng, kind, { withOpSign: false }),
    ]
  }

  // ---------- CHỦ ĐỀ 9A: XEM GIỜ ĐÚNG TRÊN ĐỒNG HỒ (Bài 34) ----------
  if (kind === 'clock1') {
    if (goal === 'kp') {
      const sh = rng.pick([7, 8, 9, 10])
      return [
        g1ExploreModelBlock({
          modelType: 'clock',
          sampleHour: sh,
          caption: 'Quan sát mẫu để nhận biết kim dài (chỉ số 12) và kim ngắn (chỉ giờ đúng):',
          miniCheck: { label: 'Khi kim dài chỉ số 12, kim ngắn chỉ số 6 thì đồng hồ chỉ:', ans: '6 giờ' },
        }),
        truefalse('Nhận diện nhanh – Đúng ghi Đ, sai ghi S:', [
          { text: 'Kim dài chỉ số 12, kim ngắn chỉ số 8 là 8 giờ đúng.', v: true },
          { text: 'Kim ngắn chỉ số 12, kim dài chỉ số 4 là 4 giờ đúng.', v: false },
          { text: 'Khi cả kim ngắn và kim dài cùng chỉ số 12 là 12 giờ đúng.', v: true },
        ]),
        makeShuffledMcq(rng, rng.pick(CLOCK_MCQS)),
      ]
    }
    if (goal === 'hd') {
      const chosen = rng.shuffle([
        { hour: 7, period: 'buổi sáng' },
        { hour: 11, period: 'buổi trưa' },
        { hour: 4, period: 'buổi chiều' },
        { hour: 9, period: 'buổi tối' },
      ]).slice(0, 3)
      const order = rng.shuffle([0, 1, 2])
      return [
        g1ClockHourBlock({
          prompt: 'Xem đồng hồ rồi viết giờ đúng gắn với buổi trong ngày:',
          clocks: chosen,
        }),
        fill('Điền số giờ đúng thích hợp vào hoạt động trong ngày:', [
          eq2Item('Em thức dậy đi học lúc ', ' giờ sáng.', '6'),
          eq2Item('Em ăn cơm trưa lúc ', ' giờ trưa.', '11'),
          eq2Item('Em đi ngủ buổi tối lúc ', ' giờ tối.', '9'),
        ]),
        match(
          'Nối hoạt động trong ngày với giờ đúng phù hợp:',
          [{ icon: 'book', label: 'Vào lớp học sáng' }, { icon: 'apple', label: 'Ăn cơm trưa' }, { icon: 'star', label: 'Đi ngủ tối' }],
          order.map((idx) => [{ icon: 'clock', label: '7 giờ sáng' }, { icon: 'clock', label: '11 giờ trưa' }, { icon: 'clock', label: '9 giờ tối' }][idx]),
          [0, 1, 2].map((i) => order.indexOf(i)),
        ),
      ]
    }
    // Luyện tập
    return [
      g1CalendarWeekBlock({
        mode: 'week',
        prompt: 'Kết hợp lịch tuần: Điền các thứ còn thiếu trong tuần lễ:',
        blanks: rng.shuffle([0, 1, 2, 3, 4, 5, 6]).slice(0, 3),
      }),
      chainBlock(
        rng.pick(['train', 'caterpillar']),
        '7',
        [{ op: '+ 2' }, { op: '+ 1' }, { op: '− 3' }],
        'Tính giờ nối tiếp các hoạt động trong ngày (đơn vị: giờ):',
      ),
      g1BoardGameBlock({
        prompt: 'Góc Thử thách – Đọc thời khóa biểu & Trò chơi Xem giờ đúng:',
        cells: [
          { no: 1, label: 'XUẤT PHÁT', ans: '' },
          { no: 2, label: 'Kim ngắn số 8, dài 12?', ans: '8 giờ' },
          { no: 3, label: '7 giờ thêm 2 giờ = ?', ans: '9 giờ' },
          { no: 4, label: 'Leo thang ↑8', ans: '' },
          { no: 5, label: 'Ăn tối lúc mấy giờ?', ans: '6–7 giờ tối' },
          { no: 6, label: 'Trượt ↓2', ans: '' },
          { no: 7, label: 'Cả 2 kim chỉ số 12?', ans: '12 giờ' },
          { no: 8, label: '10 giờ bớt 3 giờ = ?', ans: '7 giờ' },
          { no: 9, label: 'ĐÍCH', ans: '' },
        ],
      }),
    ]
  }

  // ---------- CHỦ ĐỀ 9B: CÁC NGÀY TRONG TUẦN & THỰC HÀNH XEM LỊCH, GIỜ (Bài 35, 36, 37) ----------
  if (kind === 'week1' || kind === 'calendar1') {
    if (goal === 'kp') {
      return [
        g1ExploreModelBlock({
          modelType: 'calendar',
          caption: 'Quan sát sơ đồ 7 ngày trong tuần và cấu tạo tờ lịch ngày (Tháng – Ngày – Thứ):',
          miniCheck: { label: 'Một tuần lễ có tất cả bao nhiêu ngày?', ans: '7', tail: 'ngày.' },
        }),
        truefalse('Nhận diện nhanh – Đúng ghi Đ, sai ghi S:', [
          { text: 'Một tuần lễ có 7 ngày từ Thứ Hai đến Chủ nhật.', v: true },
          { text: 'Sau ngày Thứ Sáu là ngày Thứ Năm.', v: false },
          { text: 'Nếu hôm nay là ngày 15 thì ngày mai là ngày 16.', v: true },
        ]),
        makeShuffledMcq(rng, rng.pick(CALENDAR_MCQS)),
      ]
    }
    if (goal === 'hd') {
      const m = rng.int(1, 12), d = rng.int(4, 26), w = rng.int(1, 5)
      const hours = rng.shuffle([
        { hour: 7, period: 'buổi sáng' },
        { hour: 10, period: 'buổi sáng' },
        { hour: 3, period: 'buổi chiều' },
      ]).slice(0, 2)
      return [
        g1CalendarWeekBlock({
          mode: kind === 'week1' ? 'week' : 'calendar',
          prompt: kind === 'week1'
            ? 'Điền các thứ còn thiếu vào chuỗi 7 ngày trong tuần:'
            : 'Quan sát tờ lịch rồi điền Hôm nay – Hôm qua – Ngày mai:',
          month: m,
          day: d,
          wdIdx: w,
          blanks: rng.shuffle([0, 1, 2, 3, 4, 5, 6]).slice(0, 3),
        }),
        g1ClockHourBlock({
          prompt: 'Xem đồng hồ ghi giờ đúng:',
          clocks: hours,
        }),
        fill('Điền thứ / ngày thích hợp theo quan hệ hôm qua – hôm nay – ngày mai:', [
          eq2Item(`Hôm nay là ${WEEKDAYS[w]}, vậy hôm qua là `, '.', WEEKDAYS[(w + 6) % 7]),
          eq2Item(`Hôm nay là ${WEEKDAYS[w]}, vậy ngày mai là `, '.', WEEKDAYS[(w + 1) % 7]),
          eq2Item(`Hôm nay là ngày ${d}, ngày mai là ngày `, '.', String(d + 1)),
        ]),
      ]
    }
    // Luyện tập
    const startDay = rng.int(10, 20)
    const order = rng.shuffle([0, 1, 2])
    return [
      match(
        'Đọc lịch hoạt động tuần: Nối hoạt động của lớp với thời gian tương ứng:',
        [{ icon: 'star', label: 'Chào cờ đầu tuần' }, { icon: 'book', label: 'Sinh hoạt cuối tuần' }, { icon: 'flower', label: 'Nghỉ cuối tuần' }],
        order.map((idx) => [{ icon: 'clock', label: 'Thứ Hai · 7 giờ sáng' }, { icon: 'clock', label: 'Thứ Sáu · 4 giờ chiều' }, { icon: 'clock', label: 'Chủ nhật' }][idx]),
        [0, 1, 2].map((i) => order.indexOf(i)),
      ),
      g1NumberTrainBlock({
        prompt: 'Điền các ngày liên tiếp trong tháng lên toa tàu:',
        nums: [startDay, startDay + 1, startDay + 2, startDay + 3, startDay + 4, startDay + 5],
        blanks: [1, 3, 5],
      }),
      g1BoardGameBlock({
        prompt: 'Góc Thử thách – Trò chơi Lịch & Giờ thực tế:',
        cells: [
          { no: 1, label: 'XUẤT PHÁT', ans: '' },
          { no: 2, label: '1 tuần có mấy ngày?', ans: '7 ngày' },
          { no: 3, label: 'Hôm nay Thứ Ba, mai là?', ans: 'Thứ Tư' },
          { no: 4, label: 'Leo thang ↑8', ans: '' },
          { no: 5, label: 'Hôm nay ngày 18, qua là?', ans: 'Ngày 17' },
          { no: 6, label: 'Trượt ↓2', ans: '' },
          { no: 7, label: 'Em nghỉ học thứ mấy?', ans: 'Thứ Bảy, CN' },
          { no: 8, label: 'Sau Chủ nhật là thứ?', ans: 'Thứ Hai' },
          { no: 9, label: 'ĐÍCH', ans: '' },
        ],
      }),
    ]
  }

  // Fallback chuẩn Toán 1
  return [
    fill('Tính nhẩm (Số ?):', nOf(rng, 'addsub10', 6).map((e) => eqItem(e))),
    compareBlock(rng, 'addsub10', 4),
    autoWord(rng, 'addsub10', { withOpSign: goal === 'hd' }),
  ]
}

/* ==================== CẤU HÌNH MẶC ĐỊNH PHIẾU TOÁN 1 ==================== */
export const defaultMeta = () => ({
  genVersion: GENERATOR_VERSION,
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
  ...(opts.isAnswerSheet ? { isAnswerSheet: true } : {}),
  ...(opts.isIndependentSheet !== undefined ? { isIndependentSheet: !!opts.isIndependentSheet } : {}),
  blocks,
  canvasItems: opts.canvasItems || [],
})

export const isNonExerciseBlockType = (type) =>
  type === 'selfeval' || type === 'praise' || type === 'footer'

export function isNumberedBlock(b) {
  if (!b || b.hidden) return false
  if (isNonExerciseBlockType(b.type)) return false
  if (b.hiddenParts?.badge) return false
  return true
}

// Đánh số thứ tự bài tập xuyên trang (Global Continuous Numbering):
// - Trang tiếp nối (Đẩy bài dư sang Trang 2, Thêm trang mới ẩn đầu phiếu...) nối tiếp bộ đếm từ trang trước.
// - Phiếu độc lập mới (Phiếu B trong A/B, Mức 2/3 trong Phân hóa 3 mức, hoặc trang bật đầu phiếu độc lập) reset về Bài 1.
// - Trang Đáp án GV tự động lấy đúng số bài tương ứng của từng khối đề gốc.
export function computeBlockNumberMap(pages = []) {
  const map = {}
  let runningIndex = 0
  let studentIdx = 0

  for (const pg of pages || []) {
    if (!pg || pg.forceAnswer || pg.isAnswerSheet) continue
    const startsNewSheet =
      studentIdx === 0 ||
      (pg.isIndependentSheet !== undefined
        ? Boolean(pg.isIndependentSheet && pg.showHeader !== false)
        : Boolean(pg.showHeader))
    if (startsNewSheet) runningIndex = 0
    studentIdx += 1

    for (const b of pg.blocks || []) {
      if (!isNumberedBlock(b)) continue
      runningIndex += 1
      map[b.id] = runningIndex
    }
  }

  for (const pg of pages || []) {
    if (!pg || (!pg.forceAnswer && !pg.isAnswerSheet)) continue
    let fallbackCounter = 0
    for (const b of pg.blocks || []) {
      if (!isNumberedBlock(b)) continue
      if (b._srcBlockId && map[b._srcBlockId] != null) {
        map[b.id] = map[b._srcBlockId]
      } else {
        fallbackCounter += 1
        map[b.id] = fallbackCounter
      }
    }
  }

  return map
}

export function generateSheet(lessonNo, goal, base = {}, seed = 7) {
  const lesson = lessonByNo(lessonNo)
  const curated = CURATED[lesson.no]
  const rawBlocks = curated && seed === 7
    ? curated(goal)
    : generateBlocks(lesson.kind, goal, seed * 977 + (lesson.no + 1) * 31 + goal.charCodeAt(0) * 13, lesson.no)
  const blocks = [...rawBlocks, footerBlock(base.praise || '', base.stars || 0)]
  const meta = {
    ...defaultMeta(),
    ...base,
    genVersion: GENERATOR_VERSION,
    lessonNo: lesson.no,
    goal,
    seed,
    kind: lesson.kind,
  }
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
    // 13 Khối sư phạm SVG Toán 1 – KNTT
    case 'g1ExploreModel': return g1ExploreModelBlock()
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
    case 'g1Word5Box': return autoWord(rng, kind, { withOpSign: true })
    case 'g1Shapes': return g1ShapesBlock()
    case 'g1RulerCm': return g1RulerCmBlock()
    case 'g1ClockHour': return g1ClockHourBlock()
    case 'g1CalendarWeek': return g1CalendarWeekBlock()
    case 'g1VisualCompare': return g1VisualCompareBlock()
    case 'g1NumberTrain': return g1NumberTrainBlock()
    case 'g1CircleMaxMin': return g1CircleMaxMinBlock({
      mode: 'max',
      shape: rng.pick(['apple', 'star', 'jar']),
      nums: uniqueInts(rng, 4, 1, 10),
    })
    case 'g1BoardGame': return g1BoardGameBlock()
    case 'g1CompositeShapes': return g1CompositeShapesBlock({ model: rng.pick(['house', 'train', 'robot']) })

    // Các dạng cơ bản & sinh động chuẩn Toán 1
    case 'vertical': return vertical('Đặt tính rồi tính (không nhớ):', nOf(rng, 'addsub100', 4).map((e) => ({ a: String(e.a), b: String(e.b), op: e.op })))
    case 'fill': return fill('Tính nhẩm (Số ?):', nOf(rng, kind, 6).map((e) => eqItem(e)))
    case 'compare': return compareBlock(rng, kind, 4)
    case 'truefalse': return tfBlock(rng, kind, 3)
    case 'match': return matchBlock(rng, kind)
    case 'chain': return genNoCarryChain(rng, kind)
    case 'maze': return mazeBlock({ mazeTheme: rng.pick(['bee', 'rabbit', 'mouse']) })
    case 'colorby': return colorByBlock({ shape: rng.pick(['apple', 'flower', 'butterfly', 'rocket']) })
    case 'spotfix': return genSpotFixNoCarry(rng, 'addsub100')
    case 'measure': return measureBlock()
    case 'mcq': return mcqBlock({ shape: rng.pick(['cloud', 'star', 'leaf']) })
    case 'mathHouse': return genMathHouseG1(rng, 6, 10)
    case 'mathFlower': return genMathFlowerG1(rng, 'add10')
    case 'addPyramid': return genNoCarryPyramid(rng, false)
    case 'balanceCompare': return makeBalanceBlock(rng, kind)
    case 'pictoChart': return pictoChartBlock()
    case 'selfeval': return selfEvalBlock()
    case 'praise': return praiseBlock()
    case 'footer': return footerBlock()
    default: return autoWord(rng, kind, { withOpSign: false })
  }
}

export function cloneItemBumped(item) {
  if (!item || typeof item !== 'object') return { k: 'eq', left: '3 + 4', unit: '', ans: '7' }
  const it = JSON.parse(JSON.stringify(item))
  const keys = ['left', 'l', 'r', 'text', 'a', 'b', 'pre', 'post', 'expr', 'shown']
  const nums = []
  keys.forEach((k) => { if (typeof it[k] === 'string') nums.push(minNumber(it[k])) })
  if (it.cells) it.cells.forEach((c) => nums.push(minNumber(c.t ?? c.a)))
  const minN = Math.min(...nums, Infinity)
  const delta = minN > 2 ? -1 : 1
  keys.forEach((k) => { if (typeof it[k] === 'string') it[k] = shiftNumbers(it[k], delta) })
  if (it.cells) {
    it.cells = it.cells.map((c) => (c.a !== undefined ? { a: shiftNumbers(c.a, delta) } : { t: shiftNumbers(c.t, delta) }))
  }
  if (it.k === 'eq') {
    const v = evalExpr(it.left)
    if (v != null) it.ans = String(v)
  }
  return it
}
