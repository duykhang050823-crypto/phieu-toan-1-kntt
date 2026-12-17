import React from 'react'
import Editable from './Editable'
import Movable from './Movable'
import { Icon } from './icons'
import { calcVertical, evalExpr } from '../lib/math'

/* ============================================================
   1. CHUỖI PHÉP TÍNH (Chain Calculation: tàu hỏa / lá sen / hạt mầm)
   ============================================================ */
const CHAIN_STYLES = [
  ['train', 'Toa tàu'],
  ['caterpillar', 'Con sâu'],
  ['lotus', 'Lá sen'],
  ['sprout', 'Hạt mầm'],
]

export function ChainBlock({ b, upd, show, lineArt, isTargetSelected, selectTarget }) {
  const style = b.style || 'train'
  const vals = [evalExpr(b.start)]
  for (const st of b.steps || []) {
    const prev = vals[vals.length - 1]
    vals.push(prev != null ? evalExpr(`${prev} ${st.op}`) : null)
  }

  const renderNode = (content, idx) => {
    if (style === 'caterpillar') {
      return (
        <div className="relative flex flex-col items-center">
          {idx === 0 && (
            <div className="mb-0.5 flex gap-2">
              <span className="inline-block h-2 w-0.5 -rotate-12 bg-emerald-800" />
              <span className="inline-block h-2 w-0.5 rotate-12 bg-emerald-800" />
            </div>
          )}
          <div className="flex items-center justify-center rounded-full border-2 font-head font-extrabold"
            style={{
              width: '3.1em', height: '3.1em',
              borderColor: lineArt ? '#111' : idx === 0 ? '#15803d' : '#16a34a',
              background: lineArt ? '#fff' : idx === 0 ? '#86efac' : idx % 2 === 1 ? '#dcfce7' : '#fef9c3',
            }}>
            {content}
          </div>
          <div className="mt-0.5 flex gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-800" />
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-800" />
          </div>
        </div>
      )
    }
    if (style === 'lotus') {
      return (
        <div className="relative flex items-center justify-center" style={{ width: '4.4em', height: '3.2em' }}>
          <svg viewBox="0 0 90 64" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <path d="M45 6C16 6 4 20 4 36s16 24 41 24 41-10 41-24c0-11-9-22-26-28L45 26z"
              fill={lineArt ? '#fff' : '#bbf7d0'} stroke={lineArt ? '#111' : '#15803d'} strokeWidth="2.5" />
          </svg>
          <span className="relative z-10 mt-1 font-head font-extrabold">{content}</span>
        </div>
      )
    }
    if (style === 'sprout') {
      return (
        <div className="relative flex flex-col items-center">
          <div className="mb-0.5 text-[0.75em]">
            {idx === 0 ? <Icon name="carrot" size="1.4em" lineArt={lineArt} /> : <Icon name="leaf" size="1.4em" lineArt={lineArt} />}
          </div>
          <div className="flex items-center justify-center rounded-full border-2 font-head font-extrabold"
            style={{ width: '3.2em', height: '2.5em', borderColor: lineArt ? '#111' : '#15803d', background: lineArt ? '#fff' : '#ecfccb' }}>
            {content}
          </div>
        </div>
      )
    }
    // train
    return (
      <div className="relative flex flex-col items-center">
        <div className="flex items-center justify-center rounded-xl border-2 font-head font-extrabold"
          style={{
            width: '3.8em', height: '2.6em',
            borderColor: lineArt ? '#111' : idx === 0 ? '#b91c1c' : '#0369a1',
            background: lineArt ? '#fff' : idx === 0 ? '#fee2e2' : '#e0f2fe',
          }}>
          {content}
        </div>
        <div className="mt-0.5 flex gap-[1.1em]">
          <span className="inline-block rounded-full border-2 border-slate-700 bg-slate-200" style={{ width: '0.65em', height: '0.65em' }} />
          <span className="inline-block rounded-full border-2 border-slate-700 bg-slate-200" style={{ width: '0.65em', height: '0.65em' }} />
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="no-print mb-1.5 flex items-center gap-1" style={{ fontSize: '12px' }}>
        <span className="font-bold text-slate-500">Hình dạng:</span>
        {CHAIN_STYLES.map(([k, l]) => (
          <button key={k} type="button" onClick={() => upd((x) => ({ ...x, style: k }))}
            className={`cursor-pointer rounded-md border px-2 py-0.5 font-bold ${style === k ? 'border-amber-500 bg-amber-100 text-amber-900' : 'border-slate-200 bg-white text-slate-600'}`}>
            {l}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-y-2">
        {!b.hiddenParts?.chainIcon && style === 'train' && (
          <span
            onMouseDown={(e) => selectTarget?.(e, { targetType: 'blockPart', id: b.id, subId: 'chainIcon', label: 'Hình đầu tàu' })}
            className={`sel-item mr-1 inline-flex ${isTargetSelected?.('blockPart', b.id, 'chainIcon') ? 'is-sel' : ''}`}
          >
            <Icon name="train" size="2.8em" lineArt={lineArt} />
          </span>
        )}
        {!b.hiddenParts?.chainIcon && style === 'lotus' && (
          <span
            onMouseDown={(e) => selectTarget?.(e, { targetType: 'blockPart', id: b.id, subId: 'chainIcon', label: 'Hình chú ếch' })}
            className={`sel-item mr-1 inline-flex ${isTargetSelected?.('blockPart', b.id, 'chainIcon') ? 'is-sel' : ''}`}
          >
            <Icon name="frog" size="2.4em" lineArt={lineArt} />
          </span>
        )}
        {renderNode(<Editable value={String(b.start)} onCommit={(t) => upd((x) => ({ ...x, start: t }))} />, 0)}
        {(b.steps || []).map((st, i) => (
          <div
            key={i}
            data-sub-item={`${b.id}:${i}`}
            onMouseDown={(e) => selectTarget?.(e, { targetType: 'subItem', id: b.id, subId: i, label: `Bước tính #${i + 1}` })}
            className={`sel-item inline-flex items-center px-0.5 ${isTargetSelected?.('subItem', b.id, i) ? 'is-sel' : ''}`}
          >
            <div className="mx-1 flex flex-col items-center">
              <span className="font-head text-[0.88em] font-extrabold" style={{ color: 'var(--accent)' }}>
                <Editable value={st.op} onCommit={(t) => upd((x) => ({ ...x, steps: x.steps.map((s, j) => (j === i ? { ...s, op: t } : s)) }))} />
              </span>
              <svg width="2.6em" height="0.9em" viewBox="0 0 46 14" aria-hidden="true">
                <path d="M2 7h36M32 2l7 5-7 5" fill="none" stroke="#334155" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            {renderNode(show ? <span className="ans">{vals[i + 1] ?? '?'}</span> : <span className="text-slate-400">?</span>, i + 1)}
          </div>
        ))}
      </div>
    </div>
  )
}

/* ============================================================
   2. MÊ CUNG TÌM ĐƯỜNG (Math Maze 3x3 hoặc 4x4)
   ============================================================ */
const MAZE_THEMES = {
  bee: { start: 'bee', end: 'flower', label: 'Ong → Hoa' },
  rabbit: { start: 'rabbit', end: 'carrot', label: 'Thỏ → Cà rốt' },
  mouse: { start: 'mouse', end: 'cheese', label: 'Chuột → Pho mát' },
  seahorse: { start: 'seahorse', end: 'starfish', label: 'Cá ngựa → Sao biển' },
}

export function MazeBlock({ b, upd, show, lineArt, isTargetSelected, selectTarget }) {
  const size = b.size === 4 ? 4 : 3
  const mt = MAZE_THEMES[b.mazeTheme] || MAZE_THEMES.mouse
  const cells = b.cells || []
  const path = b.path || []

  const setSize = (n) => {
    if (n === size) return
    const next = Array.from({ length: n * n }, (_, i) => cells[i] || String((i + 1) * 5))
    const nextPath = n === 4 ? [0, 1, 5, 6, 10, 14, 15] : [0, 3, 4, 7, 8]
    upd((x) => ({ ...x, size: n, cells: next, path: nextPath }))
  }

  const togglePath = (idx) => {
    if (!show) return
    upd((x) => {
      const has = (x.path || []).includes(idx)
      return { ...x, path: has ? x.path.filter((i) => i !== idx) : [...(x.path || []), idx] }
    })
  }

  return (
    <div>
      <div className="no-print mb-1.5 flex flex-wrap items-center gap-1" style={{ fontSize: '12px' }}>
        <span className="font-bold text-slate-500">Nhân vật:</span>
        {Object.entries(MAZE_THEMES).map(([k, v]) => (
          <button key={k} type="button" onClick={() => upd((x) => ({ ...x, mazeTheme: k }))}
            className={`cursor-pointer rounded-md border px-2 py-0.5 font-bold ${b.mazeTheme === k ? 'border-amber-500 bg-amber-100 text-amber-900' : 'border-slate-200 bg-white text-slate-600'}`}>
            {v.label}
          </button>
        ))}
        <span className="ml-2 font-bold text-slate-500">Lưới:</span>
        {[3, 4].map((n) => (
          <button key={n} type="button" onClick={() => setSize(n)}
            className={`cursor-pointer rounded-md border px-2 py-0.5 font-bold ${size === n ? 'border-amber-500 bg-amber-100 text-amber-900' : 'border-slate-200 bg-white text-slate-600'}`}>
            {n}×{n}
          </button>
        ))}
        {show && <span className="ml-1 text-rose-600">(Bấm vào ô để chọn đường đi đáp án)</span>}
      </div>
      <div className="flex items-center gap-[0.8em]">
        {!b.hiddenParts?.mazeStart && (
          <div
            onMouseDown={(e) => selectTarget?.(e, { targetType: 'blockPart', id: b.id, subId: 'mazeStart', label: 'Hình bắt đầu mê cung' })}
            className={`sel-item flex flex-col items-center p-1 ${isTargetSelected?.('blockPart', b.id, 'mazeStart') ? 'is-sel' : ''}`}
          >
            <Icon name={mt.start} size="2.8em" lineArt={lineArt} />
            <span className="text-[0.68em] font-bold text-slate-500">Bắt đầu</span>
          </div>
        )}
        <div className="grid gap-[0.3em]" style={{ gridTemplateColumns: `repeat(${size}, minmax(3.2em, 4.2em))` }}>
          {Array.from({ length: size * size }).map((_, i) => {
            const onPath = show && path.includes(i)
            return (
              <div
                key={i}
                onMouseDown={(e) => selectTarget?.(e, { targetType: 'subItem', id: b.id, subId: i, label: `Ô mê cung #${i + 1}` })}
                onClick={() => togglePath(i)}
                className={`sel-item flex items-center justify-center rounded-xl border-2 font-head font-extrabold ${show ? 'cursor-pointer' : ''} ${isTargetSelected?.('subItem', b.id, i) ? 'is-sel' : ''}`}
                style={{
                  height: '2.5em',
                  borderColor: onPath ? '#e11d48' : '#334155',
                  background: onPath ? '#ffe4e6' : lineArt ? '#fff' : i === 0 || i === size * size - 1 ? 'var(--soft)' : '#fff',
                }}
              >
                <Editable
                  value={cells[i] ?? ''}
                  onCommit={(t) => upd((x) => ({ ...x, cells: Array.from({ length: size * size }, (__, j) => (j === i ? t : (x.cells[j] ?? ''))) }))}
                />
              </div>
            )
          })}
        </div>
        {!b.hiddenParts?.mazeEnd && (
          <div
            onMouseDown={(e) => selectTarget?.(e, { targetType: 'blockPart', id: b.id, subId: 'mazeEnd', label: 'Hình đích mê cung' })}
            className={`sel-item flex flex-col items-center p-1 ${isTargetSelected?.('blockPart', b.id, 'mazeEnd') ? 'is-sel' : ''}`}
          >
            <Icon name={mt.end} size="2.8em" lineArt={lineArt} />
            <span className="text-[0.68em] font-bold text-slate-500">Đích</span>
          </div>
        )}
      </div>
    </div>
  )
}

/* ============================================================
   3. TÔ MÀU THEO KẾT QUẢ (Color by Number)
   ============================================================ */
const COLOR_SHAPES = [
  ['apple', 'Quả táo'],
  ['flower', 'Bông hoa'],
  ['butterfly', 'Con bướm'],
  ['rocket', 'Tên lửa'],
  ['kite', 'Cánh diều'],
  ['ball', 'Quả bóng'],
]

function ColorShapeSvg({ shape, fill }) {
  const stroke = '#1f2937'
  if (shape === 'butterfly') {
    return (
      <svg viewBox="0 0 100 96" className="h-full w-full" aria-hidden="true">
        <ellipse cx="30" cy="36" rx="22" ry="18" fill={fill} stroke={stroke} strokeWidth="2.2" transform="rotate(-18 30 36)" />
        <ellipse cx="70" cy="36" rx="22" ry="18" fill={fill} stroke={stroke} strokeWidth="2.2" transform="rotate(18 70 36)" />
        <ellipse cx="34" cy="64" rx="16" ry="13" fill={fill} stroke={stroke} strokeWidth="2.2" transform="rotate(16 34 64)" />
        <ellipse cx="66" cy="64" rx="16" ry="13" fill={fill} stroke={stroke} strokeWidth="2.2" transform="rotate(-16 66 64)" />
        <rect x="46" y="24" width="8" height="48" rx="4" fill="#fff" stroke={stroke} strokeWidth="2" />
      </svg>
    )
  }
  if (shape === 'rocket') {
    return (
      <svg viewBox="0 0 100 96" className="h-full w-full" aria-hidden="true">
        <path d="M50 8c18 14 24 34 24 58H26c0-24 6-44 24-58z" fill={fill} stroke={stroke} strokeWidth="2.4" />
        <path d="M26 48l-14 16h14M74 48l14 16H74" fill={fill} stroke={stroke} strokeWidth="2.2" />
        <path d="M40 66c4 14 10 22 10 22s6-8 10-22z" fill="#fff" stroke={stroke} strokeWidth="2" />
      </svg>
    )
  }
  if (shape === 'flower') {
    return (
      <svg viewBox="0 0 100 96" className="h-full w-full" aria-hidden="true">
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <circle key={a} cx={50 + 22 * Math.cos((a * Math.PI) / 180)} cy={48 + 22 * Math.sin((a * Math.PI) / 180)} r="16" fill={fill} stroke={stroke} strokeWidth="2.2" />
        ))}
        <circle cx="50" cy="48" r="24" fill="#fff" stroke={stroke} strokeWidth="2.2" />
      </svg>
    )
  }
  if (shape === 'kite') {
    return (
      <svg viewBox="0 0 100 96" className="h-full w-full" aria-hidden="true">
        <polygon points="50,6 88,42 50,82 12,42" fill={fill} stroke={stroke} strokeWidth="2.4" />
        <path d="M50 82c-6 5 8 8 0 13" fill="none" stroke={stroke} strokeWidth="2.2" />
      </svg>
    )
  }
  if (shape === 'ball') {
    return (
      <svg viewBox="0 0 100 96" className="h-full w-full" aria-hidden="true">
        <circle cx="50" cy="48" r="40" fill={fill} stroke={stroke} strokeWidth="2.4" />
        <path d="M16 32c22 10 46 10 68 0M16 64c22-10 46-10 68 0" fill="none" stroke={stroke} strokeWidth="1.6" opacity=".45" />
      </svg>
    )
  }
  // apple
  return (
    <svg viewBox="0 0 100 96" className="h-full w-full" aria-hidden="true">
      <path d="M50 24c-14-10-38-3-38 24 0 23 16 42 38 36 22 6 38-13 38-36 0-27-24-34-38-24z" fill={fill} stroke={stroke} strokeWidth="2.4" />
      <path d="M50 24c0-7 2-12 6-16" fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
      <path d="M53 16c8-8 19-5 19-5-2 8-11 12-19 5z" fill="#fff" stroke={stroke} strokeWidth="2" />
    </svg>
  )
}

export function ColorByBlock({ b, upd, show, zoom, moveMode, isTargetSelected, selectTarget }) {
  const shape = b.shape || 'apple'
  const threshold = Number(b.threshold) || 15
  return (
    <div>
      <div className="no-print mb-1.5 flex flex-wrap items-center gap-1" style={{ fontSize: '12px' }}>
        <span className="font-bold text-slate-500">Hình tô:</span>
        {COLOR_SHAPES.map(([k, l]) => (
          <button key={k} type="button" onClick={() => upd((x) => ({ ...x, shape: k }))}
            className={`cursor-pointer rounded-md border px-2 py-0.5 font-bold ${shape === k ? 'border-amber-500 bg-amber-100 text-amber-900' : 'border-slate-200 bg-white text-slate-600'}`}>
            {l}
          </button>
        ))}
      </div>
      <div className="mb-[0.45em] text-[0.88em] font-semibold text-slate-700">
        Tô màu <span className="font-extrabold text-rose-600"><Editable value={b.hiColor || 'đỏ'} onCommit={(t) => upd((x) => ({ ...x, hiColor: t }))} /></span> vào hình có kết quả <b>lớn hơn</b>{' '}
        <Editable value={String(b.threshold ?? 15)} onCommit={(t) => upd((x) => ({ ...x, threshold: Number(t) || 15 }))} className="font-extrabold" />,
        màu <span className="font-extrabold text-sky-600"><Editable value={b.loColor || 'xanh'} onCommit={(t) => upd((x) => ({ ...x, loColor: t }))} /></span> vào hình có kết quả <b>bé hơn</b>{' '}
        <b>{threshold}</b>.
      </div>
      <div className="flex flex-wrap gap-[0.65em]">
        {(b.items || []).map((it, i) => {
          const val = evalExpr(it.expr)
          const fill = show && val != null ? (val > threshold ? '#fecdd3' : val < threshold ? '#bae6fd' : '#fef08a') : '#ffffff'
          return (
            <Movable
              key={i}
              pos={it.pos}
              onMove={(pos) => upd((x) => ({ ...x, items: x.items.map((o, j) => (j === i ? { ...o, pos } : o)) }), `cb_${i}`)}
              zoom={zoom}
              moveMode={moveMode}
              className={`sel-item relative flex flex-col items-center justify-center ${isTargetSelected?.('subItem', b.id, i) ? 'is-sel' : ''}`}
              style={{ width: '5.4em', height: '5.1em' }}
            >
              <div
                data-sub-item={`${b.id}:${i}`}
                onMouseDown={(e) => selectTarget?.(e, { targetType: 'subItem', id: b.id, subId: i, label: `Hình tô màu #${i + 1}` })}
                className="relative h-full w-full"
              >
                <ColorShapeSvg shape={shape} fill={fill} />
                <div className="absolute inset-0 flex flex-col items-center justify-center pt-1 font-head font-extrabold leading-tight">
                  <Editable value={it.expr} onCommit={(t) => upd((x) => ({ ...x, items: x.items.map((o, j) => (j === i ? { ...o, expr: t } : o)) }))} />
                  {show && val != null && <span className="ans text-[0.72em]">= {val}</span>}
                </div>
              </div>
            </Movable>
          )
        })}
      </div>
    </div>
  )
}

/* ============================================================
   4. SỬA LỖI SAI GIÚP RÔ-BỐT (Spot & Fix)
   ============================================================ */
export function SpotFixBlock({ b, upd, show, zoom, moveMode, isTargetSelected, selectTarget }) {
  const setItem = (i, patch) => upd((x) => ({ ...x, items: x.items.map((o, j) => (j === i ? { ...o, ...patch } : o)) }))
  return (
    <div className="flex flex-wrap gap-[0.9em]">
      {(b.items || []).map((it, i) => {
        const real = calcVertical(it.a, it.b, it.op)
        const isCorrect = !it.misaligned && real != null && String(real) === String(it.shown).trim()
        return (
          <Movable key={i} pos={it.pos} onMove={(pos) => setItem(i, { pos })} zoom={zoom} moveMode={moveMode} className={`sel-item flex items-start gap-[0.6em] rounded-xl border border-slate-300 bg-white px-[0.65em] py-[0.45em] ${isTargetSelected?.('subItem', b.id, i) ? 'is-sel' : ''}`}>
            <div
              data-sub-item={`${b.id}:${i}`}
              onMouseDown={(e) => selectTarget?.(e, { targetType: 'subItem', id: b.id, subId: i, label: `Phép tính Rô-bốt #${i + 1}` })}
              className="flex items-start gap-[0.6em]"
            >
            {/* Phép tính Rô-bốt làm */}
            <div>
              <div className="vcalc" style={{ width: '4.6ch' }}>
                <div className="vrow"><Editable value={String(it.a)} onCommit={(t) => setItem(i, { a: t })} /></div>
                <div className="vrow relative">
                  <button type="button" className="vop cursor-pointer" onClick={() => setItem(i, { op: it.op === '+' ? '−' : '+' })}>{it.op}</button>
                  <span style={it.misaligned ? { display: 'inline-block', transform: 'translateX(-0.85ch)' } : undefined}>
                    <Editable value={String(it.b)} onCommit={(t) => setItem(i, { b: t })} />
                  </span>
                </div>
                <div className="vline" />
                <div className="vrow"><Editable value={String(it.shown)} onCommit={(t) => setItem(i, { shown: t })} /></div>
              </div>
              <button type="button" onClick={() => setItem(i, { misaligned: !it.misaligned })}
                className="no-print mt-1 cursor-pointer rounded border border-slate-200 px-1.5 py-0.5 text-[10px] font-bold text-slate-500 hover:bg-amber-50">
                {it.misaligned ? 'Đang lệch hàng' : 'Đặt lệch hàng'}
              </button>
            </div>
            {/* Ô Đ/S + khung đặt tính lại */}
            <div className="flex flex-col items-center gap-[0.35em]">
              <span className="box box-circle !h-[1.9em] !w-[1.9em] !min-w-[1.9em] text-[0.9em]">
                {show ? <span className="ans">{isCorrect ? 'Đ' : 'S'}</span> : <span className="text-[0.65em] text-slate-400">Đ/S</span>}
              </span>
              <div className="grid-paper flex flex-col items-end justify-center rounded-lg border border-dashed border-slate-400 px-2" style={{ width: '4.2em', height: '4.3em' }}>
                {show && !isCorrect && real != null && (
                  <div className="vcalc ans text-[0.85em] leading-tight" style={{ width: '3.8ch' }}>
                    <div className="text-right">{it.a}</div>
                    <div className="relative text-right"><span className="vop">{it.op}</span>{it.b}</div>
                    <div className="border-t border-rose-500" />
                    <div className="text-right">{real}</div>
                  </div>
                )}
              </div>
            </div>
            </div>
          </Movable>
        )
      })}
    </div>
  )
}

/* ============================================================
   5. CÂN THĂNG BẰNG & ĐO LƯỜNG TRỰC QUAN (Visual Measurement)
   ============================================================ */
export function MeasureBlock({ b, upd, show, lineArt, isTargetSelected, selectTarget }) {
  const setItem = (i, patch) => upd((x) => ({ ...x, items: x.items.map((o, j) => (j === i ? { ...o, ...patch } : o)) }))

  return (
    <div className="flex flex-wrap items-end gap-[1.1em]">
      {(b.items || []).map((it, i) => {
        if (it.kind === 'scale') {
          const weights = it.weights || [2, 1]
          const total = weights.reduce((s, w) => s + Number(w || 0), 0)
          return (
            <div
              key={i}
              data-sub-item={`${b.id}:${i}`}
              onMouseDown={(e) => selectTarget?.(e, { targetType: 'subItem', id: b.id, subId: i, label: `Hình cân #${i + 1}` })}
              className={`sel-item flex flex-col items-center rounded-xl border border-slate-200 bg-white px-[0.7em] py-[0.45em] ${isTargetSelected?.('subItem', b.id, i) ? 'is-sel' : ''}`}
            >
              <div className="relative" style={{ width: '10.5em', height: '5.2em' }}>
                <svg viewBox="0 0 180 90" className="h-full w-full" aria-hidden="true">
                  {/* Trụ cân */}
                  <polygon points="82,86 98,86 93,34 87,34" fill={lineArt ? '#fff' : '#cbd5e1'} stroke="#334155" strokeWidth="2.2" />
                  <rect x="64" y="83" width="52" height="6" rx="3" fill={lineArt ? '#fff' : '#94a3b8'} stroke="#334155" strokeWidth="2" />
                  {/* Thanh ngang */}
                  <line x1="26" y1="36" x2="154" y2="36" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
                  <circle cx="90" cy="36" r="4" fill="#f59e0b" stroke="#334155" strokeWidth="1.8" />
                  {/* Đĩa trái & phải */}
                  <path d="M12 56h48c-4 8-44 8-48 0z" fill={lineArt ? '#fff' : '#fde68a'} stroke="#334155" strokeWidth="2" />
                  <line x1="36" y1="36" x2="36" y2="56" stroke="#334155" strokeWidth="2" />
                  <path d="M120 56h48c-4 8-44 8-48 0z" fill={lineArt ? '#fff' : '#fde68a'} stroke="#334155" strokeWidth="2" />
                  <line x1="144" y1="36" x2="144" y2="56" stroke="#334155" strokeWidth="2" />
                </svg>
                {/* Vật bên đĩa trái */}
                <span className="absolute" style={{ left: '1.15em', top: '0.9em' }}>
                  <Icon name={it.itemIcon || 'apple'} size="2em" lineArt={lineArt} />
                </span>
                {/* Các quả cân bên đĩa phải */}
                <div className="absolute flex items-end gap-0.5" style={{ right: '0.65em', top: '1.35em' }}>
                  {weights.map((w, wi) => (
                    <span key={wi} className="inline-flex items-center justify-center rounded-t-md border-2 border-slate-700 font-head text-[0.58em] font-extrabold leading-none"
                      style={{ width: w >= 5 ? '2.4em' : '2em', height: w >= 5 ? '2.3em' : '1.9em', background: lineArt ? '#fff' : '#94a3b8', color: lineArt ? '#111' : '#fff' }}>
                      {w}kg
                    </span>
                  ))}
                </div>
              </div>
              <div className="no-print mb-1 flex gap-1" style={{ fontSize: '11px' }}>
                {[1, 2, 5].map((w) => (
                  <button key={w} type="button" onClick={() => setItem(i, { weights: [...weights.slice(0, 2), w] })}
                    className="cursor-pointer rounded border border-slate-200 px-1.5 py-0.5 font-bold hover:bg-amber-50">+{w}kg</button>
                ))}
                {weights.length > 1 && (
                  <button type="button" onClick={() => setItem(i, { weights: weights.slice(0, -1) })}
                    className="cursor-pointer rounded border border-slate-200 px-1.5 py-0.5 font-bold text-rose-600 hover:bg-rose-50">-1</button>
                )}
              </div>
              <div className="flex items-center gap-[0.3em] text-[0.92em] font-bold">
                <Editable value={it.itemLabel || 'Túi táo'} onCommit={(t) => setItem(i, { itemLabel: t })} />
                <span>nặng</span>
                <span className="box !h-[1.8em] !min-w-[2em]">{show && <span className="ans">{total}</span>}</span>
                <span>{it.unit || 'kg'}</span>
              </div>
            </div>
          )
        }

        if (it.kind === 'jug') {
          const cnt = Math.max(1, Math.min(6, Number(it.count) || 3))
          return (
            <div
              key={i}
              data-sub-item={`${b.id}:${i}`}
              onMouseDown={(e) => selectTarget?.(e, { targetType: 'subItem', id: b.id, subId: i, label: `Hình bình lít #${i + 1}` })}
              className={`sel-item flex flex-col items-center rounded-xl border border-slate-200 bg-white px-[0.7em] py-[0.45em] ${isTargetSelected?.('subItem', b.id, i) ? 'is-sel' : ''}`}
            >
              <div className="flex items-end gap-[0.4em] py-1">
                {Array.from({ length: cnt }).map((_, ji) => (
                  <svg key={ji} viewBox="0 0 46 56" width="2.2em" height="2.7em" aria-hidden="true">
                    <path d="M6 10h26v36a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5V10z" fill={lineArt ? '#fff' : '#e0f2fe'} stroke="#0369a1" strokeWidth="2.4" />
                    <path d="M32 16h6a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4h-6" fill="none" stroke="#0369a1" strokeWidth="2.4" />
                    <rect x="8" y="20" width="22" height="29" rx="2" fill={lineArt ? 'none' : '#7dd3fc'} />
                    <text x="19" y="39" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0c4a6e">1l</text>
                  </svg>
                ))}
              </div>
              <div className="no-print mb-1 flex gap-1" style={{ fontSize: '11px' }}>
                <button type="button" onClick={() => setItem(i, { count: Math.max(1, cnt - 1) })} className="cursor-pointer rounded border border-slate-200 px-1.5 font-bold">- ca</button>
                <button type="button" onClick={() => setItem(i, { count: Math.min(6, cnt + 1) })} className="cursor-pointer rounded border border-slate-200 px-1.5 font-bold">+ ca</button>
              </div>
              <div className="flex items-center gap-[0.3em] text-[0.92em] font-bold">
                <Editable value={it.label || 'Bình nước đựng'} onCommit={(t) => setItem(i, { label: t })} />
                <span className="box !h-[1.8em] !min-w-[2em]">{show && <span className="ans">{cnt}</span>}</span>
                <span>{it.unit || 'l'}</span>
              </div>
            </div>
          )
        }

        // ruler
        const len = Math.max(2, Math.min(10, Number(it.length) || 7))
        const maxTick = 10
        return (
          <div
            key={i}
            data-sub-item={`${b.id}:${i}`}
            onMouseDown={(e) => selectTarget?.(e, { targetType: 'subItem', id: b.id, subId: i, label: `Hình thước đo #${i + 1}` })}
            className={`sel-item flex flex-col items-start rounded-xl border border-slate-200 bg-white px-[0.75em] py-[0.45em] ${isTargetSelected?.('subItem', b.id, i) ? 'is-sel' : ''}`}
          >
            <div className="relative" style={{ width: '13.5em', height: '4.2em' }}>
              <svg viewBox="0 0 220 72" className="h-full w-full" aria-hidden="true">
                {/* Bút chì */}
                <g transform={`translate(10, 6)`}>
                  <rect x="0" y="4" width={len * 18 - 10} height="14" rx="2" fill={lineArt ? '#fff' : '#fbbf24'} stroke="#78350f" strokeWidth="2" />
                  <polygon points={`${len * 18 - 10},4 ${len * 18},11 ${len * 18 - 10},18`} fill={lineArt ? '#fff' : '#fde68a'} stroke="#78350f" strokeWidth="2" />
                  <line x1={len * 18} y1="18" x2={len * 18} y2="34" stroke="#e11d48" strokeWidth="1.4" strokeDasharray="3 2" />
                </g>
                {/* Cây thước */}
                <rect x="6" y="34" width="204" height="32" rx="4" fill={lineArt ? '#fff' : '#fef3c7'} stroke="#334155" strokeWidth="2" />
                {Array.from({ length: maxTick + 1 }).map((_, k) => (
                  <g key={k} transform={`translate(${10 + k * 18}, 34)`}>
                    <line x1="0" y1="0" x2="0" y2="11" stroke="#334155" strokeWidth="1.8" />
                    <text x="0" y="25" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1e293b">{k}</text>
                  </g>
                ))}
              </svg>
            </div>
            <div className="no-print mb-1 flex gap-1" style={{ fontSize: '11px' }}>
              <button type="button" onClick={() => setItem(i, { length: Math.max(2, len - 1) })} className="cursor-pointer rounded border border-slate-200 px-1.5 font-bold">- 1{it.unit || 'cm'}</button>
              <button type="button" onClick={() => setItem(i, { length: Math.min(10, len + 1) })} className="cursor-pointer rounded border border-slate-200 px-1.5 font-bold">+ 1{it.unit || 'cm'}</button>
              <button type="button" onClick={() => setItem(i, { unit: it.unit === 'dm' ? 'cm' : 'dm' })} className="cursor-pointer rounded border border-slate-200 px-1.5 font-bold">cm/dm</button>
            </div>
            <div className="flex items-center gap-[0.3em] text-[0.92em] font-bold">
              <Editable value={it.label || 'Bút chì dài'} onCommit={(t) => setItem(i, { label: t })} />
              <span className="box !h-[1.8em] !min-w-[2em]">{show && <span className="ans">{len}</span>}</span>
              <span>{it.unit || 'cm'}</span>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ============================================================
   6. TRẮC NGHIỆM KHOANH TRÒN VUI NHỘN (Visual MCQ: đám mây / ngôi sao / chiếc lá)
   ============================================================ */
const MCQ_SHAPES = [
  ['cloud', 'Đám mây'],
  ['star', 'Ngôi sao'],
  ['leaf', 'Chiếc lá'],
]

function McqShape({ shape, active, lineArt }) {
  const fill = active ? '#ffe4e6' : lineArt ? '#fff' : shape === 'star' ? '#fef9c3' : shape === 'leaf' ? '#dcfce7' : '#e0f2fe'
  const stroke = active ? '#e11d48' : lineArt ? '#111' : shape === 'star' ? '#ca8a04' : shape === 'leaf' ? '#15803d' : '#0284c7'
  if (shape === 'star') {
    return (
      <svg viewBox="0 0 110 90" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <path d="M55 4l13 24 28 4-20 19 5 28-26-14-26 14 5-28-20-19 28-4z" fill={fill} stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
    )
  }
  if (shape === 'leaf') {
    return (
      <svg viewBox="0 0 120 74" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <path d="M12 62C12 20 44 6 108 10c-4 44-34 58-96 52z" fill={fill} stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
    )
  }
  // cloud
  return (
    <svg viewBox="0 0 126 74" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <path d="M26 62a16 16 0 0 1-2-32 22 22 0 0 1 42-6 18 18 0 0 1 32 10 14 14 0 0 1 2 28z" fill={fill} stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  )
}

export function McqBlock({ b, upd, show, lineArt, zoom, moveMode, isTargetSelected, selectTarget }) {
  const shape = b.shape || 'cloud'
  return (
    <div>
      <div className="no-print mb-1.5 flex flex-wrap items-center gap-1" style={{ fontSize: '12px' }}>
        <span className="font-bold text-slate-500">Khung đáp án:</span>
        {MCQ_SHAPES.map(([k, l]) => (
          <button key={k} type="button" onClick={() => upd((x) => ({ ...x, shape: k }))}
            className={`cursor-pointer rounded-md border px-2 py-0.5 font-bold ${shape === k ? 'border-amber-500 bg-amber-100 text-amber-900' : 'border-slate-200 bg-white text-slate-600'}`}>
            {l}
          </button>
        ))}
        {show && <span className="ml-1 text-rose-600">(Bấm vào đáp án để chọn câu đúng)</span>}
      </div>
      {!b.hiddenParts?.mcqQuestion && (
        <div
          onMouseDown={(e) => selectTarget?.(e, { targetType: 'blockPart', id: b.id, subId: 'mcqQuestion', label: 'Câu hỏi trắc nghiệm' })}
          className={`sel-item mb-[0.55em] px-0.5 font-semibold ${isTargetSelected?.('blockPart', b.id, 'mcqQuestion') ? 'is-sel' : ''}`}
        >
          <Editable value={b.question} multiline onCommit={(t) => upd((x) => ({ ...x, question: t }))} />
        </div>
      )}
      <div className="flex flex-wrap gap-[0.8em]">
        {(b.options || []).map((opt, i) => {
          const isAns = show && b.correct === i
          return (
            <Movable
              key={i}
              pos={opt.pos}
              onMove={(pos) => upd((x) => ({ ...x, options: x.options.map((o, j) => (j === i ? { ...o, pos } : o)) }), `mcq_${i}`)}
              zoom={zoom}
              moveMode={moveMode}
              className={`sel-item relative flex items-center justify-center ${show ? 'cursor-pointer' : ''} ${isTargetSelected?.('subItem', b.id, i) ? 'is-sel' : ''}`}
              style={{ width: shape === 'star' ? '6em' : '6.8em', height: shape === 'star' ? '4.8em' : '4em' }}
            >
              <div
                data-sub-item={`${b.id}:${i}`}
                onMouseDown={(e) => selectTarget?.(e, { targetType: 'subItem', id: b.id, subId: i, label: `Đáp án ${opt.key || i + 1}` })}
                onClick={() => show && upd((x) => ({ ...x, correct: i }))}
                className="relative flex h-full w-full items-center justify-center"
              >
                <McqShape shape={shape} active={isAns} lineArt={lineArt} />
                <div className="relative z-10 flex items-center gap-1 font-head font-extrabold">
                  <span className={isAns ? 'ans' : ''}>{opt.key}.</span>
                  <Editable value={opt.text} onCommit={(t) => upd((x) => ({ ...x, options: x.options.map((o, j) => (j === i ? { ...o, text: t } : o)) }))} />
                </div>
              </div>
            </Movable>
          )
        })}
      </div>
    </div>
  )
}
