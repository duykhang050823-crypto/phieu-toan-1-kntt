import React from 'react'
import Editable from './Editable'
import { Icon } from './icons'
import { evalExpr } from '../lib/math'

/* ============================================================
   1. NGÔI NHÀ TÁCH – GỘP SỐ (Math House)
   ============================================================ */
export function MathHouseBlock({ b, upd, show, lineArt, isTargetSelected, selectTarget }) {
  const houses = b.houses || [
    { total: 14, rows: [{ left: '8', right: '', blank: 'right' }, { left: '', right: '5', blank: 'left' }, { left: '7', right: '', blank: 'right' }] },
    { total: 20, rows: [{ left: '12', right: '', blank: 'right' }, { left: '', right: '9', blank: 'left' }, { left: '15', right: '', blank: 'right' }] },
  ]
  const setHouse = (hi, fn) => upd((x) => ({ ...x, houses: (x.houses || houses).map((h, i) => (i === hi ? fn(h) : h)) }))

  return (
    <div className="flex flex-wrap justify-around gap-[1em]">
      {houses.map((h, hi) => {
        const tot = Number(h.total)
        return (
          <div
            key={hi}
            data-sub-item={`${b.id}:${hi}`}
            onMouseDown={(e) => selectTarget?.(e, { targetType: 'subItem', id: b.id, subId: hi, label: `Ngôi nhà số #${hi + 1}` })}
            className={`sel-item flex flex-col items-center p-1 ${isTargetSelected?.('subItem', b.id, hi) ? 'is-sel' : ''}`}
            style={{ width: '9.2em' }}
          >
            {/* Mái nhà (Tổng) */}
            <div className="relative flex w-full items-end justify-center" style={{ height: '3.6em' }}>
              <svg viewBox="0 0 140 56" className="absolute inset-0 h-full w-full" aria-hidden="true">
                <polygon points="70,4 134,54 6,54" fill={lineArt ? '#fff' : '#fca5a5'} stroke={lineArt ? '#000' : '#b91c1c'} strokeWidth="2.8" strokeLinejoin="round" />
              </svg>
              <div className="relative z-10 mb-1 flex h-[1.7em] min-w-[2.4em] items-center justify-center rounded-full border-2 bg-white px-2 font-head font-extrabold"
                style={{ borderColor: lineArt ? '#000' : '#b91c1c' }}>
                <Editable value={String(h.total)} onCommit={(t) => setHouse(hi, (x) => ({ ...x, total: Number(t) || x.total }))} />
              </div>
            </div>
            {/* Thân nhà (2-3 tầng cửa sổ) */}
            <div
              className="w-[88%] rounded-b-xl border-2 border-t-0 p-1.5"
              style={{ borderColor: lineArt ? '#000' : '#b45309', background: lineArt ? '#fff' : '#fef3c7' }}
            >
              {(h.rows || []).map((row, ri) => {
                const lNum = Number(row.left)
                const rNum = Number(row.right)
                const ansLeft = Number.isFinite(tot) && Number.isFinite(rNum) ? tot - rNum : ''
                const ansRight = Number.isFinite(tot) && Number.isFinite(lNum) ? tot - lNum : ''
                return (
                  <div key={ri} className="mb-1 grid grid-cols-2 gap-1 last:mb-0">
                    <div className="flex h-[1.9em] items-center justify-center rounded-lg border-2 bg-white font-head font-extrabold"
                      style={{ borderColor: lineArt ? '#000' : '#d97706' }}>
                      {row.blank === 'left'
                        ? (show ? <span className="ans">{ansLeft}</span> : <span className="text-slate-400">?</span>)
                        : <Editable value={String(row.left)} onCommit={(t) => setHouse(hi, (x) => ({ ...x, rows: x.rows.map((r, j) => (j === ri ? { ...r, left: t } : r)) }))} />}
                    </div>
                    <div className="flex h-[1.9em] items-center justify-center rounded-lg border-2 bg-white font-head font-extrabold"
                      style={{ borderColor: lineArt ? '#000' : '#d97706' }}>
                      {row.blank === 'right'
                        ? (show ? <span className="ans">{ansRight}</span> : <span className="text-slate-400">?</span>)
                        : <Editable value={String(row.right)} onCommit={(t) => setHouse(hi, (x) => ({ ...x, rows: x.rows.map((r, j) => (j === ri ? { ...r, right: t } : r)) }))} />}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ============================================================
   3. BÔNG HOA PHÉP TÍNH (Math Flower)
   ============================================================ */
export function MathFlowerBlock({ b, upd, show, lineArt, isTargetSelected, selectTarget }) {
  const core = b.coreOp || '+ 2'
  const petals = b.petals || ['1', '3', '5', '6', '7', '8']
  const setPetal = (i, val) => upd((x) => ({ ...x, petals: (x.petals || petals).map((p, j) => (j === i ? val : p)) }))
  const n = petals.length

  return (
    <div className="flex flex-col items-center">
      <div className="no-print mb-1 flex flex-wrap items-center gap-1" style={{ fontSize: '11px' }}>
        <span className="font-bold text-slate-500">Phép tính nhụy:</span>
        {['+ 1', '+ 2', '+ 3', '− 2'].map((op) => (
          <button key={op} type="button" onClick={() => upd((x) => ({ ...x, coreOp: op }))}
            className={`cursor-pointer rounded-md border px-2 py-0.5 font-bold ${core === op ? 'border-amber-500 bg-amber-100 text-amber-900' : 'border-slate-200 bg-white text-slate-600'}`}>
            {op}
          </button>
        ))}
      </div>
      <div className="relative flex items-center justify-center" style={{ width: '16.5em', height: '13.5em' }}>
        {/* Các cánh hoa + ô kết quả */}
        {petals.map((num, i) => {
          const deg = (i * 360) / n - 90
          const rad = (deg * Math.PI) / 180
          const px = 50 + 26 * Math.cos(rad)
          const py = 50 + 28 * Math.sin(rad)
          const ox = 50 + 43 * Math.cos(rad)
          const oy = 50 + 44 * Math.sin(rad)
          const ans = evalExpr(`${num} ${core}`)
          return (
            <React.Fragment key={i}>
              {/* Cánh hoa (số đầu vào) */}
              <div
                data-sub-item={`${b.id}:${i}`}
                onMouseDown={(e) => selectTarget?.(e, { targetType: 'subItem', id: b.id, subId: i, label: `Cánh hoa #${i + 1}` })}
                className={`sel-item absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 font-head font-extrabold ${isTargetSelected?.('subItem', b.id, i) ? 'is-sel' : ''}`}
                style={{
                  left: `${px}%`, top: `${py}%`, width: '2.6em', height: '2.6em',
                  borderColor: lineArt ? '#000' : '#db2777',
                  background: lineArt ? '#fff' : '#fce7f3',
                }}
              >
                <Editable value={String(num)} onCommit={(t) => setPetal(i, t)} />
              </div>
              {/* Ô kết quả viền ngoài */}
              <div
                className="box absolute -translate-x-1/2 -translate-y-1/2 !h-[1.85em] !min-w-[2.2em] font-head text-[0.92em] font-extrabold"
                style={{ left: `${ox}%`, top: `${oy}%` }}
              >
                {show && ans != null ? <span className="ans">{ans}</span> : null}
              </div>
            </React.Fragment>
          )
        })}
        {/* Nhụy hoa (phép tính lõi) */}
        <div
          className="relative z-10 flex items-center justify-center rounded-full border-[3px] font-head text-[1.15em] font-extrabold shadow-xs"
          style={{
            width: '3.6em', height: '3.6em',
            borderColor: lineArt ? '#000' : '#b45309',
            background: lineArt ? '#fff' : '#fde047',
            color: lineArt ? '#000' : '#78350f',
          }}
        >
          <Editable value={core} onCommit={(t) => upd((x) => ({ ...x, coreOp: t }))} />
        </div>
      </div>
    </div>
  )
}

/* ============================================================
   4. THÁP CỘNG 3 TẦNG MINI (Addition Pyramid)
   ============================================================ */
export function AddPyramidBlock({ b, upd, show, lineArt, isTargetSelected, selectTarget }) {
  const pyramids = b.pyramids || [
    { base: [6, 8, 5], hide: [3, 4, 5] },
    { base: [12, 9, 11], hide: [4, 5] },
  ]
  const setPyr = (pi, fn) => upd((x) => ({ ...x, pyramids: (x.pyramids || pyramids).map((p, i) => (i === pi ? fn(p) : p)) }))

  return (
    <div className="flex flex-wrap justify-around gap-[1.2em]">
      {pyramids.map((p, pi) => {
        const b0 = Number(p.base?.[0]) || 0
        const b1 = Number(p.base?.[1]) || 0
        const b2 = Number(p.base?.[2]) || 0
        const m0 = b0 + b1
        const m1 = b1 + b2
        const top = m0 + m1
        const vals = [b0, b1, b2, m0, m1, top]
        const hide = new Set(p.hide || [3, 4, 5])
        const toggleHide = (idx) => {
          if (!show) return
          setPyr(pi, (x) => {
            const s = new Set(x.hide || [])
            if (s.has(idx)) s.delete(idx); else s.add(idx)
            return { ...x, hide: [...s] }
          })
        }
        const Brick = ({ idx, bg }) => {
          const isBlank = hide.has(idx)
          return (
            <div
              onClick={() => toggleHide(idx)}
              className="flex h-[2.1em] w-[3.4em] items-center justify-center rounded-lg border-2 font-head font-extrabold"
              style={{
                borderColor: lineArt ? '#000' : '#b45309',
                background: lineArt ? '#fff' : (isBlank ? '#ffffff' : bg),
              }}
            >
              {isBlank ? (
                show ? <span className="ans">{vals[idx]}</span> : <span className="text-slate-400">?</span>
              ) : idx < 3 ? (
                <Editable
                  value={String(vals[idx])}
                  onCommit={(t) => setPyr(pi, (x) => ({ ...x, base: (x.base || [0, 0, 0]).map((v, j) => (j === idx ? (Number(t) || 0) : v)) }))}
                />
              ) : (
                <span>{vals[idx]}</span>
              )}
            </div>
          )
        }
        return (
          <div
            key={pi}
            data-sub-item={`${b.id}:${pi}`}
            onMouseDown={(e) => selectTarget?.(e, { targetType: 'subItem', id: b.id, subId: pi, label: `Tháp cộng #${pi + 1}` })}
            className={`sel-item flex flex-col items-center gap-1 p-1.5 ${isTargetSelected?.('subItem', b.id, pi) ? 'is-sel' : ''}`}
          >
            <div className="flex justify-center"><Brick idx={5} bg="#fde68a" /></div>
            <div className="flex justify-center gap-1"><Brick idx={3} bg="#fef3c7" /><Brick idx={4} bg="#fef3c7" /></div>
            <div className="flex justify-center gap-1"><Brick idx={0} bg="#ffedd5" /><Brick idx={1} bg="#ffedd5" /><Brick idx={2} bg="#ffedd5" /></div>
          </div>
        )
      })}
    </div>
  )
}

/* ============================================================
   7. CÂN THĂNG BẰNG SO SÁNH (>, <, =)
   ============================================================ */
export function BalanceCompareBlock({ b, upd, show, lineArt, isTargetSelected, selectTarget }) {
  const items = b.items || [
    { left: '8 + 7', right: '16', unit: '' },
    { left: '12 + 5', right: '20 − 3', unit: 'kg' },
  ]
  const setItem = (i, patch) => upd((x) => ({ ...x, items: (x.items || items).map((o, j) => (j === i ? { ...o, ...patch } : o)) }))

  return (
    <div className="flex flex-wrap justify-around gap-[1em]">
      {items.map((it, i) => {
        const lv = evalExpr(it.left)
        const rv = evalExpr(it.right)
        const sym = lv != null && rv != null ? (lv > rv ? '>' : lv < rv ? '<' : '=') : ''
        return (
          <div
            key={i}
            data-sub-item={`${b.id}:${i}`}
            onMouseDown={(e) => selectTarget?.(e, { targetType: 'subItem', id: b.id, subId: i, label: `Cân so sánh #${i + 1}` })}
            className={`sel-item relative flex flex-col items-center p-1 ${isTargetSelected?.('subItem', b.id, i) ? 'is-sel' : ''}`}
            style={{ width: '13.5em' }}
          >
            <div className="flex w-full items-end justify-between px-1">
              <div className="flex min-w-[4.4em] items-center justify-center rounded-xl border-2 px-1.5 py-0.5 font-head text-[0.95em] font-extrabold"
                style={{ borderColor: lineArt ? '#000' : '#0284c7', background: lineArt ? '#fff' : '#e0f2fe' }}>
                <Editable value={it.left} onCommit={(t) => setItem(i, { left: t })} />
                {it.unit && <span className="ml-0.5 text-[0.85em]">{it.unit}</span>}
              </div>
              <div className="flex min-w-[4.4em] items-center justify-center rounded-xl border-2 px-1.5 py-0.5 font-head text-[0.95em] font-extrabold"
                style={{ borderColor: lineArt ? '#000' : '#16a34a', background: lineArt ? '#fff' : '#dcfce7' }}>
                <Editable value={it.right} onCommit={(t) => setItem(i, { right: t })} />
                {it.unit && <span className="ml-0.5 text-[0.85em]">{it.unit}</span>}
              </div>
            </div>
            <div className="relative w-full" style={{ height: '4em' }}>
              <svg viewBox="0 0 200 64" className="h-full w-full" aria-hidden="true">
                <line x1="28" y1="10" x2="172" y2="10" stroke="#1e293b" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M12 10h36c-3 8-33 8-36 0z" fill={lineArt ? '#fff' : '#fde68a'} stroke="#1e293b" strokeWidth="2" />
                <path d="M152 10h36c-3 8-33 8-36 0z" fill={lineArt ? '#fff' : '#fde68a'} stroke="#1e293b" strokeWidth="2" />
                <polygon points="90,58 110,58 104,12 96,12" fill={lineArt ? '#fff' : '#cbd5e1'} stroke="#1e293b" strokeWidth="2" />
                <rect x="68" y="55" width="64" height="7" rx="3.5" fill={lineArt ? '#fff' : '#94a3b8'} stroke="#1e293b" strokeWidth="2" />
              </svg>
              <span className="box box-circle absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 !h-[1.9em] !w-[1.9em] !min-w-[1.9em]">
                {show && sym && <span className="ans">{sym}</span>}
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ============================================================
   8. BIỂU ĐỒ TRANH & BẢNG KIỂM ĐẾM MINI
   ============================================================ */
export function PictoChartBlock({ b, upd, show, lineArt, isTargetSelected, selectTarget }) {
  const cols = b.cols || [
    { icon: 'apple', label: 'Táo', count: 5 },
    { icon: 'carrot', label: 'Cà rốt', count: 3 },
    { icon: 'flower', label: 'Hoa', count: 6 },
    { icon: 'star', label: 'Sao', count: 4 },
  ]
  const setCol = (ci, patch) => upd((x) => ({ ...x, cols: (x.cols || cols).map((c, j) => (j === ci ? { ...c, ...patch } : c)) }))
  const maxCount = Math.max(...cols.map((c) => Number(c.count) || 0))
  const minCount = Math.min(...cols.map((c) => Number(c.count) || 0))
  const mostLabels = cols.filter((c) => (Number(c.count) || 0) === maxCount).map((c) => c.label).join(', ')
  const diff = maxCount - minCount

  return (
    <div>
      <div className="overflow-hidden rounded-xl border-2" style={{ borderColor: lineArt ? '#000' : '#334155' }}>
        <div className="grid" style={{ gridTemplateColumns: `repeat(${cols.length}, 1fr)` }}>
          {cols.map((c, ci) => (
            <div
              key={ci}
              data-sub-item={`${b.id}:${ci}`}
              onMouseDown={(e) => selectTarget?.(e, { targetType: 'subItem', id: b.id, subId: ci, label: `Cột "${c.label}"` })}
              className={`sel-item flex flex-col border-r last:border-r-0 ${isTargetSelected?.('subItem', b.id, ci) ? 'is-sel' : ''}`}
              style={{ borderColor: lineArt ? '#000' : '#cbd5e1' }}
            >
              <div className="border-b px-1 py-1 text-center font-head text-[0.9em] font-extrabold"
                style={{ borderColor: lineArt ? '#000' : '#cbd5e1', background: lineArt ? '#fff' : 'var(--soft)' }}>
                <Editable value={c.label} onCommit={(t) => setCol(ci, { label: t })} />
              </div>
              <div className="flex min-h-[4.2em] flex-wrap items-center justify-center gap-0.5 p-1.5">
                {Array.from({ length: Math.max(1, Math.min(10, c.count || 1)) }).map((_, k) => (
                  <Icon key={k} name={c.icon} size="1.45em" lineArt={lineArt} />
                ))}
              </div>
              <div className="no-print flex justify-center gap-1 pb-1" style={{ fontSize: '10px' }}>
                <button type="button" onClick={() => setCol(ci, { count: Math.max(1, (c.count || 1) - 1) })} className="cursor-pointer rounded border border-slate-200 px-1.5 font-bold">-1</button>
                <button type="button" onClick={() => setCol(ci, { count: Math.min(10, (c.count || 1) + 1) })} className="cursor-pointer rounded border border-slate-200 px-1.5 font-bold">+1</button>
              </div>
              <div className="flex items-center justify-center gap-1 border-t py-1 text-[0.88em] font-bold" style={{ borderColor: lineArt ? '#000' : '#cbd5e1' }}>
                <span>Số lượng:</span>
                <span className="box !h-[1.65em] !min-w-[1.9em]">{show && <span className="ans">{c.count}</span>}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-2 flex flex-col gap-1 text-[0.92em] font-semibold">
        <div className="flex flex-wrap items-center gap-1">
          <span>a) Loại có <b>nhiều nhất</b> là:</span>
          <span className="box box-wide !h-[1.7em]">{show && mostLabels && <span className="ans">{mostLabels}</span>}</span>
        </div>
        <div className="flex flex-wrap items-center gap-1">
          <span>b) Loại nhiều nhất hơn loại ít nhất là:</span>
          <span className="box !h-[1.7em] !min-w-[2em]">{show && <span className="ans">{diff}</span>}</span>
          <span>hình.</span>
        </div>
      </div>
    </div>
  )
}

/* ============================================================
   9. KHUNG XÁC SUẤT VUI (Chắc chắn – Có thể – Không thể)
   ============================================================ */
const PROB_OPTS = ['Chắc chắn', 'Có thể', 'Không thể']

export function ProbabilityBoxBlock({ b, upd, show, lineArt, isTargetSelected, selectTarget }) {
  const balls = b.balls || [
    { color: '#ef4444', label: 'đỏ' }, { color: '#ef4444', label: 'đỏ' },
    { color: '#ef4444', label: 'đỏ' }, { color: '#3b82f6', label: 'xanh' },
    { color: '#3b82f6', label: 'xanh' },
  ]
  const statements = b.statements || [
    { text: 'Lấy được viên bi màu đỏ.', ans: 1 },
    { text: 'Lấy được viên bi màu vàng.', ans: 2 },
    { text: 'Lấy được viên bi màu đỏ hoặc xanh.', ans: 0 },
  ]
  const setStmt = (si, patch) => upd((x) => ({ ...x, statements: (x.statements || statements).map((s, j) => (j === si ? { ...s, ...patch } : s)) }))

  return (
    <div className="flex flex-wrap items-center gap-[1em]">
      {/* Hộp đựng bi */}
      <div className="flex flex-col items-center">
        <svg viewBox="0 0 120 90" width="6.8em" height="5.1em" aria-label="Hộp đựng bi">
          <rect x="12" y="24" width="96" height="60" rx="10" fill={lineArt ? '#fff' : '#fef3c7'} stroke="#1e293b" strokeWidth="2.6" />
          <path d="M12 24l14-14h68l14 14" fill={lineArt ? '#fff' : '#fde68a'} stroke="#1e293b" strokeWidth="2.4" strokeLinejoin="round" />
          {balls.map((bl, bi) => (
            <g key={bi}>
              <circle cx={30 + (bi % 3) * 30} cy={46 + Math.floor(bi / 3) * 22} r="10" fill={lineArt ? '#fff' : bl.color} stroke="#1e293b" strokeWidth="2" />
              {lineArt && <text x={30 + (bi % 3) * 30} y={50 + Math.floor(bi / 3) * 22} textAnchor="middle" fontSize="8" fontWeight="800" fill="#000">{bl.label[0].toUpperCase()}</text>}
            </g>
          ))}
        </svg>
        <span className="text-[0.75em] font-bold text-slate-600">Hộp có 3 bi đỏ, 2 bi xanh</span>
      </div>

      {/* 3 câu nhận định */}
      <div className="flex min-w-[16em] flex-1 flex-col gap-1.5">
        {statements.map((st, si) => (
          <div
            key={si}
            data-sub-item={`${b.id}:${si}`}
            onMouseDown={(e) => selectTarget?.(e, { targetType: 'subItem', id: b.id, subId: si, label: `Câu xác suất #${si + 1}` })}
            className={`sel-item flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-2 py-1 ${isTargetSelected?.('subItem', b.id, si) ? 'is-sel' : ''}`}
          >
            <span className="font-semibold">
              <Editable value={st.text} onCommit={(t) => setStmt(si, { text: t })} />
            </span>
            <div className="flex items-center gap-1">
              {PROB_OPTS.map((opt, oi) => {
                const isAns = show && st.ans === oi
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => show && setStmt(si, { ans: oi })}
                    className={`rounded-full border px-2 py-0.5 text-[0.78em] font-extrabold ${
                      isAns ? 'border-rose-500 bg-rose-100 text-rose-700' : 'border-slate-300 bg-white text-slate-700'
                    }`}
                  >
                    {opt}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ============================================================
   10. THẺ ĐƯỜNG GẤP KHÚC / XEM ĐỒNG HỒ NHANH
   ============================================================ */
export function GeoClockCardBlock({ b, upd, show, lineArt }) {
  const mode = b.cardMode || 'polyline'
  const segs = b.segs || [4, 5, 3]
  const unit = b.unit || 'cm'
  const clocks = b.clocks || [{ hour: 7, minute: 0 }, { hour: 9, minute: 30 }]
  const totalLen = segs.reduce((s, v) => s + (Number(v) || 0), 0)

  return (
    <div>
      <div className="no-print mb-1.5 flex flex-wrap items-center gap-1" style={{ fontSize: '11px' }}>
        <span className="font-bold text-slate-500">Loại thẻ:</span>
        {[['polyline', 'Đường gấp khúc 3 đoạn'], ['clocks', 'Cặp đồng hồ kim']].map(([k, l]) => (
          <button key={k} type="button" onClick={() => upd((x) => ({ ...x, cardMode: k }))}
            className={`cursor-pointer rounded-md border px-2 py-0.5 font-bold ${mode === k ? 'border-amber-500 bg-amber-100 text-amber-900' : 'border-slate-200 bg-white text-slate-600'}`}>
            {l}
          </button>
        ))}
        {mode === 'polyline' && (
          <button type="button" onClick={() => upd((x) => ({ ...x, unit: unit === 'cm' ? 'dm' : 'cm' }))}
            className="ml-1 cursor-pointer rounded-md border border-slate-200 bg-white px-2 py-0.5 font-bold text-slate-700 hover:bg-amber-50">
            Đơn vị: {unit}
          </button>
        )}
      </div>

      {mode === 'polyline' ? (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <svg viewBox="0 0 280 96" width="16.5em" height="5.6em" aria-label="Đường gấp khúc ABCD">
            <polyline points="20,70 95,22 185,68 260,20" fill="none" stroke={lineArt ? '#000' : '#0284c7'} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            {[[20, 70, 'A', 0, 16], [95, 22, 'B', 0, -9], [185, 68, 'C', 0, 16], [260, 20, 'D', 0, -9]].map(([x, y, lb, dx, dy]) => (
              <g key={lb}>
                <circle cx={x} cy={y} r="4.5" fill="#1e293b" />
                <text x={x + dx} y={y + dy} textAnchor="middle" fontSize="13" fontWeight="900" fill="#0f172a">{lb}</text>
              </g>
            ))}
            <text x="50" y="38" textAnchor="middle" fontSize="12" fontWeight="800" fill="#b45309">{segs[0]} {unit}</text>
            <text x="142" y="37" textAnchor="middle" fontSize="12" fontWeight="800" fill="#b45309">{segs[1]} {unit}</text>
            <text x="228" y="54" textAnchor="middle" fontSize="12" fontWeight="800" fill="#b45309">{segs[2]} {unit}</text>
          </svg>
          <div className="flex flex-col gap-1.5 text-[0.92em] font-bold">
            <div className="no-print flex items-center gap-1" style={{ fontSize: '11px' }}>
              <span>Độ dài:</span>
              {['AB', 'BC', 'CD'].map((lb, si) => (
                <label key={lb} className="inline-flex items-center gap-0.5">
                  {lb}:
                  <input type="number" min={1} max={30} value={segs[si]}
                    onChange={(e) => upd((x) => ({ ...x, segs: (x.segs || segs).map((v, j) => (j === si ? (Number(e.target.value) || 1) : v)) }))}
                    className="w-10 rounded border border-slate-300 px-1 py-0.5 text-center font-bold" />
                </label>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-1">
              <span>Độ dài đường gấp khúc ABCD là:</span>
              <span className="box !h-[1.8em] !min-w-[2.4em]">{show && <span className="ans">{totalLen}</span>}</span>
              <span>{unit}</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap justify-around gap-4">
          {clocks.map((cl, ci) => {
            const h = Number(cl.hour) || 12
            const m = Number(cl.minute) || 0
            const hDeg = ((h % 12) + m / 60) * 30
            const mDeg = m * 6
            const setCl = (patch) => upd((x) => ({ ...x, clocks: (x.clocks || clocks).map((c, j) => (j === ci ? { ...c, ...patch } : c)) }))
            return (
              <div key={ci} className="flex flex-col items-center gap-1">
                <svg viewBox="0 0 120 120" width="6.2em" height="6.2em" aria-label={`Đồng hồ ${h} giờ ${m} phút`}>
                  <circle cx="60" cy="60" r="54" fill={lineArt ? '#fff' : '#fef9c3'} stroke="#1e293b" strokeWidth="3" />
                  <circle cx="60" cy="60" r="48" fill="#fff" stroke={lineArt ? '#000' : '#f59e0b'} strokeWidth="1.4" />
                  {Array.from({ length: 12 }).map((_, i) => {
                    const n = i + 1
                    const a = (n * 30 - 90) * (Math.PI / 180)
                    return <text key={n} x={60 + 36 * Math.cos(a)} y={60 + 36 * Math.sin(a) + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill="#0f172a">{n}</text>
                  })}
                  <line x1="60" y1="60" x2="60" y2="20" stroke={lineArt ? '#000' : '#0284c7'} strokeWidth="3" strokeLinecap="round" transform={`rotate(${mDeg} 60 60)`} />
                  <line x1="60" y1="60" x2="60" y2="33" stroke={lineArt ? '#000' : '#dc2626'} strokeWidth="4.2" strokeLinecap="round" transform={`rotate(${hDeg} 60 60)`} />
                  <circle cx="60" cy="60" r="3.8" fill="#0f172a" />
                </svg>
                <div className="no-print flex items-center gap-1" style={{ fontSize: '11px' }}>
                  <input type="number" min={1} max={12} value={h} onChange={(e) => setCl({ hour: Number(e.target.value) || 12 })} className="w-10 rounded border border-slate-300 px-1 text-center font-bold" />
                  <span>:</span>
                  <select value={m} onChange={(e) => setCl({ minute: Number(e.target.value) })} className="rounded border border-slate-300 px-1 font-bold">
                    {[0, 15, 30, 45].map((mv) => <option key={mv} value={mv}>{String(mv).padStart(2, '0')}</option>)}
                  </select>
                </div>
                <div className="flex items-center gap-1 text-[0.9em] font-bold">
                  <span className="box !h-[1.7em] !min-w-[2em]">{show && <span className="ans">{h}</span>}</span>
                  <span>giờ</span>
                  <span className="box !h-[1.7em] !min-w-[2em]">{show && <span className="ans">{String(m).padStart(2, '0')}</span>}</span>
                  <span>phút</span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
