import React, { createContext, useContext, useRef, useState } from 'react'
import { ArrowDown, ArrowUp, Copy, Eye, EyeOff, GripVertical, Minus, Plus, RefreshCw, Trash2 } from 'lucide-react'
import Editable from './Editable'
import IconSlot from './IconSlot'
import Movable from './Movable'
import { Face, Icon } from './icons'
import { ChainBlock, ColorByBlock, MazeBlock, McqBlock, MeasureBlock, SpotFixBlock } from './NewBlocks'
import { AddPyramidBlock, BalanceCompareBlock, GeoClockCardBlock, MathFlowerBlock, MathHouseBlock, PictoChartBlock, ProbabilityBoxBlock } from './VividMathBlocks'
import {
  G1CalendarWeekBlock, G1ClockHourBlock, G1CountVisualBlock, G1ExploreModelBlock, G1PlaceValueBlock,
  G1RulerCmBlock, G1ShapesBlock, G1SplitMergeBlock, G1Table100Block,
  G1TraceNumBlock, G1VertNoCarryBlock, G1VisualCompareBlock, G1Word5BoxBlock,
} from './Grade1Blocks'
import {
  G1BoardGameBlock, G1CircleMaxMinBlock, G1CompositeShapesBlock, G1NumberTrainBlock,
} from './Grade1GameBlocks'
import { calcVertical, evalExpr } from '../lib/math'
import { swapWordContext } from '../lib/generate'
import { markJustDragged } from './CanvasLayer'

const FLOW_HANDLES = [
  { id: 'nw', cls: '-left-1.5 -top-1.5 cursor-nwse-resize' },
  { id: 'ne', cls: '-right-1.5 -top-1.5 cursor-nesw-resize' },
  { id: 'se', cls: '-right-1.5 -bottom-1.5 cursor-nwse-resize' },
  { id: 'sw', cls: '-left-1.5 -bottom-1.5 cursor-nesw-resize' },
  { id: 'e', cls: '-right-1.5 top-1/2 -translate-y-1/2 cursor-ew-resize' },
  { id: 'w', cls: '-left-1.5 top-1/2 -translate-y-1/2 cursor-ew-resize' },
]
const clampBlockFont = (pt) => Math.max(8, Math.min(36, +Number(pt).toFixed(1)))

export const SheetCtx = createContext(null)
const useC = () => useContext(SheetCtx)

function Box({ ans, wide, onAns }) {
  const { show } = useC()
  return (
    <span className={`box ${wide ? 'box-wide' : ''}`}>
      {show && ans !== '' && ans != null && (onAns
        ? <Editable value={String(ans)} onCommit={onAns} className="ans" />
        : <span className="ans">{ans}</span>)}
    </span>
  )
}

const Stepper = ({ onMinus, onPlus, label }) => (
  <span className="no-print ml-1 inline-flex items-center gap-0.5 align-middle" style={{ fontSize: '12px' }}>
    <button type="button" aria-label={`Giảm ${label}`} onClick={onMinus} className="tbtn !h-5 !w-5"><Minus size={11} /></button>
    <button type="button" aria-label={`Tăng ${label}`} onClick={onPlus} className="tbtn !h-5 !w-5"><Plus size={11} /></button>
  </span>
)

function Cell({ c, onT, onA, circle }) {
  const { show } = useC()
  if (c.a !== undefined) {
    return <span className={`box ${circle ? 'box-circle' : ''}`}>{show && <Editable value={c.a} onCommit={onA} className="ans" />}</span>
  }
  return circle
    ? <span className="box box-circle box-given"><Editable value={c.t} onCommit={onT} /></span>
    : <Editable value={c.t} onCommit={onT} className="given-num" />
}

function FillItem({ it, set }) {
  const { lineArt } = useC()
  if (it.k === 'eq') {
    const v = evalExpr(it.left)
    return (
      <span className="inline-flex items-center gap-[0.35em] whitespace-nowrap">
        <Editable value={it.left} onCommit={(t) => set({ left: t })} /> <span>=</span>
        <Box ans={v != null ? v : it.ans} />{it.unit && <span>{it.unit}</span>}
      </span>
    )
  }
  if (it.k === 'eq2') {
    return (
      <span className="inline-flex items-center gap-[0.35em]">
        <Editable value={it.pre} onCommit={(t) => set({ pre: t })} /><Box ans={it.ans} onAns={(t) => set({ ans: t })} />
        <Editable value={it.post} onCommit={(t) => set({ post: t })} />
      </span>
    )
  }
  if (it.k === 'cells') {
    const upd = (i, p) => set({ cells: it.cells.map((c, j) => (j === i ? { ...c, ...p } : c)) })
    return (
      <div className={`flex items-end gap-[0.9em] ${it.line ? 'nline' : ''}`}>
        {it.cells.map((c, i) => (
          <span key={i} className="flex flex-col items-center">
            {it.line && <span className="tick" />}
            <Cell c={c} onT={(t) => upd(i, { t })} onA={(a) => upd(i, { a })} />
          </span>
        ))}
        {it.line && <span className="arrow" />}
      </div>
    )
  }
  if (it.k === 'split') {
    const upd = (i, p) => set({ cells: it.cells.map((c, j) => (j === i ? { ...c, ...p } : c)) })
    return (
      <div className="relative" style={{ width: '9em', height: '6.6em' }}>
        <svg className="absolute inset-0" viewBox="0 0 90 66" width="100%" height="100%" aria-hidden="true">
          <path d="M45 24L22 44M45 24L68 44" stroke="#475569" strokeWidth="2" />
        </svg>
        {[['3.1em', '0em'], ['0.2em', '3.7em'], ['6em', '3.7em']].map(([l, t], i) => (
          <span key={i} className="absolute" style={{ left: l, top: t }}>
            <Cell circle c={it.cells[i]} onT={(x) => upd(i, { t: x })} onA={(a) => upd(i, { a })} />
          </span>
        ))}
      </div>
    )
  }
  if (it.k === 'count') {
    return (
      <div className="flex flex-wrap items-center gap-x-[0.3em]">
        <span className="inline-flex flex-wrap items-center gap-[0.1em]" style={{ maxWidth: '24em' }}>
          {Array.from({ length: it.n }).map((_, i) => <Icon key={i} name={it.icon} size="1.7em" lineArt={lineArt} />)}
        </span>
        <Stepper label="số hình" onMinus={() => set({ n: Math.max(1, it.n - 1) })} onPlus={() => set({ n: Math.min(20, it.n + 1) })} />
        <span className="ml-2 inline-flex items-center gap-[0.35em]">Có <Box ans={it.n} />
          <Editable value={it.label} onCommit={(t) => set({ label: t })} placeholder="" /></span>
      </div>
    )
  }
  if (it.k === 'groups') {
    const sum = Array.from({ length: it.groups }).map(() => it.per).join(' + ')
    return (
      <div>
        <div className="flex flex-wrap items-center gap-[0.5em]">
          {Array.from({ length: it.groups }).map((_, g) => (
            <span key={g} className="group-oval">{Array.from({ length: it.per }).map((__, i) => <Icon key={i} name={it.icon} size="1.5em" lineArt={lineArt} />)}</span>
          ))}
          <Stepper label="số nhóm" onMinus={() => set({ groups: Math.max(1, it.groups - 1) })} onPlus={() => set({ groups: Math.min(6, it.groups + 1) })} />
        </div>
        <div className="mt-[0.3em] flex flex-wrap items-center gap-x-[1.2em] gap-y-1">
          <span className="inline-flex items-center gap-[0.35em]">{sum} = <Box ans={it.per * it.groups} /></span>
          <span className="inline-flex items-center gap-[0.35em]">{it.per} × {it.groups} = <Box ans={it.per * it.groups} /></span>
        </div>
      </div>
    )
  }
  return null
}

const WIDTHS = { eq: '31%', eq2: '48%', count: '100%', groups: '100%', cells: '100%', split: 'auto' }

function FillBlock({ b, setItem }) {
  const { zoom, moveMode, isTargetSelected, selectTarget } = useC()
  return (
    <div className="flex flex-wrap items-center gap-x-[1.2em] gap-y-[0.9em]">
      {(b.items || []).map((it, i) => {
        const isSel = isTargetSelected?.('subItem', b.id, i)
        return (
          <Movable
            key={i}
            pos={it.pos}
            onMove={(pos) => setItem(i, { pos })}
            zoom={zoom}
            moveMode={moveMode}
            style={{ width: WIDTHS[it.k] }}
            className={`sel-item min-w-0 px-1 py-0.5 ${isSel ? 'is-sel' : ''}`}
          >
            <div
              data-sub-item={`${b.id}:${i}`}
              onMouseDown={(e) => selectTarget?.(e, { targetType: 'subItem', id: b.id, subId: i, label: `Phép tính / Ý #${i + 1}` })}
            >
              <FillItem it={it} set={(p) => setItem(i, p)} />
            </div>
          </Movable>
        )
      })}
    </div>
  )
}

function VerticalBlock({ b, setItem }) {
  const { show, zoom, moveMode, lineStyle, isTargetSelected, selectTarget } = useC()
  const padDigits = (val, cols) => {
    const s = String(val ?? '').trim()
    const chars = s.split('')
    while (chars.length < cols) chars.unshift('')
    return chars.slice(-cols)
  }
  return (
    <div className="flex flex-wrap gap-x-[2.2em] gap-y-[1.1em]">
      {(b.items || []).map((it, i) => {
        const res = calcVertical(it.a, it.b, it.op)
        const cols = Math.max(String(it.a).trim().length, String(it.b).trim().length, res != null ? String(res).length : 0, 2)
        const dA = padDigits(it.a, cols)
        const dB = padDigits(it.b, cols)
        const dR = res != null ? padDigits(res, cols) : []
        const gridCols = `1.15em repeat(${cols}, 1.05em)`
        const isSel = isTargetSelected?.('subItem', b.id, i)
        return (
          <Movable
            key={i}
            pos={it.pos}
            onMove={(pos) => setItem(i, { pos })}
            zoom={zoom}
            moveMode={moveMode}
            className={`vcalc-grid-wrap sel-item px-1.5 py-1 ${isSel ? 'is-sel' : ''}`}
          >
            <div
              data-sub-item={`${b.id}:${i}`}
              onMouseDown={(e) => selectTarget?.(e, { targetType: 'subItem', id: b.id, subId: i, label: `Phép đặt tính #${i + 1}` })}
            >
            <div className="vcalc-grid" style={{ gridTemplateColumns: gridCols }}>
              {/* Cột dấu phép tính căn giữa theo chiều dọc giữa 2 số */}
              <button
                type="button"
                className="vop-cell cursor-pointer"
                style={{ gridColumn: 1, gridRow: '1 / span 2' }}
                title="Bấm để đổi dấu + / −"
                onClick={() => setItem(i, { op: it.op === '+' ? '−' : '+' })}
              >
                {it.op}
              </button>
              {/* Hàng số thứ nhất (căn thẳng Trăm - Chục - Đơn vị) */}
              <div className="vrow-edit" style={{ gridColumn: `2 / span ${cols}`, gridRow: 1 }}>
                <Editable value={String(it.a)} onCommit={(t) => setItem(i, { a: t })} className="sr-edit" />
                <div className="vdigits" style={{ gridTemplateColumns: `repeat(${cols}, 1.05em)` }}>
                  {dA.map((ch, ci) => <span key={ci} className="vdigit">{ch}</span>)}
                </div>
              </div>
              {/* Hàng số thứ hai */}
              <div className="vrow-edit" style={{ gridColumn: `2 / span ${cols}`, gridRow: 2 }}>
                <Editable value={String(it.b)} onCommit={(t) => setItem(i, { b: t })} className="sr-edit" />
                <div className="vdigits" style={{ gridTemplateColumns: `repeat(${cols}, 1.05em)` }}>
                  {dB.map((ch, ci) => <span key={ci} className="vdigit">{ch}</span>)}
                </div>
              </div>
            </div>
            <div className="vline" />
            <div
              className={`vans ${lineStyle === 'oly4' ? 'oly4-box' : 'grid-paper'}`}
              style={{ minHeight: '11mm', display: 'grid', gridTemplateColumns: gridCols, alignItems: 'center' }}
            >
              {show && res != null && dR.map((ch, ci) => (
                <span key={ci} className="vdigit ans" style={{ gridColumn: ci + 2 }}>{ch}</span>
              ))}
            </div>
            </div>
          </Movable>
        )
      })}
    </div>
  )
}

function CompareBlock({ b, setItem }) {
  const { show, zoom, moveMode, isTargetSelected, selectTarget } = useC()
  return (
    <div className="flex flex-wrap gap-x-[1.6em] gap-y-[0.9em]">
      {(b.items || []).map((it, i) => {
        const l = evalExpr(it.l), r = evalExpr(it.r)
        const sym = l != null && r != null ? (l > r ? '>' : l < r ? '<' : '=') : ''
        const isSel = isTargetSelected?.('subItem', b.id, i)
        return (
          <Movable key={i} pos={it.pos} onMove={(pos) => setItem(i, { pos })} zoom={zoom} moveMode={moveMode} className={`sel-item inline-flex items-center gap-[0.4em] whitespace-nowrap px-1 py-0.5 ${isSel ? 'is-sel' : ''}`} style={{ width: '47%' }}>
            <div
              data-sub-item={`${b.id}:${i}`}
              onMouseDown={(e) => selectTarget?.(e, { targetType: 'subItem', id: b.id, subId: i, label: `Phép so sánh #${i + 1}` })}
              className="inline-flex items-center gap-[0.4em]"
            >
              <Editable value={it.l} onCommit={(t) => setItem(i, { l: t })} />
              <span className="box box-sym">{show && <span className="ans">{sym}</span>}</span>
              <Editable value={it.r} onCommit={(t) => setItem(i, { r: t })} />
            </div>
          </Movable>
        )
      })}
    </div>
  )
}

function TrueFalseBlock({ b, setItem }) {
  const { show, zoom, moveMode, isTargetSelected, selectTarget } = useC()
  return (
    <div className="flex flex-col gap-[0.6em]">
      {(b.items || []).map((it, i) => {
        const [lhs, rhs] = String(it.text).split('=')
        const l = rhs !== undefined ? evalExpr(lhs) : null, r = rhs !== undefined ? evalExpr(rhs) : null
        const auto = l != null && r != null
        const val = auto ? l === r : it.v
        const isSel = isTargetSelected?.('subItem', b.id, i)
        return (
          <Movable key={i} pos={it.pos} onMove={(pos) => setItem(i, { pos })} zoom={zoom} moveMode={moveMode} className={`sel-item flex items-center gap-[0.6em] px-1 py-0.5 ${isSel ? 'is-sel' : ''}`}>
            <div
              data-sub-item={`${b.id}:${i}`}
              onMouseDown={(e) => selectTarget?.(e, { targetType: 'subItem', id: b.id, subId: i, label: `Câu Đúng/Sai #${i + 1}` })}
              className="flex flex-1 items-center gap-[0.6em]"
            >
              <span className="box box-circle">
                {show && val != null && (auto
                  ? <span className="ans">{val ? 'Đ' : 'S'}</span>
                  : <button type="button" className="ans cursor-pointer" title="Đổi đáp án" onClick={() => setItem(i, { v: !it.v })}>{val ? 'Đ' : 'S'}</button>)}
              </span>
              <Editable value={it.text} onCommit={(t) => setItem(i, { text: t })} />
            </div>
          </Movable>
        )
      })}
    </div>
  )
}

function answerMap(b) {
  return (b.left || []).map((l, i) => {
    const v = evalExpr(l.label)
    if (v != null) { const j = (b.right || []).findIndex((r) => evalExpr(r.label) === v); if (j >= 0) return j }
    return b.map?.[i] ?? i
  })
}

function MatchBlock({ b, upd }) {
  const { show, isTargetSelected, selectTarget } = useC()
  const n = Math.max((b.left || []).length, (b.right || []).length, 1)
  const map = answerMap(b)
  const setSide = (side, i, p) => upd((x) => ({ ...x, [side]: x[side].map((o, j) => (j === i ? { ...o, ...p } : o)) }))
  return (
    <div className="flex" style={{ height: `${n * 4.3}em` }}>
      <div style={{ width: '40%' }}>
        {(b.left || []).map((o, i) => (
          <div
            key={i}
            data-sub-item={`${b.id}:${i}`}
            onMouseDown={(e) => selectTarget?.(e, { targetType: 'subItem', id: b.id, subId: i, label: `Cặp nối #${i + 1}` })}
            className={`match-cell sel-item justify-end pr-[1.5em] ${isTargetSelected?.('subItem', b.id, i) ? 'is-sel' : ''}`}
            style={{ height: '4.3em' }}
          >
            <IconSlot name={o.icon} onChange={(icon) => setSide('left', i, { icon })} size="2.6em" />
            <Editable value={o.label} onCommit={(t) => setSide('left', i, { label: t })} className="min-w-[1.5em]" />
            <span className="dot absolute right-0" />
          </div>
        ))}
      </div>
      <svg className="pointer-events-none" style={{ width: '20%', height: '100%' }} viewBox={`0 0 100 ${n}`} preserveAspectRatio="none" aria-hidden="true">
        {show && map.map((rawJ, i) => {
          const j = Math.max(0, Math.min(n - 1, Number(rawJ) || 0))
          return (
            <line
              key={i}
              x1="0"
              y1={i + 0.5}
              x2="100"
              y2={j + 0.5}
              stroke="#e11d48"
              strokeWidth="3"
              vectorEffect="non-scaling-stroke"
              strokeLinecap="round"
            />
          )
        })}
      </svg>
      <div style={{ width: '40%' }}>
        {(b.right || []).map((o, i) => (
          <div
            key={i}
            onMouseDown={(e) => selectTarget?.(e, { targetType: 'subItem', id: b.id, subId: i, label: `Cặp nối #${i + 1}` })}
            className={`match-cell sel-item pl-[1.5em] ${isTargetSelected?.('subItem', b.id, i) ? 'is-sel' : ''}`}
            style={{ height: '4.3em' }}
          >
            <span className="dot absolute left-0" />
            <Editable value={o.label} onCommit={(t) => setSide('right', i, { label: t })} className="min-w-[1.5em]" />
            <IconSlot name={o.icon} onChange={(icon) => setSide('right', i, { icon })} size="2.6em" />
          </div>
        ))}
      </div>
    </div>
  )
}

function Lines({ n, texts, onText, linePos, onMoveLine }) {
  const { show, zoom, moveMode, lineStyle } = useC()
  const cls = lineStyle === 'oly4' ? 'dline dline-oly4' : 'dline'
  return (
    <div>
      {Array.from({ length: n }).map((_, i) => (
        <div key={i} className={cls}>
          {show && texts?.[i] != null && (
            <Movable pos={linePos?.[`sum_${i}`]} onMove={(pos) => onMoveLine(`sum_${i}`, pos)} zoom={zoom} moveMode={moveMode}>
              <Editable value={texts[i]} onCommit={(t) => onText(i, t)} className="ans" />
            </Movable>
          )}
        </div>
      ))}
    </div>
  )
}

const WORD_MODES = [
  ['blank', 'Trống hoàn toàn'],
  ['hint', 'Gợi ý mờ (HS yếu)'],
  ['answer', 'Đáp án GV'],
]

function buildHintCalc(calc) {
  const m = String(calc || '').match(/(\([^)]+\))/)
  const unit = m ? m[1] : '(……)'
  const opM = String(calc || '').match(/[+−×÷-]/)
  const op = opM ? opM[0] : '…'
  return `……… ${op} ……… = ……… ${unit}`
}

function buildHintAnswer(ans) {
  const m = String(ans || '').match(/Đáp số:\s*\d+\s*(.+?)\.?$/i)
  const unit = m ? m[1] : '…………'
  return `Đáp số: ……… ${unit}.`
}

function WordBlock({ b, upd }) {
  const { show, isTargetSelected, selectTarget } = useC()
  const hp = b.hiddenParts || {}

  // Tự động trích xuất phép tính chuẩn Lớp 1 (a + b = r hoặc a − b = r) từ b.a/b.b/b.op hoặc b.calculation
  const calcM = String(b.calculation || '').match(/(\d+)\s*([+−-])\s*(\d+)\s*=\s*(\d+)/)
  const a = b.a ?? (calcM ? Number(calcM[1]) : 5)
  const op = b.op ?? (calcM ? (calcM[2] === '-' ? '−' : calcM[2]) : '+')
  const bNum = b.b ?? (calcM ? Number(calcM[3]) : 3)
  const isSub = op === '−' || op === '-'
  const opStr = isSub ? '−' : '+'
  const res = isSub ? Math.max(0, Number(a) - Number(bNum)) : Number(a) + Number(bNum)
  const unit = b.unit || (String(b.calculation || '').match(/\(([^)]+)\)/)?.[1]) || ''
  const replyPrefix = b.replyPrefix || (isSub ? 'Trả lời: Còn lại' : 'Trả lời: Có tất cả')

  return (
    <div className="flex flex-col gap-[0.55em]">
      {!hp.wordText && (
        <div
          onMouseDown={(e) => selectTarget?.(e, { targetType: 'blockPart', id: b.id, subId: 'wordText', label: 'Nội dung toán lời văn' })}
          className={`sel-item px-0.5 ${isTargetSelected?.('blockPart', b.id, 'wordText') ? 'is-sel' : ''}`}
        >
          <Editable value={b.text} multiline onCommit={(t) => upd((x) => ({ ...x, text: t }))} />
        </div>
      )}

      {/* Dãy 5 ô trống điền phép tính chuẩn Toán 1 KNTT: [ ? ] [ ? ] [ ? ] [ = ] [ ? ] */}
      <div className="flex flex-wrap items-center gap-[0.45em] py-0.5">
        <span className="box !min-w-[2.6em] !h-[2.35em] font-head text-[1.1em] font-extrabold">
          {show && <span className="ans">{a}</span>}
        </span>
        <span className="box !min-w-[2.2em] !h-[2.35em] font-head text-[1.15em] font-extrabold">
          {show && <span className="ans">{opStr}</span>}
        </span>
        <span className="box !min-w-[2.6em] !h-[2.35em] font-head text-[1.1em] font-extrabold">
          {show && <span className="ans">{bNum}</span>}
        </span>
        <span className="box box-given !min-w-[2.1em] !h-[2.35em] font-head text-[1.15em] font-extrabold">=</span>
        <span className="box !min-w-[2.7em] !h-[2.35em] font-head text-[1.1em] font-extrabold">
          {show && <span className="ans">{res}</span>}
        </span>
        <span className="no-print ml-1.5 inline-flex items-center gap-1 rounded-lg border border-orange-200 bg-orange-50 px-1.5 py-0.5 text-[11px]">
          <input type="number" min={0} max={99} value={a} onChange={(e) => upd((x) => ({ ...x, a: Number(e.target.value) || 0, op: opStr, b: Number(bNum) }))} className="w-10 rounded border border-slate-300 bg-white text-center font-bold" />
          <button type="button" onClick={() => upd((x) => ({ ...x, a: Number(a), op: isSub ? '+' : '−', b: Number(bNum) }))} className="cursor-pointer rounded bg-white px-1.5 font-extrabold text-orange-700">{opStr}</button>
          <input type="number" min={0} max={99} value={bNum} onChange={(e) => upd((x) => ({ ...x, a: Number(a), op: opStr, b: Number(e.target.value) || 0 }))} className="w-10 rounded border border-slate-300 bg-white text-center font-bold" />
          <button
            type="button"
            onClick={() => upd((x) => swapWordContext({ ...x, a: Number(a), op: opStr, b: Number(bNum), unit }))}
            title="Đổi nhanh tên nhân vật (Nam, Mai, Việt, Mi, Rô-bốt) & đồ vật, giữ nguyên số liệu"
            className="inline-flex cursor-pointer items-center gap-1 rounded border border-sky-300 bg-sky-50 px-1.5 py-0.5 font-bold text-sky-800 hover:bg-sky-100"
          >
            <RefreshCw size={10} /> Đổi ngữ cảnh
          </button>
        </span>
      </div>

      {/* 1 dòng ngắn Trả lời chuẩn lớp 1 */}
      <div className="flex flex-wrap items-center gap-[0.4em]">
        <Editable value={replyPrefix} onCommit={(t) => upd((x) => ({ ...x, replyPrefix: t }))} className="font-bold" />
        <span className="box !min-w-[2.5em] !h-[1.95em]">
          {show && <span className="ans">{res}</span>}
        </span>
        <Editable value={unit ? `${unit}.` : '…………'} onCommit={(t) => upd((x) => ({ ...x, unit: t.replace(/\.$/, '') }))} />
      </div>
    </div>
  )
}

function SelfEvalCard({ blockId, hiddenParts = {}, title, onTitle, lineArt, onHide, onDelete, selectableCard = false }) {
  const { isTargetSelected, selectTarget } = useC()
  const isCardSel = selectableCard && isTargetSelected?.('blockPart', blockId, 'evalCard')
  return (
    <div
      data-eval-card="selfeval"
      onMouseDown={selectableCard ? (e) => selectTarget?.(e, { targetType: 'blockPart', id: blockId, subId: 'evalCard', label: 'Khung Em tự đánh giá' }) : undefined}
      className={`foot-card group/card relative ${selectableCard ? 'sel-item' : ''} ${isCardSel ? 'is-sel' : ''}`}
    >
      {(onHide || onDelete) && (
        <div className="no-print absolute right-1.5 top-1 hidden items-center gap-0.5 rounded-lg border border-slate-200 bg-white/95 px-1 py-0.5 shadow group-hover/card:flex" style={{ fontSize: '11px' }}>
          {onHide && <button type="button" onClick={onHide} title="Ẩn khung này" aria-label="Ẩn khung Em tự đánh giá" className="tbtn !h-6 !w-6"><EyeOff size={12} /></button>}
          {onDelete && <button type="button" onClick={onDelete} title="Xóa (Delete / Backspace)" aria-label="Xóa khung Em tự đánh giá" className="tbtn !h-6 !w-6 !text-rose-600"><Trash2 size={12} /></button>}
        </div>
      )}
      <div className="font-head font-bold" style={{ color: 'var(--accent)' }}>
        <Editable value={title || 'Em tự đánh giá'} onCommit={onTitle} />
      </div>
      <div className="mt-1 flex justify-around">
        {[['happy', 'Rất thích'], ['ok', 'Bình thường'], ['sad', 'Cần cố gắng']].map(([k, l], fi) => !hiddenParts[`evalFace_${fi}`] && (
          <div
            key={k}
            onMouseDown={(e) => selectTarget?.(e, { targetType: 'blockPart', id: blockId, subId: `evalFace_${fi}`, label: `Mục đánh giá "${l}"` })}
            className={`sel-item flex flex-col items-center px-1.5 py-0.5 text-[0.72em] font-bold leading-tight ${isTargetSelected?.('blockPart', blockId, `evalFace_${fi}`) ? 'is-sel' : ''}`}
          >
            <Face kind={k} size="2.4em" lineArt={lineArt} />
            <span className="mt-0.5 text-center">{l}</span>
            <span className="box box-circle mt-0.5 !h-[1.35em] !w-[1.35em] !min-w-0" />
          </div>
        ))}
      </div>
    </div>
  )
}

function PraiseCard({ blockId, hiddenParts = {}, title, onTitle, praise, onPraise, stars, onStars, lineArt, onHide, onDelete, selectableCard = false }) {
  const { isTargetSelected, selectTarget } = useC()
  const isCardSel = selectableCard && isTargetSelected?.('blockPart', blockId, 'praiseCard')
  return (
    <div
      data-eval-card="praise"
      onMouseDown={selectableCard ? (e) => selectTarget?.(e, { targetType: 'blockPart', id: blockId, subId: 'praiseCard', label: 'Khung Lời khen thầy/cô' }) : undefined}
      className={`foot-card group/card relative ${selectableCard ? 'sel-item' : ''} ${isCardSel ? 'is-sel' : ''}`}
    >
      {(onHide || onDelete) && (
        <div className="no-print absolute right-1.5 top-1 hidden items-center gap-0.5 rounded-lg border border-slate-200 bg-white/95 px-1 py-0.5 shadow group-hover/card:flex" style={{ fontSize: '11px' }}>
          {onHide && <button type="button" onClick={onHide} title="Ẩn khung này" aria-label="Ẩn khung Lời khen" className="tbtn !h-6 !w-6"><EyeOff size={12} /></button>}
          {onDelete && <button type="button" onClick={onDelete} title="Xóa (Delete / Backspace)" aria-label="Xóa khung Lời khen" className="tbtn !h-6 !w-6 !text-rose-600"><Trash2 size={12} /></button>}
        </div>
      )}
      <div className="flex items-center justify-between gap-2">
        <span className="font-head font-bold" style={{ color: 'var(--accent)' }}>
          <Editable value={title || 'Lời khen của thầy/cô'} onCommit={onTitle} />
        </span>
        {!hiddenParts.praiseStars && (
          <span
            onMouseDown={(e) => selectTarget?.(e, { targetType: 'blockPart', id: blockId, subId: 'praiseStars', label: 'Dãy ngôi sao khen thưởng' })}
            className={`sel-item inline-flex flex-none px-0.5 ${isTargetSelected?.('blockPart', blockId, 'praiseStars') ? 'is-sel' : ''}`}
          >
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} type="button" aria-label={`${n} sao`} className="cursor-pointer" onClick={() => onStars(stars === n ? 0 : n)}>
                <Icon name="star" size="1.55em" lineArt={lineArt} className={n <= (stars || 0) ? '' : 'star-off'} />
              </button>
            ))}
          </span>
        )}
      </div>
      <div className="min-h-[3.2em]">
        <Editable value={praise || ''} multiline onCommit={onPraise} placeholder="………………………………………………………………………………………………………" />
      </div>
    </div>
  )
}

function FooterBlock({ b, upd, lineArt, onDeleteBlock }) {
  const showEval = b.showEval !== false
  const showPraise = b.showPraise !== false
  const cols = showEval && showPraise ? '1fr 1.25fr' : '1fr'
  const removePart = (part) => {
    const nextEval = part === 'eval' ? false : showEval
    const nextPraise = part === 'praise' ? false : showPraise
    if (!nextEval && !nextPraise) onDeleteBlock()
    else upd((x) => ({ ...x, showEval: nextEval, showPraise: nextPraise }))
  }
  return (
    <div>
      {(!showEval || !showPraise) && (
        <div className="no-print mb-1 flex items-center gap-1.5" style={{ fontSize: '11px' }}>
          {!showEval && (
            <button type="button" onClick={() => upd((x) => ({ ...x, showEval: true }))}
              className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-0.5 font-bold text-slate-600 hover:bg-amber-50">
              <Eye size={12} /> Hiện “Em tự đánh giá”
            </button>
          )}
          {!showPraise && (
            <button type="button" onClick={() => upd((x) => ({ ...x, showPraise: true }))}
              className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-0.5 font-bold text-slate-600 hover:bg-amber-50">
              <Eye size={12} /> Hiện “Lời khen của thầy/cô”
            </button>
          )}
        </div>
      )}
      <div className="grid gap-[0.8em]" style={{ gridTemplateColumns: cols }}>
        {showEval && (
          <SelfEvalCard
            blockId={b.id}
            hiddenParts={b.hiddenParts}
            selectableCard
            title={b.evalTitle}
            onTitle={(t) => upd((x) => ({ ...x, evalTitle: t }))}
            lineArt={lineArt}
            onHide={() => upd((x) => ({ ...x, showEval: false }))}
            onDelete={() => removePart('eval')}
          />
        )}
        {showPraise && (
          <PraiseCard
            blockId={b.id}
            hiddenParts={b.hiddenParts}
            selectableCard
            title={b.praiseTitle}
            onTitle={(t) => upd((x) => ({ ...x, praiseTitle: t }))}
            praise={b.praise}
            onPraise={(v) => upd((x) => ({ ...x, praise: v }))}
            stars={b.stars}
            onStars={(n) => upd((x) => ({ ...x, stars: n }))}
            lineArt={lineArt}
            onHide={() => upd((x) => ({ ...x, showPraise: false }))}
            onDelete={() => removePart('praise')}
          />
        )}
      </div>
    </div>
  )
}

/* ---------- Khung bài tập + thanh công cụ nổi + menu AI nhanh ---------- */
export const BLOCK_TITLES = {
  fill: 'Điền số', vertical: 'Đặt tính', compare: 'So sánh', truefalse: 'Đúng / Sai',
  match: 'Nối hình', word: 'Toán lời văn 5 ô', chain: 'Đoàn tàu / Con sâu', maze: 'Mê cung toán',
  colorby: 'Tô màu kết quả', spotfix: 'Sửa lỗi Rô-bốt', measure: 'Đo lường', mcq: 'Trắc nghiệm',
  mathHouse: 'Ngôi nhà tách – gộp', mathFlower: 'Bông hoa phép tính', addPyramid: 'Tháp cộng 3 tầng',
  balanceCompare: 'Cân so sánh > < =', pictoChart: 'Biểu đồ tranh', probabilityBox: 'Xác suất vui',
  geoClockCard: 'Gấp khúc & Đồng hồ',
  g1ExploreModel: 'Khám phá · Quan sát mẫu',
  g1TraceNum: 'Tập viết số 0–10 & dấu',
  g1SplitMerge: 'Tách – gộp số (Mấy và mấy)',
  g1CountVisual: 'Đếm hình trực quan',
  g1Table100: 'Bảng số từ 1 đến 100',
  g1PlaceValue: 'Bảng Chục – Đơn vị',
  g1VertNoCarry: 'Đặt tính không nhớ PV 100',
  g1Word5Box: 'Lời văn 5 ô phép tính',
  g1Shapes: 'Hình phẳng & Hình khối',
  g1RulerCm: 'Thước đo cm (0–15 cm)',
  g1ClockHour: 'Đồng hồ giờ đúng',
  g1CalendarWeek: 'Tờ lịch & 7 ngày trong tuần',
  g1VisualCompare: 'So sánh trực quan > < =',
  g1NumberTrain: 'Đoàn tàu số liên tiếp',
  g1CircleMaxMin: 'Khoanh số lớn nhất / bé nhất',
  g1BoardGame: 'Bàn cờ Cầu thang – Cầu trượt',
  g1CompositeShapes: 'Đếm hình ghép (Nhà/Tàu/Rô-bốt)',
  selfeval: 'Em tự đánh giá', praise: 'Lời khen thầy/cô', footer: 'Chân trang đánh giá',
}

export const isEvalBlock = (type) => type === 'selfeval' || type === 'praise' || type === 'footer'

export function BlockShell({ b, index, exerciseNo, total, freeform = false }) {
  const c = useC()
  const [drag, setDrag] = useState(false)
  const [over, setOver] = useState(false)
  const sectionRef = useRef(null)
  const upd = (fn, key) => c.ub(b.id, fn, key)
  const setItem = (i, p) => upd((x) => ({ ...x, items: x.items.map((o, j) => (j === i ? { ...o, ...p } : o)) }))

  const startFlowResize = (dir) => (e) => {
    e.stopPropagation(); e.preventDefault()
    const el = sectionRef.current
    if (!el || b.box?.locked) return
    const parentW = el.parentElement?.getBoundingClientRect().width / (c.zoom || 1) || 680
    const origW = el.getBoundingClientRect().width / (c.zoom || 1)
    const origFont = Number(b.style?.fontSize) || Number(c.fontPt) || 15
    const sx = e.clientX, sy = e.clientY
    const isCorner = dir.length === 2
    let moved = false
    const onMove = (ev) => {
      if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 2) moved = true
      const dx = (ev.clientX - sx) / (c.zoom || 1)
      const dy = (ev.clientY - sy) / (c.zoom || 1)
      const deltaW = dir.includes('w') ? -dx : dir.includes('e') ? dx : 0
      const deltaH = dir.includes('n') ? -dy : dir.includes('s') ? dy : 0
      const nextW = Math.max(parentW * 0.45, Math.min(parentW, origW + deltaW))
      const flowWidth = Math.max(45, Math.min(100, Math.round((nextW / parentW) * 100)))

      let nextFont = null
      if (isCorner) {
        // Khi kéo 4 góc: co giãn đồng đều cả khung và cỡ chữ (kể cả khi khung đã 100% rộng vẫn kéo lên/xuống để phóng to chữ)
        const scaleFactor = (origW + deltaW + deltaH * 0.65) / Math.max(120, origW)
        nextFont = clampBlockFont(origFont * Math.max(0.45, scaleFactor))
      } else if (nextW < origW * 0.72) {
        const ratio = nextW / (origW * 0.72)
        nextFont = clampBlockFont(origFont * ratio)
      }

      upd(
        (x) => ({
          ...x,
          flowWidth,
          ...(nextFont != null ? { style: { ...(x.style || {}), fontSize: nextFont } } : {}),
        }),
        'flow_resize',
      )
    }
    const onUp = () => {
      if (moved) markJustDragged()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
  }

  const evalType = isEvalBlock(b.type)

  const body = {
    fill: <FillBlock b={b} setItem={setItem} />,
    vertical: <VerticalBlock b={b} setItem={setItem} />,
    compare: <CompareBlock b={b} setItem={setItem} />,
    truefalse: <TrueFalseBlock b={b} setItem={setItem} />,
    match: <MatchBlock b={b} upd={upd} />,
    word: <WordBlock b={b} upd={upd} />,
    chain: <ChainBlock b={b} upd={upd} show={c.show} lineArt={c.lineArt} isTargetSelected={c.isTargetSelected} selectTarget={c.selectTarget} />,
    maze: <MazeBlock b={b} upd={upd} show={c.show} lineArt={c.lineArt} isTargetSelected={c.isTargetSelected} selectTarget={c.selectTarget} />,
    colorby: <ColorByBlock b={b} upd={upd} show={c.show} zoom={c.zoom} moveMode={c.moveMode} isTargetSelected={c.isTargetSelected} selectTarget={c.selectTarget} />,
    spotfix: <SpotFixBlock b={b} upd={upd} show={c.show} zoom={c.zoom} moveMode={c.moveMode} isTargetSelected={c.isTargetSelected} selectTarget={c.selectTarget} />,
    measure: <MeasureBlock b={b} upd={upd} show={c.show} lineArt={c.lineArt} zoom={c.zoom} moveMode={c.moveMode} isTargetSelected={c.isTargetSelected} selectTarget={c.selectTarget} />,
    mcq: <McqBlock b={b} upd={upd} show={c.show} lineArt={c.lineArt} zoom={c.zoom} moveMode={c.moveMode} isTargetSelected={c.isTargetSelected} selectTarget={c.selectTarget} />,
    mathHouse: <MathHouseBlock b={b} upd={upd} show={c.show} lineArt={c.lineArt} isTargetSelected={c.isTargetSelected} selectTarget={c.selectTarget} />,
    mathFlower: <MathFlowerBlock b={b} upd={upd} show={c.show} lineArt={c.lineArt} isTargetSelected={c.isTargetSelected} selectTarget={c.selectTarget} />,
    addPyramid: <AddPyramidBlock b={b} upd={upd} show={c.show} lineArt={c.lineArt} isTargetSelected={c.isTargetSelected} selectTarget={c.selectTarget} />,
    balanceCompare: <BalanceCompareBlock b={b} upd={upd} show={c.show} lineArt={c.lineArt} isTargetSelected={c.isTargetSelected} selectTarget={c.selectTarget} />,
    pictoChart: <PictoChartBlock b={b} upd={upd} show={c.show} lineArt={c.lineArt} isTargetSelected={c.isTargetSelected} selectTarget={c.selectTarget} />,
    probabilityBox: <ProbabilityBoxBlock b={b} upd={upd} show={c.show} lineArt={c.lineArt} isTargetSelected={c.isTargetSelected} selectTarget={c.selectTarget} />,
    geoClockCard: <GeoClockCardBlock b={b} upd={upd} show={c.show} lineArt={c.lineArt} />,
    g1ExploreModel: <G1ExploreModelBlock b={b} upd={upd} ctx={c} />,
    g1TraceNum: <G1TraceNumBlock b={b} upd={upd} ctx={c} />,
    g1SplitMerge: <G1SplitMergeBlock b={b} upd={upd} ctx={c} />,
    g1CountVisual: <G1CountVisualBlock b={b} upd={upd} ctx={c} />,
    g1Table100: <G1Table100Block b={b} upd={upd} ctx={c} />,
    g1PlaceValue: <G1PlaceValueBlock b={b} upd={upd} ctx={c} />,
    g1VertNoCarry: <G1VertNoCarryBlock b={b} upd={upd} ctx={c} />,
    g1Word5Box: <G1Word5BoxBlock b={b} upd={upd} ctx={c} />,
    g1Shapes: <G1ShapesBlock b={b} upd={upd} ctx={c} />,
    g1RulerCm: <G1RulerCmBlock b={b} upd={upd} ctx={c} />,
    g1ClockHour: <G1ClockHourBlock b={b} upd={upd} ctx={c} />,
    g1CalendarWeek: <G1CalendarWeekBlock b={b} upd={upd} ctx={c} />,
    g1VisualCompare: <G1VisualCompareBlock b={b} upd={upd} ctx={c} />,
    g1NumberTrain: <G1NumberTrainBlock b={b} upd={upd} ctx={c} />,
    g1CircleMaxMin: <G1CircleMaxMinBlock b={b} upd={upd} ctx={c} />,
    g1BoardGame: <G1BoardGameBlock b={b} upd={upd} ctx={c} />,
    g1CompositeShapes: <G1CompositeShapesBlock b={b} upd={upd} ctx={c} />,
    selfeval: <SelfEvalCard blockId={b.id} hiddenParts={b.hiddenParts} title={b.prompt} onTitle={(t) => upd((x) => ({ ...x, prompt: t }))} lineArt={c.lineArt} />,
    praise: <PraiseCard blockId={b.id} hiddenParts={b.hiddenParts} title={b.prompt} onTitle={(t) => upd((x) => ({ ...x, prompt: t }))} praise={b.praise} onPraise={(v) => upd((x) => ({ ...x, praise: v }))} stars={b.stars} onStars={(n) => upd((x) => ({ ...x, stars: n }))} lineArt={c.lineArt} />,
    footer: <FooterBlock b={b} upd={upd} lineArt={c.lineArt} onDeleteBlock={() => c.del(b.id)} />,
  }[b.type]

  const isWord = b.type === 'word'
  const canAddItem = ['fill', 'vertical', 'compare', 'truefalse', 'match', 'colorby', 'spotfix', 'chain'].includes(b.type)
  const st = b.style || {}
  const selected = c.selectedIds ? c.selectedIds.has(b.id) : c.selectedId === b.id

  const customStyle = {
    fontFamily: st.fontFamily || undefined,
    fontSize: st.fontSize ? `${st.fontSize}pt` : undefined,
    color: st.color || undefined,
    fontWeight: st.bold ? 700 : undefined,
    fontStyle: st.italic ? 'italic' : undefined,
    textDecoration: st.underline ? 'underline' : undefined,
    textAlign: st.align || undefined,
    lineHeight: st.lineHeight || undefined,
    backgroundColor: st.bg || undefined,
    borderColor: st.borderColor || undefined,
    borderStyle: st.borderStyle || undefined,
    borderWidth: st.borderColor ? (st.borderWidth ?? 2) : undefined,
    borderRadius: st.radius != null ? `${st.radius}px` : undefined,
    opacity: st.opacity != null ? st.opacity : undefined,
    width: !freeform && b.flowWidth && b.flowWidth < 100 ? `${b.flowWidth}%` : undefined,
    columnSpan: evalType ? 'all' : undefined,
  }

  if (b.hidden) {
    return (
      <div className="no-print flex items-center justify-between rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-500" style={{ columnSpan: 'all' }}>
        <span>Đang ẩn: {BLOCK_TITLES[b.type] || b.prompt} (không hiện khi in)</span>
        <div className="flex items-center gap-1">
          <button type="button" onClick={() => upd((x) => ({ ...x, hidden: false }))}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1 text-slate-700 hover:bg-amber-50">
            <Eye size={13} /> Hiện lại
          </button>
          <button type="button" onClick={() => c.del(b.id)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-rose-200 bg-white px-2 py-1 text-rose-600 hover:bg-rose-50">
            <Trash2 size={13} /> Xóa
          </button>
        </div>
      </div>
    )
  }

  return (
    <section
      ref={sectionRef}
      data-block-id={b.id}
      onMouseDown={(e) => {
        e.stopPropagation()
        if (!e.target.isContentEditable && !e.target.closest('input, textarea, select, [contenteditable="true"], .is-editing')) {
          if (document.activeElement instanceof HTMLElement && document.activeElement !== document.body) {
            document.activeElement.blur()
          }
        }
        c.onSelect?.(b.id, 'block', { additive: e.shiftKey || e.ctrlKey || e.metaKey })
      }}
      className={`block-shell group flex-none ${over ? 'drop-over' : ''} ${selected && !freeform ? 'is-selected' : ''} ${freeform ? 'h-full !mb-0' : ''}`}
      style={customStyle}
      draggable={!freeform && drag}
      onDragStart={(e) => { if (freeform) return; e.dataTransfer.setData('text/plain', b.id); c.dragId.current = b.id }}
      onDragEnd={() => setDrag(false)}
      onDragOver={(e) => { if (freeform) return; e.preventDefault(); setOver(true) }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => { if (freeform) return; e.preventDefault(); setOver(false); setDrag(false); c.reorder(c.dragId.current, b.id) }}
    >
      <div data-html2canvas-ignore="true" data-export-ignore="true" className="block-tools no-print print:hidden" style={{ fontSize: '12px' }}>
        <span className="tool-label">{BLOCK_TITLES[b.type] || b.type}</span>
        {!freeform && (
          <>
            <button type="button" className="tbtn cursor-grab" aria-label="Kéo để đổi thứ tự" title="Kéo - thả" onMouseDown={() => setDrag(true)} onMouseUp={() => setDrag(false)}><GripVertical size={14} /></button>
            <button type="button" className="tbtn" aria-label="Chuyển lên" title="Lên" disabled={index === 0} onClick={() => c.move(b.id, -1)}><ArrowUp size={14} /></button>
            <button type="button" className="tbtn" aria-label="Chuyển xuống" title="Xuống" disabled={index === total - 1} onClick={() => c.move(b.id, 1)}><ArrowDown size={14} /></button>
          </>
        )}
        {isWord ? (
          <>
            <span className="tool-label">Dòng</span>
            <button type="button" className="tbtn" aria-label="Bớt dòng" onClick={() => upd((x) => ({ ...x, lines: Math.max(1, (x.lines || 4) - 1) }), 'lines')}><Minus size={14} /></button>
            <span className="min-w-[1.2em] text-center font-bold">{b.lines || 4}</span>
            <button type="button" className="tbtn" aria-label="Thêm dòng" onClick={() => upd((x) => ({ ...x, lines: Math.min(12, (x.lines || 4) + 1) }), 'lines')}><Plus size={14} /></button>
          </>
        ) : canAddItem ? (
          <>
            <button type="button" className="tbtn" aria-label="Bớt một câu" title="Bớt câu" onClick={() => c.removeItem(b.id)}><Minus size={14} /></button>
            <span className="tool-label">câu</span>
            <button type="button" className="tbtn" aria-label="Thêm một câu" title="Thêm câu" onClick={() => c.addItem(b.id)}><Plus size={14} /></button>
          </>
        ) : null}

        <button type="button" className="tbtn" title="Ẩn khối này (có thể hiện lại)" aria-label="Ẩn khối" onClick={() => upd((x) => ({ ...x, hidden: true }))}>
          <EyeOff size={13} />
        </button>

        <button type="button" className="tbtn" aria-label="Nhân bản" title="Nhân bản (Ctrl+D)" onClick={() => c.dup(b.id)}><Copy size={14} /></button>
        <button type="button" className="tbtn !text-rose-600" aria-label="Xóa (Delete / Backspace)" title="Xóa (Delete / Backspace)" onClick={() => c.del(b.id)}><Trash2 size={14} /></button>
      </div>

      {/* Điểm kéo đổi kích thước ngay trong chế độ Xếp gọn (ẩn hoàn toàn khi in / chụp PNG) */}
      {selected && !freeform && !b.box?.locked && (
        <div data-html2canvas-ignore="true" className="no-print print:hidden pointer-events-none absolute inset-0">
          {FLOW_HANDLES.map((h) => (
            <span
              key={h.id}
              data-handle={h.id}
              onMouseDown={(e) => e.stopPropagation()}
              onClick={(e) => e.stopPropagation()}
              onPointerDown={startFlowResize(h.id)}
              className={`pointer-events-auto absolute z-40 h-2.5 w-2.5 rounded-full border-[1.5px] border-blue-600 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.28)] transition-transform hover:scale-125 ${h.cls}`}
            />
          ))}
        </div>
      )}

      {evalType ? (
        body
      ) : (
        <div className="flex items-start gap-[0.6em]">
          {!b.hiddenParts?.badge && (
            <span
              onMouseDown={(e) => c.selectTarget?.(e, { targetType: 'blockPart', id: b.id, subId: 'badge', label: 'Số thứ tự bài' })}
              className={`badge sel-item cursor-pointer ${c.isTargetSelected?.('blockPart', b.id, 'badge') ? 'is-sel' : ''}`}
            >
              {exerciseNo ?? index + 1}
            </span>
          )}
          <div className="min-w-0 flex-1">
            {(!b.hiddenParts?.prompt || (!b.hiddenParts?.icon && b.icon)) && (
              <div className="mb-[0.45em] flex items-center gap-[0.5em] font-head font-bold" style={{ color: st.color || 'var(--accent)' }}>
                {!b.hiddenParts?.prompt && (
                  <span
                    onMouseDown={(e) => c.selectTarget?.(e, { targetType: 'blockPart', id: b.id, subId: 'prompt', label: 'Đề bài' })}
                    className={`sel-item px-0.5 ${c.isTargetSelected?.('blockPart', b.id, 'prompt') ? 'is-sel' : ''}`}
                  >
                    <Editable value={b.prompt} onCommit={(t) => upd((x) => ({ ...x, prompt: t }))} />
                  </span>
                )}
                {!b.hiddenParts?.icon && (
                  <span
                    onMouseDown={(e) => c.selectTarget?.(e, { targetType: 'blockPart', id: b.id, subId: 'icon', label: 'Biểu tượng đề bài' })}
                    className={`sel-item inline-flex ${c.isTargetSelected?.('blockPart', b.id, 'icon') ? 'is-sel' : ''}`}
                  >
                    <IconSlot name={b.icon} onChange={(icon) => upd((x) => ({ ...x, icon }))} size="2em" />
                  </span>
                )}
              </div>
            )}
            {body}
          </div>
        </div>
      )}
    </section>
  )
}
