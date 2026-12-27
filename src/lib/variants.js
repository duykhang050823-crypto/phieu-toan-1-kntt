import { createPage, generateBlocks, uid } from './generate'
import { evalExpr, hasBorrow, hasCarryAdd } from './math'
import { makeRng } from './rng'
import { lessonByNo } from '../data/curriculum'

// Xáo trộn số liệu chuẩn Toán 1: tuyệt đối KHÔNG NHỚ trong PV 100, không có × ÷, không trừ ra âm
function perturbPair(a, b, op, rng, maxRange) {
  const isSub = op === '−' || op === '-'
  const hi = maxRange || (Math.max(a, b) > 10 ? 99 : 10)
  const lo = hi > 10 ? 10 : 1
  for (let tries = 0; tries < 200; tries++) {
    let na, nb
    if (isSub) {
      na = Math.min(hi, Math.max(lo + 1, a + rng.int(-5, 5)))
      nb = Math.min(na, Math.max(1, b + rng.int(-4, 4)))
      if (na === a && nb === b) continue
      if (nb > na) continue
      if (hi > 10 && hasBorrow(na, nb)) continue
    } else {
      na = Math.min(hi - 1, Math.max(lo, a + rng.int(-5, 5)))
      nb = Math.min(hi - na, Math.max(1, b + rng.int(-4, 4)))
      if (na === a && nb === b) continue
      if (na + nb > hi) continue
      if (hi > 10 && hasCarryAdd(na, nb)) continue
    }
    return [na, nb]
  }
  return [a, b]
}

function perturbExpr(expr, rng, maxRange) {
  const m = String(expr || '').match(/^\s*(\d+)\s*([+−-])\s*(\d+)\s*(.*)$/)
  if (!m) return expr
  const a = Number(m[1]), op = m[2], b = Number(m[3]), tail = m[4] || ''
  const [na, nb] = perturbPair(a, b, op, rng, maxRange)
  return `${na} ${op} ${nb}${tail ? ' ' + tail : ''}`.trim()
}

export function createVariantBlock(block, kind, seed) {
  const rng = makeRng(seed)
  const b = JSON.parse(JSON.stringify(block))
  b.id = uid()
  const maxRange = /100/.test(kind || '') ? 99 : /cm/.test(kind || '') ? 19 : 10

  if (b.type === 'fill') {
    b.items = (b.items || []).map((it) => {
      if (it.k === 'eq') {
        const left = perturbExpr(it.left, rng, maxRange)
        const v = evalExpr(left)
        return { ...it, left, ans: v != null ? String(v) : it.ans }
      }
      return it
    })
  } else if (b.type === 'vertical' || b.type === 'g1VertNoCarry') {
    b.items = (b.items || []).map((it) => {
      const [na, nb] = perturbPair(Number(it.a), Number(it.b), it.op, rng, 99)
      return { ...it, a: String(na), b: String(nb) }
    })
  } else if (b.type === 'compare') {
    b.items = (b.items || []).map((it) => ({
      ...it,
      l: /^\d+$/.test(String(it.l).trim()) ? String(rng.int(1, maxRange)) : perturbExpr(it.l, rng, maxRange),
      r: /^\d+$/.test(String(it.r).trim()) ? String(rng.int(1, maxRange)) : perturbExpr(it.r, rng, maxRange),
    }))
  } else if (b.type === 'truefalse') {
    b.items = (b.items || []).map((it) => {
      const [lhs, rhs] = String(it.text || '').split('=')
      if (rhs === undefined) return it
      const nl = perturbExpr(lhs, rng, maxRange)
      const val = evalExpr(nl)
      if (val == null) return it
      const wrong = rng.next() > 0.5
      return { ...it, text: `${nl} = ${wrong ? Math.max(0, val + (rng.next() > 0.5 ? 1 : -1)) : val}` }
    })
  } else if (b.type === 'match') {
    const newLeft = (b.left || []).map((o) => ({ ...o, label: perturbExpr(o.label, rng, maxRange) }))
    const vals = newLeft.map((o) => evalExpr(o.label))
    if (vals.every((v) => v != null)) {
      const order = rng.shuffle(vals.map((_, i) => i))
      b.left = newLeft
      b.right = order.map((idx, i) => ({ ...(b.right[i] || { icon: null }), label: String(vals[idx]) }))
      b.map = newLeft.map((_, i) => order.indexOf(i))
    }
  } else if (b.type === 'word' || b.type === 'g1Word5Box') {
    const a = Number(b.a) || 5
    const bNum = Number(b.b) || 3
    const op = b.op || '+'
    const [na, nb] = perturbPair(a, bNum, op, rng, maxRange)
    const nr = op === '+' ? na + nb : Math.max(0, na - nb)
    let replaced = 0
    b.text = String(b.text || '').replace(/\d+/g, (m) => {
      if (replaced === 0 && Number(m) === a) { replaced++; return String(na) }
      if (replaced === 1 && Number(m) === bNum) { replaced++; return String(nb) }
      return m
    })
    b.a = na
    b.b = nb
    b.calculation = `${na} ${op} ${nb} = ${nr}`
    b.finalAnswer = `Đáp số: ${nr}.`
  } else if (b.type === 'g1SplitMerge') {
    b.items = (b.items || []).map((it) => {
      const t = rng.int(5, 10)
      const a = rng.int(1, t - 1)
      return { ...it, total: t, a, b: t - a }
    })
  } else if (b.type === 'g1ClockHour') {
    b.clocks = (b.clocks || []).map(() => ({ hour: rng.int(1, 12) }))
  } else if (b.type === 'g1RulerCm') {
    b.items = (b.items || []).map((it) => ({ ...it, len: rng.int(3, 13) }))
  } else if (b.type === 'g1VisualCompare') {
    const hi = b.mode === 'numbers' ? 99 : 9
    const lo = b.mode === 'numbers' ? 11 : 1
    b.items = (b.items || []).map((it) => ({ ...it, left: rng.int(lo, hi), right: rng.int(lo, hi) }))
  }
  return b
}

export function buildABVariants(sheet, activePage) {
  const srcPage = activePage || sheet.pages?.[0]
  if (!srcPage) return sheet.pages || []
  const kind = sheet.meta?.kind || lessonByNo(sheet.meta?.lessonNo || 1).kind
  const seed = Date.now() % 100000

  const pageA = {
    ...JSON.parse(JSON.stringify(srcPage)),
    id: uid(),
    label: 'Trang 1 – Phiếu Mã đề A',
    showHeader: true,
    isIndependentSheet: true,
    blocks: (srcPage.blocks || []).map((b) => ({ ...JSON.parse(JSON.stringify(b)), id: uid() })),
    canvasItems: (srcPage.canvasItems || []).map((c) => ({ ...JSON.parse(JSON.stringify(c)), id: uid() })),
  }

  const pageB = {
    ...JSON.parse(JSON.stringify(srcPage)),
    id: uid(),
    label: 'Trang 2 – Phiếu Mã đề B (Trộn số liệu)',
    showHeader: true,
    isIndependentSheet: true,
    blocks: (srcPage.blocks || []).map((b, i) => createVariantBlock(b, kind, seed + i * 37)),
    canvasItems: (srcPage.canvasItems || []).map((c) => ({ ...JSON.parse(JSON.stringify(c)), id: uid() })),
  }

  return [pageA, pageB]
}

export function buildThreeLevelDifferentiation(sheet, activePage) {
  const srcPage = activePage || sheet.pages?.[0]
  const kind = sheet.meta?.kind || lessonByNo(sheet.meta?.lessonNo || 1).kind
  const seed = Date.now() % 100000

  const baseBlocks = (srcPage?.blocks || []).filter((b) => !['selfeval', 'praise', 'footer'].includes(b.type))
  const footerBlocks = (srcPage?.blocks || []).filter((b) => ['selfeval', 'praise', 'footer'].includes(b.type))
  const cloneFooters = () => footerBlocks.map((b) => ({ ...JSON.parse(JSON.stringify(b)), id: uid() }))

  const lv1Blocks = [
    ...baseBlocks.map((b) => ({ ...JSON.parse(JSON.stringify(b)), id: uid() })),
    ...cloneFooters(),
  ]

  const lv2Blocks = [
    ...baseBlocks.map((b, i) => createVariantBlock(b, kind, seed + 101 + i * 29)),
    ...cloneFooters(),
  ]

  const extraBlocks = generateBlocks(kind, 'lt', seed + 307).slice(0, 1)
  const lv3Blocks = [
    ...baseBlocks.map((b, i) => createVariantBlock(b, kind, seed + 211 + i * 41)),
    ...extraBlocks,
    ...cloneFooters(),
  ]

  return [
    createPage('Trang 1 – Mức 1: Cơ bản (Hỗ trợ)', lv1Blocks, { showHeader: true, isIndependentSheet: true }),
    createPage('Trang 2 – Mức 2: Chuẩn SGK Toán 1', lv2Blocks, { showHeader: true, isIndependentSheet: true }),
    createPage('Trang 3 – Mức 3: Vận dụng – Mở rộng', lv3Blocks, { showHeader: true, isIndependentSheet: true }),
  ]
}
