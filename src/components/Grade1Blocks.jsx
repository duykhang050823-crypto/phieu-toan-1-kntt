import React from 'react'
import { Minus, Plus, RefreshCw } from 'lucide-react'
import Editable from './Editable'
import { Icon } from './icons'
import { readViNumber } from '../lib/math'
import { swapWordContext } from '../lib/generate'

export { readViNumber }

const WEEKDAYS = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật']

/* ==================== 1. KHUNG TẬP VIẾT SỐ (0–10) & DẤU (>, <, =) ==================== */
export function G1TraceNumBlock({ b, upd, ctx }) {
  const { show, lineArt } = ctx
  const chars = Array.isArray(b.chars) && b.chars.length ? b.chars : ['1', '2', '3', '4', '5']
  const repeat = Math.max(4, Math.min(8, Number(b.repeat) || 6))
  const gridColor = lineArt ? '#94a3b8' : '#7dd3fc'
  const baseColor = lineArt ? '#000000' : '#0284c7'

  const setPreset = (arr) => upd((x) => ({ ...x, chars: arr }))

  return (
    <div className="flex flex-col gap-[0.45em]">
      <div className="no-print mb-1 flex flex-wrap items-center gap-1" style={{ fontSize: '11px' }}>
        <span className="font-bold text-slate-500">Mẫu tập viết:</span>
        {[
          ['0–5', ['0', '1', '2', '3', '4', '5']],
          ['6–10', ['6', '7', '8', '9', '10']],
          ['Dấu >, <, =', ['>', '<', '=']],
          ['Dấu +, −, =', ['+', '−', '=']],
        ].map(([lb, arr]) => (
          <button
            key={lb}
            type="button"
            onClick={() => setPreset(arr)}
            className="cursor-pointer rounded-md border border-orange-200 bg-orange-50 px-2 py-0.5 font-bold text-orange-900 hover:bg-orange-100"
          >
            {lb}
          </button>
        ))}
        <span className="ml-1 font-bold text-slate-500">Số ô/dòng:</span>
        <button type="button" onClick={() => upd((x) => ({ ...x, repeat: Math.max(4, (x.repeat || 6) - 1) }))} className="tbtn !h-5 !w-5"><Minus size={11} /></button>
        <span className="font-extrabold text-slate-700">{repeat}</span>
        <button type="button" onClick={() => upd((x) => ({ ...x, repeat: Math.min(8, (x.repeat || 6) + 1) }))} className="tbtn !h-5 !w-5"><Plus size={11} /></button>
      </div>

      {chars.map((ch, rowIdx) => (
        <div key={rowIdx} className="flex items-center gap-[0.35em]">
          <div className="no-print flex flex-none items-center">
            <Editable
              value={String(ch)}
              onCommit={(t) => upd((x) => ({ ...x, chars: (x.chars || chars).map((c, j) => (j === rowIdx ? t.trim() || c : c)) }))}
              className="w-7 text-center text-xs font-extrabold text-orange-700"
            />
          </div>
          <svg
            viewBox={`0 0 ${repeat * 64} 56`}
            className="h-[3.1em] w-full max-w-full"
            aria-label={`Dòng tập viết ${ch}`}
          >
            {Array.from({ length: repeat }).map((_, colIdx) => {
              const x0 = colIdx * 64
              const isModel = colIdx === 0
              const isGuide = colIdx === 1 || colIdx === 2
              return (
                <g key={colIdx} transform={`translate(${x0}, 2)`}>
                  {/* Khung 4 ô ly tiểu học */}
                  <rect x="2" y="2" width="56" height="48" fill="#ffffff" stroke={baseColor} strokeWidth="1.2" />
                  {/* 3 đường ngang phụ + 3 đường dọc phụ chia 4 ô ly */}
                  {[14, 26, 38].map((y) => (
                    <line key={`h${y}`} x1="2" y1={y} x2="58" y2={y} stroke={gridColor} strokeWidth="0.7" />
                  ))}
                  {[16, 30, 44].map((x) => (
                    <line key={`v${x}`} x1={x} y1="2" x2={x} y2="50" stroke={gridColor} strokeWidth="0.7" />
                  ))}
                  {/* Đường kẻ đậm cơ sở */}
                  <line x1="2" y1="38" x2="58" y2="38" stroke={baseColor} strokeWidth="1.35" />

                  {/* Chữ/số mẫu đậm ở ô đầu, nét đứt mờ ở ô kế tiếp, chấm đặt bút ở ô sau */}
                  {isModel && (
                    <text
                      x="30"
                      y="36"
                      textAnchor="middle"
                      fontSize={String(ch).length > 1 ? '25' : '32'}
                      fontWeight="800"
                      fontFamily='"Baloo 2", Nunito, sans-serif'
                      fill={lineArt ? '#000000' : '#ea580c'}
                    >
                      {ch}
                    </text>
                  )}
                  {isGuide && (
                    <text
                      x="30"
                      y="36"
                      textAnchor="middle"
                      fontSize={String(ch).length > 1 ? '25' : '32'}
                      fontWeight="700"
                      fontFamily='"Baloo 2", Nunito, sans-serif'
                      fill={show ? 'rgba(225,29,72,0.22)' : 'none'}
                      stroke={show ? '#e11d48' : (lineArt ? '#64748b' : '#94a3b8')}
                      strokeWidth="1.3"
                      strokeDasharray="2.5 2.5"
                    >
                      {ch}
                    </text>
                  )}
                  {!isModel && !isGuide && (
                    show ? (
                      <text
                        x="30"
                        y="36"
                        textAnchor="middle"
                        fontSize={String(ch).length > 1 ? '25' : '32'}
                        fontWeight="700"
                        fontFamily='"Baloo 2", Nunito, sans-serif'
                        fill="#e11d48"
                        opacity="0.75"
                      >
                        {ch}
                      </text>
                    ) : (
                      <circle cx="16" cy="14" r="2.2" fill={lineArt ? '#475569' : '#fb923c'} />
                    )
                  )}
                </g>
              )
            })}
          </svg>
        </div>
      ))}
    </div>
  )
}

/* ==================== 2. SƠ ĐỒ TÁCH – GỘP SỐ ("MẤY VÀ MẤY") ==================== */
export function G1SplitMergeBlock({ b, upd, ctx }) {
  const { show, lineArt } = ctx
  const items = Array.isArray(b.items) && b.items.length ? b.items : [
    { total: 7, a: 4, b: 3, hide: 'total' },
    { total: 9, a: 5, b: 4, hide: 'b' },
    { total: 10, a: 6, b: 4, hide: 'a' },
  ]
  const shape = b.nodeShape === 'square' ? 'square' : 'circle'
  const setItem = (idx, patch) =>
    upd((x) => ({ ...x, items: (x.items || items).map((it, i) => (i === idx ? { ...it, ...patch } : it)) }))

  return (
    <div>
      <div className="no-print mb-1.5 flex flex-wrap items-center gap-1.5" style={{ fontSize: '11px' }}>
        <span className="font-bold text-slate-500">Hình ô số:</span>
        {[['circle', 'Hình tròn'], ['square', 'Ô vuông']].map(([k, lb]) => (
          <button
            key={k}
            type="button"
            onClick={() => upd((x) => ({ ...x, nodeShape: k }))}
            className={`cursor-pointer rounded-md border px-2 py-0.5 font-bold ${shape === k ? 'border-orange-500 bg-orange-100 text-orange-900' : 'border-slate-200 bg-white text-slate-600'}`}
          >
            {lb}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-start justify-around gap-[1.1em]">
        {items.map((it, idx) => {
          const total = Number(it.total) || 0
          const a = Number(it.a) || 0
          const bVal = Number(it.b) || 0
          const hide = it.hide || 'total'
          const ansTotal = a + bVal
          const ansA = Math.max(0, total - bVal)
          const ansB = Math.max(0, total - a)

          const renderNode = (cx, cy, val, ans, isHide, fill, field) => (
            <g>
              {shape === 'circle' ? (
                <circle cx={cx} cy={cy} r="23" fill={isHide || lineArt ? '#ffffff' : fill} stroke="#111827" strokeWidth="2.4" />
              ) : (
                <rect x={cx - 24} y={cy - 22} width="48" height="44" rx="9" fill={isHide || lineArt ? '#ffffff' : fill} stroke="#111827" strokeWidth="2.4" />
              )}
              <text
                x={cx}
                y={cy + 7}
                textAnchor="middle"
                fontSize="20"
                fontWeight="800"
                fontFamily='"Baloo 2", Nunito, sans-serif'
                fill={isHide ? (show ? '#e11d48' : (lineArt ? '#000000' : '#94a3b8')) : '#111827'}
              >
                {isHide ? (show ? ans : '?') : val}
              </text>
            </g>
          )

          return (
            <div key={idx} className="flex flex-col items-center">
              <svg viewBox="0 0 176 138" className="h-[8.2em] w-[10.5em]" aria-label={`Sơ đồ tách gộp ${total}`}>
                <path d="M88 50 C88 74, 42 72, 42 90" fill="none" stroke="#111827" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M88 50 C88 74, 134 72, 134 90" fill="none" stroke="#111827" strokeWidth="2.5" strokeLinecap="round" />
                {renderNode(88, 28, total, ansTotal, hide === 'total', '#ffedd5', 'total')}
                {renderNode(42, 112, a, ansA, hide === 'a', '#fef3c7', 'a')}
                {renderNode(134, 112, bVal, ansB, hide === 'b', '#fce7f3', 'b')}
              </svg>
              <div className="no-print mt-0.5 flex items-center gap-1 text-[10px]">
                <input
                  type="number" min={0} max={100} value={total} aria-label="Tổng"
                  onChange={(e) => { const t = Math.max(0, Math.min(100, Number(e.target.value) || 0)); setItem(idx, { total: t, b: Math.max(0, t - a) }) }}
                  className="w-10 rounded border border-slate-300 px-1 py-0.5 text-center font-bold"
                />
                <span>=</span>
                <input
                  type="number" min={0} max={100} value={a} aria-label="Phần 1"
                  onChange={(e) => { const na = Math.max(0, Math.min(100, Number(e.target.value) || 0)); setItem(idx, { a: na, total: na + bVal }) }}
                  className="w-10 rounded border border-slate-300 px-1 py-0.5 text-center font-bold"
                />
                <span>+</span>
                <input
                  type="number" min={0} max={100} value={bVal} aria-label="Phần 2"
                  onChange={(e) => { const nb = Math.max(0, Math.min(100, Number(e.target.value) || 0)); setItem(idx, { b: nb, total: a + nb }) }}
                  className="w-10 rounded border border-slate-300 px-1 py-0.5 text-center font-bold"
                />
                <button
                  type="button"
                  title="Đổi ô ẩn dấu ?"
                  onClick={() => setItem(idx, { hide: hide === 'total' ? 'a' : hide === 'a' ? 'b' : 'total' })}
                  className="cursor-pointer rounded border border-orange-300 bg-orange-50 px-1.5 py-0.5 font-extrabold text-orange-800 hover:bg-orange-100"
                >
                  ?
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}


/* ==================== 3. KHỐI ĐẾM HÌNH TRỰC QUAN (CHẤM TRÒN / QUE TÍNH / KHỐI LẬP PHƯƠNG) ==================== */
function VisualCountSvg({ mode, count, lineArt }) {
  const n = Math.max(0, Math.min(99, Number(count) || 0))
  const tens = Math.floor(n / 10)
  const ones = n % 10

  if (mode === 'sticks') {
    // Bó chục que tính + que lẻ
    const W = Math.max(180, tens * 36 + ones * 11 + 24)
    return (
      <svg viewBox={`0 0 ${W} 68`} className="h-[3.8em] max-w-full" aria-label={`${n} que tính`}>
        {Array.from({ length: tens }).map((_, t) => {
          const x = 10 + t * 36
          return (
            <g key={`t${t}`} transform={`translate(${x}, 4)`}>
              {[0, 3, 6, 9, 12, 15, 18, 21].map((dx, j) => (
                <rect key={j} x={dx} y="2" width="3.2" height="54" rx="1.2" fill={lineArt ? '#fff' : '#fde68a'} stroke="#111827" strokeWidth="1" />
              ))}
              {/* Dây chun buộc bó 10 que */}
              <rect x="-1" y="25" width="26.5" height="6" rx="2.5" fill={lineArt ? '#fff' : '#f97316'} stroke="#111827" strokeWidth="1.2" />
            </g>
          )
        })}
        {Array.from({ length: ones }).map((_, o) => {
          const x = 14 + tens * 36 + o * 10
          return (
            <rect key={`o${o}`} x={x} y="6" width="4.5" height="54" rx="1.5" fill={lineArt ? '#fff' : '#fb923c'} stroke="#111827" strokeWidth="1.2" />
          )
        })}
      </svg>
    )
  }

  if (mode === 'cubes') {
    // Thanh chục khối lập phương (10 ô xếp dọc) + khối lập phương đơn lẻ
    const W = Math.max(180, tens * 22 + Math.ceil(ones / 2) * 20 + 28)
    return (
      <svg viewBox={`0 0 ${W} 88`} className="h-[4.4em] max-w-full" aria-label={`${n} khối lập phương`}>
        {Array.from({ length: tens }).map((_, t) => {
          const x = 8 + t * 20
          return (
            <g key={`t${t}`}>
              {Array.from({ length: 10 }).map((__, r) => (
                <rect key={r} x={x} y={4 + r * 8} width="13" height="8" fill={lineArt ? '#fff' : '#fdba74'} stroke="#111827" strokeWidth="1.1" />
              ))}
            </g>
          )
        })}
        {Array.from({ length: ones }).map((_, o) => {
          const col = Math.floor(o / 5)
          const row = o % 5
          const x = 16 + tens * 20 + col * 18
          const y = 12 + row * 14
          return (
            <g key={`o${o}`}>
              <rect x={x} y={y} width="11" height="11" rx="1.5" fill={lineArt ? '#fff' : '#fb7185'} stroke="#111827" strokeWidth="1.2" />
            </g>
          )
        })}
      </svg>
    )
  }

  // Default: 'dots' — Chấm tròn xếp theo khung 5–10 dễ đếm
  const cols = n <= 5 ? Math.max(5, n) : 10
  const rows = Math.max(1, Math.ceil(n / cols))
  const W = cols * 24 + 12
  const H = rows * 24 + 12
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-[3.2em] max-w-full" aria-label={`${n} chấm tròn`}>
      {Array.from({ length: n }).map((_, i) => {
        const c = i % cols
        const r = Math.floor(i / cols)
        return (
          <circle
            key={i}
            cx={18 + c * 24}
            cy={18 + r * 24}
            r="8.5"
            fill={lineArt ? '#ffffff' : (r % 2 === 0 ? '#f97316' : '#f59e0b')}
            stroke="#111827"
            strokeWidth="1.8"
          />
        )
      })}
    </svg>
  )
}

export function G1CountVisualBlock({ b, upd, ctx }) {
  const { show, lineArt } = ctx
  const items = Array.isArray(b.items) && b.items.length ? b.items : [
    { mode: 'dots', count: 7, label: 'chấm tròn' },
    { mode: 'sticks', count: 24, label: 'que tính' },
    { mode: 'cubes', count: 35, label: 'khối lập phương' },
  ]
  const setItem = (idx, patch) =>
    upd((x) => ({ ...x, items: (x.items || items).map((it, i) => (i === idx ? { ...it, ...patch } : it)) }))

  return (
    <div className="flex flex-col gap-[0.75em]">
      {items.map((it, idx) => (
        <div key={idx} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white/80 px-3 py-2">
          <div className="flex flex-wrap items-center gap-3">
            <VisualCountSvg mode={it.mode || 'dots'} count={it.count} lineArt={lineArt} />
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 font-bold">
              <span>Có</span>
              <span className="box">{show && <span className="ans">{it.count}</span>}</span>
              <Editable value={it.label || ''} onCommit={(t) => setItem(idx, { label: t })} />
            </span>
            <span className="no-print inline-flex items-center gap-0.5 rounded-lg border border-slate-200 bg-slate-50 px-1 py-0.5 text-[10px]">
              <select
                value={it.mode || 'dots'}
                onChange={(e) => {
                  const m = e.target.value
                  const lb = m === 'dots' ? 'chấm tròn' : m === 'sticks' ? 'que tính' : 'khối lập phương'
                  setItem(idx, { mode: m, label: lb })
                }}
                className="cursor-pointer bg-transparent font-bold text-slate-700"
              >
                <option value="dots">Chấm tròn</option>
                <option value="sticks">Que tính</option>
                <option value="cubes">Lập phương</option>
              </select>
              <button type="button" onClick={() => setItem(idx, { count: Math.max(0, (Number(it.count) || 0) - 1) })} className="tbtn !h-5 !w-5"><Minus size={10} /></button>
              <input
                type="number" min={0} max={99} value={it.count}
                onChange={(e) => setItem(idx, { count: Math.max(0, Math.min(99, Number(e.target.value) || 0)) })}
                className="w-9 rounded border border-slate-300 bg-white text-center font-extrabold"
              />
              <button type="button" onClick={() => setItem(idx, { count: Math.min(99, (Number(it.count) || 0) + 1) })} className="tbtn !h-5 !w-5"><Plus size={10} /></button>
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}

/* ==================== 4. BẢNG CÁC SỐ TỪ 1 ĐẾN 100 (CÓ Ô ?) ==================== */
const TABLE_RANGES = [
  ['1-20', 1, 20],
  ['21-40', 21, 40],
  ['41-60', 41, 60],
  ['61-80', 61, 80],
  ['81-100', 81, 100],
  ['1-100', 1, 100],
]

export function G1Table100Block({ b, upd, ctx }) {
  const { show, lineArt } = ctx
  const rangeKey = b.range || '1-20'
  const [, start, end] = TABLE_RANGES.find(([k]) => k === rangeKey) || TABLE_RANGES[0]
  const blanks = Array.isArray(b.blanks) ? b.blanks : [3, 7, 12, 15, 19]
  const blankSet = new Set(blanks)

  const toggleCell = (num) => {
    const next = blankSet.has(num) ? blanks.filter((x) => x !== num) : [...blanks, num]
    upd((x) => ({ ...x, blanks: next }))
  }

  const randomizeBlanks = (s, e) => {
    const total = e - s + 1
    const count = Math.max(4, Math.round(total * 0.3))
    const picked = new Set()
    while (picked.size < count) {
      picked.add(s + Math.floor(Math.random() * total))
    }
    upd((x) => ({ ...x, blanks: [...picked] }))
  }

  const nums = Array.from({ length: end - start + 1 }, (_, i) => start + i)

  return (
    <div>
      <div className="no-print mb-1.5 flex flex-wrap items-center gap-1" style={{ fontSize: '11px' }}>
        <span className="font-bold text-slate-500">Phạm vi bảng:</span>
        {TABLE_RANGES.map(([k, s, e]) => (
          <button
            key={k}
            type="button"
            onClick={() => {
              const defBlanks = []
              for (let n = s; n <= e; n++) if (n % 4 === 0 || n % 7 === 0) defBlanks.push(n)
              upd((x) => ({ ...x, range: k, blanks: defBlanks }))
            }}
            className={`cursor-pointer rounded-md border px-2 py-0.5 font-bold ${rangeKey === k ? 'border-orange-500 bg-orange-100 text-orange-900' : 'border-slate-200 bg-white text-slate-600'}`}
          >
            {k}
          </button>
        ))}
        <button
          type="button"
          onClick={() => randomizeBlanks(start, end)}
          className="ml-1 cursor-pointer rounded-md border border-amber-300 bg-amber-50 px-2 py-0.5 font-bold text-amber-900 hover:bg-amber-100"
        >
          Đổi ô ? ngẫu nhiên
        </button>
        <span className="text-[10px] font-semibold text-slate-400">(Bấm vào ô bất kỳ để ẩn/hiện)</span>
      </div>

      <div className="grid grid-cols-10 overflow-hidden rounded-xl border-2 border-slate-800 bg-white">
        {nums.map((n) => {
          const isBlank = blankSet.has(n)
          return (
            <button
              key={n}
              type="button"
              onClick={() => toggleCell(n)}
              title="Bấm để ẩn/hiện số này thành ô trống ?"
              className={`flex items-center justify-center border border-slate-400 font-head font-extrabold transition-colors ${
                end - start > 40 ? 'h-[1.85em] text-[0.82em]' : 'h-[2.3em] text-[1.02em]'
              } ${
                isBlank
                  ? (lineArt ? 'bg-white' : 'bg-amber-50/80')
                  : (lineArt ? 'bg-white text-black' : 'bg-white text-slate-900 hover:bg-orange-50')
              }`}
            >
              {isBlank ? (
                show ? <span className="ans">{n}</span> : <span className="text-slate-300">?</span>
              ) : (
                <span>{n}</span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}


/* ==================== 5. BẢNG CHỤC – ĐƠN VỊ (VIẾT SỐ – ĐỌC SỐ) ==================== */
export function G1PlaceValueBlock({ b, upd, ctx }) {
  const { show, lineArt } = ctx
  const rows = Array.isArray(b.rows) && b.rows.length ? b.rows : [
    { num: 25, hide: ['write', 'read'] },
    { num: 41, hide: ['tens', 'ones', 'read'] },
    { num: 68, hide: ['tens', 'ones', 'write'] },
  ]
  const setRow = (idx, patch) =>
    upd((x) => ({ ...x, rows: (x.rows || rows).map((r, i) => (i === idx ? { ...r, ...patch } : r)) }))
  const toggleHide = (idx, col) => {
    const cur = rows[idx].hide || []
    const next = cur.includes(col) ? cur.filter((c) => c !== col) : [...cur, col]
    setRow(idx, { hide: next })
  }

  return (
    <div className="overflow-hidden rounded-xl border-2 border-slate-800 bg-white">
      <table className="w-full border-collapse text-center" style={{ fontSize: '0.9em' }}>
        <thead>
          <tr className={lineArt ? 'bg-white text-black' : 'bg-orange-100/90 text-orange-950'}>
            <th className="border-b-2 border-r border-slate-800 px-2 py-1.5 font-extrabold">Thanh chục &amp; Đơn vị</th>
            <th className="border-b-2 border-r border-slate-800 px-2 py-1.5 font-extrabold">Chục</th>
            <th className="border-b-2 border-r border-slate-800 px-2 py-1.5 font-extrabold">Đơn vị</th>
            <th className="border-b-2 border-r border-slate-800 px-2 py-1.5 font-extrabold">Viết số</th>
            <th className="border-b-2 border-slate-800 px-2 py-1.5 font-extrabold">Đọc số</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, idx) => {
            const num = Math.max(10, Math.min(99, Number(r.num) || 10))
            const chuc = Math.floor(num / 10)
            const dv = num % 10
            const hide = Array.isArray(r.hide) ? r.hide : []
            const cell = (col, val, wide = false) => {
              const isH = hide.includes(col)
              return (
                <td
                  onClick={() => toggleHide(idx, col)}
                  title="Bấm để ẩn/hiện ô này"
                  className={`cursor-pointer border-b border-r border-slate-400 px-2 py-1.5 font-bold last:border-r-0 ${wide ? 'text-left' : ''}`}
                >
                  {isH ? (
                    show ? <span className="ans">{val}</span> : <span className="text-slate-300">…………</span>
                  ) : (
                    <span>{val}</span>
                  )}
                </td>
              )
            }
            return (
              <tr key={idx}>
                <td className="border-b border-r border-slate-400 px-2 py-1.5">
                  <div className="flex items-center justify-center gap-1.5">
                    <VisualCountSvg mode="cubes" count={num} lineArt={lineArt} />
                    <input
                      type="number" min={10} max={99} value={num}
                      onClick={(e) => e.stopPropagation()}
                      onChange={(e) => setRow(idx, { num: Math.max(10, Math.min(99, Number(e.target.value) || 10)) })}
                      className="no-print w-11 rounded border border-orange-300 bg-orange-50 px-1 py-0.5 text-center text-xs font-extrabold text-orange-900"
                      title="Đổi số (10–99)"
                    />
                  </div>
                </td>
                {cell('tens', chuc)}
                {cell('ones', dv)}
                {cell('write', num)}
                {cell('read', readViNumber(num), true)}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

/* ==================== 6. ĐẶT TÍNH CỘNG / TRỪ KHÔNG NHỚ PV 100 ==================== */
export function G1VertNoCarryBlock({ b, upd, ctx }) {
  const { show, lineStyle } = ctx
  const items = Array.isArray(b.items) && b.items.length ? b.items : [
    { a: '34', b: '25', op: '+' },
    { a: '52', b: '6', op: '+' },
    { a: '68', b: '24', op: '−' },
    { a: '47', b: '5', op: '−' },
  ]
  const showCols = b.showCols !== false
  const setItem = (idx, patch) =>
    upd((x) => ({ ...x, items: (x.items || items).map((it, i) => (i === idx ? { ...it, ...patch } : it)) }))

  return (
    <div>
      <div className="no-print mb-1.5 flex items-center gap-2 text-[11px]">
        <label className="flex cursor-pointer items-center gap-1 font-bold text-slate-600">
          <input type="checkbox" checked={showCols} onChange={(e) => upd((x) => ({ ...x, showCols: e.target.checked }))} className="accent-orange-500" />
          Hiện nhãn cột Chục – Đơn vị
        </label>
      </div>
      <div className="flex flex-wrap justify-around gap-x-[2.2em] gap-y-[1.1em]">
        {items.map((it, idx) => {
          const na = Number(it.a) || 0
          const nb = Number(it.b) || 0
          const isSub = it.op === '−' || it.op === '-'
          const res = isSub ? na - nb : na + nb
          const pad2 = (v) => String(v).padStart(2, ' ').split('').slice(-2)
          const dA = pad2(it.a)
          const dB = pad2(it.b)
          const dR = res >= 0 ? pad2(res) : [' ', ' ']
          const carryWarn = isSub ? (na % 10 < nb % 10) : ((na % 10) + (nb % 10) > 9)

          return (
            <div key={idx} className="vcalc-grid-wrap flex flex-col items-center">
              {showCols && (
                <div
                  className="mb-1 grid items-center"
                  style={{ gridTemplateColumns: '1.1em repeat(2, minmax(28px, 1.45em))', columnGap: '6px' }}
                >
                  <span />
                  <span className="whitespace-nowrap text-center text-[10px] font-extrabold leading-none tracking-tight text-slate-500">CHỤC</span>
                  <span className="whitespace-nowrap text-center text-[10px] font-extrabold leading-none tracking-tight text-slate-500">ĐV</span>
                </div>
              )}
              <div className="vcalc-grid" style={{ gridTemplateColumns: '1.1em repeat(2, minmax(28px, 1.45em))', columnGap: '6px' }}>
                <button
                  type="button"
                  title="Bấm để đổi dấu + / −"
                  onClick={() => setItem(idx, { op: isSub ? '+' : '−' })}
                  className="vop-cell cursor-pointer"
                  style={{ gridColumn: 1, gridRow: '1 / span 2' }}
                >
                  {isSub ? '−' : '+'}
                </button>
                <div className="vrow-edit" style={{ gridColumn: '2 / span 2', gridRow: 1 }}>
                  <Editable value={String(it.a)} onCommit={(t) => setItem(idx, { a: t.replace(/\D/g, '').slice(0, 2) || '0' })} className="sr-edit" />
                  <div className="vdigits" style={{ gridTemplateColumns: 'repeat(2, minmax(28px, 1.45em))', columnGap: '6px' }}>
                    {dA.map((ch, ci) => <span key={ci} className="vdigit">{ch}</span>)}
                  </div>
                </div>
                <div className="vrow-edit" style={{ gridColumn: '2 / span 2', gridRow: 2 }}>
                  <Editable value={String(it.b)} onCommit={(t) => setItem(idx, { b: t.replace(/\D/g, '').slice(0, 2) || '0' })} className="sr-edit" />
                  <div className="vdigits" style={{ gridTemplateColumns: 'repeat(2, minmax(28px, 1.45em))', columnGap: '6px' }}>
                    {dB.map((ch, ci) => <span key={ci} className="vdigit">{ch}</span>)}
                  </div>
                </div>
              </div>
              <div className="vline w-full" />
              <div
                className={`vans ${lineStyle === 'oly4' ? 'oly4-box' : 'grid-paper'}`}
                style={{ minHeight: '11.5mm', display: 'grid', gridTemplateColumns: '1.1em repeat(2, minmax(28px, 1.45em))', columnGap: '6px', alignItems: 'center' }}
              >
                {show && dR.map((ch, ci) => (
                  <span key={ci} className="vdigit ans" style={{ gridColumn: ci + 2 }}>{ch}</span>
                ))}
              </div>
              {carryWarn && (
                <span className="no-print mt-0.5 rounded bg-rose-100 px-1.5 py-0.5 text-[9px] font-bold text-rose-700">
                  Có nhớ (nên đổi số)
                </span>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}


/* ==================== 7. KHUNG DÃY 5 Ô PHÉP TÍNH CÓ LỜI VĂN LỚP 1 ==================== */
export function G1Word5BoxBlock({ b, upd, ctx }) {
  const { show, lineArt } = ctx
  const na = Number(b.a) || 0
  const nb = Number(b.b) || 0
  const isSub = b.op === '−' || b.op === '-'
  const opStr = isSub ? '−' : '+'
  const res = isSub ? Math.max(0, na - nb) : na + nb
  const unit = b.unit || 'quả táo'
  const showOp = !!b.showOp

  return (
    <div className="flex flex-col gap-[0.65em]">
      {b.visualIcon && na <= 10 && nb <= 10 && (
        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-dashed border-orange-200 bg-orange-50/40 px-3 py-1.5">
          <div className="flex flex-wrap items-center gap-1">
            {Array.from({ length: na }).map((_, i) => (
              <span key={`a${i}`} className="relative inline-flex">
                <Icon name={b.visualIcon} size="1.5em" lineArt={lineArt} />
                {isSub && i >= na - nb && (
                  <span className="pointer-events-none absolute inset-0 flex items-center justify-center font-extrabold text-rose-600">✕</span>
                )}
              </span>
            ))}
          </div>
          {!isSub && nb > 0 && (
            <>
              <span className="font-head text-[1.1em] font-extrabold text-orange-600">+</span>
              <div className="flex flex-wrap items-center gap-1">
                {Array.from({ length: nb }).map((_, i) => (
                  <Icon key={`b${i}`} name={b.visualIcon} size="1.5em" lineArt={lineArt} />
                ))}
              </div>
            </>
          )}
        </div>
      )}

      <div>
        <Editable
          value={b.text || 'Lan có 5 quả táo. Mẹ cho Lan thêm 3 quả táo. Hỏi Lan có tất cả mấy quả táo?'}
          multiline
          onCommit={(t) => upd((x) => ({ ...x, text: t }))}
        />
      </div>

      {/* Dãy 5 ô vuông to chuẩn Toán 1 KNTT: showOp=true (Hoạt động) cho sẵn dấu; showOp=false (Luyện tập) ẩn cả dấu */}
      <div className="flex flex-wrap items-center gap-[0.45em] py-1">
        <span className="box !min-w-[2.7em] !h-[2.4em] font-head text-[1.1em] font-extrabold">
          {show && <span className="ans">{na}</span>}
        </span>
        {showOp ? (
          <span className="box box-given !min-w-[2.3em] !h-[2.4em] font-head text-[1.15em] font-extrabold">
            {opStr}
          </span>
        ) : (
          <span className="box !min-w-[2.3em] !h-[2.4em] font-head text-[1.15em] font-extrabold">
            {show && <span className="ans">{opStr}</span>}
          </span>
        )}
        <span className="box !min-w-[2.7em] !h-[2.4em] font-head text-[1.1em] font-extrabold">
          {show && <span className="ans">{nb}</span>}
        </span>
        <span className="box box-given !min-w-[2.2em] !h-[2.4em] font-head text-[1.15em] font-extrabold">
          =
        </span>
        <span className="box !min-w-[2.8em] !h-[2.4em] font-head text-[1.1em] font-extrabold">
          {show && <span className="ans">{res}</span>}
        </span>

        {/* Bộ chỉnh nhanh số liệu (ẩn khi in) */}
        <span className="no-print ml-2 inline-flex items-center gap-1 rounded-lg border border-orange-200 bg-orange-50 px-2 py-0.5 text-[11px]">
          <input type="number" min={0} max={99} value={na} onChange={(e) => upd((x) => ({ ...x, a: Number(e.target.value) || 0 }))} className="w-10 rounded border border-slate-300 bg-white text-center font-bold" />
          <button type="button" onClick={() => upd((x) => ({ ...x, op: isSub ? '+' : '−' }))} className="cursor-pointer rounded bg-white px-1.5 font-extrabold text-orange-700">{opStr}</button>
          <input type="number" min={0} max={99} value={nb} onChange={(e) => upd((x) => ({ ...x, b: Number(e.target.value) || 0 }))} className="w-10 rounded border border-slate-300 bg-white text-center font-bold" />
          <button type="button" onClick={() => upd((x) => ({ ...x, showOp: !x.showOp }))} className="cursor-pointer rounded border border-orange-300 bg-white px-1.5 font-bold text-orange-800" title="Bật/tắt hiện sẵn dấu phép tính">
            {showOp ? 'Hiện dấu' : 'Ẩn dấu'}
          </button>
          <button
            type="button"
            onClick={() => upd((x) => swapWordContext(x))}
            title="Đổi nhanh tên nhân vật (Nam, Mai, Việt, Mi, Rô-bốt) & đồ vật, giữ nguyên số liệu"
            className="inline-flex cursor-pointer items-center gap-1 rounded border border-sky-300 bg-sky-50 px-1.5 py-0.5 font-bold text-sky-800 hover:bg-sky-100"
          >
            <RefreshCw size={10} /> Đổi ngữ cảnh
          </button>
        </span>
      </div>

      {/* 1 dòng ngắn Trả lời */}
      <div className="flex flex-wrap items-center gap-[0.4em]">
        <Editable
          value={b.replyPrefix || 'Trả lời: Có tất cả'}
          onCommit={(t) => upd((x) => ({ ...x, replyPrefix: t }))}
          className="font-bold"
        />
        <span className="box !min-w-[2.6em] !h-[2em]">
          {show && <span className="ans">{res}</span>}
        </span>
        <Editable
          value={`${unit}.`}
          onCommit={(t) => upd((x) => ({ ...x, unit: t.replace(/\.$/, '') }))}
        />
      </div>
    </div>
  )
}

/* ==================== 8. NHẬN DIỆN HÌNH PHẲNG & HÌNH KHỐI LỚP 1 ==================== */
export function G1ShapesBlock({ b, upd, ctx }) {
  const { show, lineArt } = ctx
  const mode = b.mode === 'solid' ? 'solid' : 'flat'
  const flatCounts = b.flatCounts || { square: 2, circle: 3, triangle: 2, rect: 2 }
  const solidCounts = b.solidCounts || { cube: 3, box: 2 }

  const setFlat = (k, v) => upd((x) => ({ ...x, flatCounts: { ...(x.flatCounts || flatCounts), [k]: Math.max(0, Math.min(8, v)) } }))
  const setSolid = (k, v) => upd((x) => ({ ...x, solidCounts: { ...(x.solidCounts || solidCounts), [k]: Math.max(0, Math.min(8, v)) } }))

  return (
    <div>
      <div className="no-print mb-2 flex flex-wrap items-center gap-1.5" style={{ fontSize: '11px' }}>
        <span className="font-bold text-slate-500">Chủ đề hình:</span>
        {[['flat', 'Hình phẳng (Vuông, Tròn, Tam giác, Chữ nhật)'], ['solid', 'Hình khối (Lập phương, Hộp chữ nhật)']].map(([k, lb]) => (
          <button
            key={k}
            type="button"
            onClick={() => upd((x) => ({ ...x, mode: k }))}
            className={`cursor-pointer rounded-md border px-2 py-0.5 font-bold ${mode === k ? 'border-orange-500 bg-orange-100 text-orange-900' : 'border-slate-200 bg-white text-slate-600'}`}
          >
            {lb}
          </button>
        ))}
      </div>

      {mode === 'flat' ? (
        <div className="flex flex-col gap-3">
          {/* Khu vực vẽ các hình phẳng trực quan */}
          <div className="flex flex-wrap items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white/80 p-3">
            {Array.from({ length: flatCounts.square }).map((_, i) => (
              <svg key={`sq${i}`} viewBox="0 0 44 44" className="h-[2.6em] w-[2.6em]">
                <rect x="5" y="5" width="34" height="34" rx="2" fill={lineArt ? '#fff' : '#fb923c'} stroke="#111827" strokeWidth="2.4" />
              </svg>
            ))}
            {Array.from({ length: flatCounts.circle }).map((_, i) => (
              <svg key={`ci${i}`} viewBox="0 0 44 44" className="h-[2.6em] w-[2.6em]">
                <circle cx="22" cy="22" r="17" fill={lineArt ? '#fff' : '#facc15'} stroke="#111827" strokeWidth="2.4" />
              </svg>
            ))}
            {Array.from({ length: flatCounts.triangle }).map((_, i) => (
              <svg key={`tr${i}`} viewBox="0 0 48 44" className="h-[2.6em] w-[2.8em]">
                <polygon points="24,4 44,39 4,39" fill={lineArt ? '#fff' : '#4ade80'} stroke="#111827" strokeWidth="2.4" strokeLinejoin="round" />
              </svg>
            ))}
            {Array.from({ length: flatCounts.rect }).map((_, i) => (
              <svg key={`re${i}`} viewBox="0 0 60 40" className="h-[2.4em] w-[3.5em]">
                <rect x="4" y="6" width="52" height="28" rx="2" fill={lineArt ? '#fff' : '#60a5fa'} stroke="#111827" strokeWidth="2.4" />
              </svg>
            ))}
          </div>

          {/* Hàng đếm từng hình */}
          <div className="grid grid-cols-2 gap-2">
            {[
              ['square', 'hình vuông', <rect key="s" x="4" y="4" width="24" height="24" fill={lineArt ? '#fff' : '#fb923c'} stroke="#111827" strokeWidth="2.2" />],
              ['circle', 'hình tròn', <circle key="c" cx="16" cy="16" r="12" fill={lineArt ? '#fff' : '#facc15'} stroke="#111827" strokeWidth="2.2" />],
              ['triangle', 'hình tam giác', <polygon key="t" points="16,3 29,28 3,28" fill={lineArt ? '#fff' : '#4ade80'} stroke="#111827" strokeWidth="2.2" strokeLinejoin="round" />],
              ['rect', 'hình chữ nhật', <rect key="r" x="2" y="7" width="28" height="18" fill={lineArt ? '#fff' : '#60a5fa'} stroke="#111827" strokeWidth="2.2" />],
            ].map(([k, lb, svgEl]) => (
              <div key={k} className="flex items-center gap-2">
                <svg viewBox="0 0 32 32" className="h-[1.6em] w-[1.6em] flex-none">{svgEl}</svg>
                <span>Có</span>
                <span className="box !min-w-[2.2em] !h-[2em]">{show && <span className="ans">{flatCounts[k]}</span>}</span>
                <span>{lb}</span>
                <span className="no-print ml-auto inline-flex gap-0.5">
                  <button type="button" onClick={() => setFlat(k, flatCounts[k] - 1)} className="tbtn !h-5 !w-5"><Minus size={10} /></button>
                  <button type="button" onClick={() => setFlat(k, flatCounts[k] + 1)} className="tbtn !h-5 !w-5"><Plus size={10} /></button>
                </span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-center gap-4 rounded-xl border border-slate-200 bg-white/80 p-3">
            {Array.from({ length: solidCounts.cube }).map((_, i) => (
              <Icon key={`cu${i}`} name="cube" size="3.1em" lineArt={lineArt} />
            ))}
            {Array.from({ length: solidCounts.box }).map((_, i) => (
              <Icon key={`bx${i}`} name="box" size="3.4em" lineArt={lineArt} />
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[
              ['cube', 'khối lập phương'],
              ['box', 'khối hộp chữ nhật'],
            ].map(([k, lb]) => (
              <div key={k} className="flex items-center gap-2">
                <Icon name={k} size="1.8em" lineArt={lineArt} />
                <span>Có</span>
                <span className="box !min-w-[2.2em] !h-[2em]">{show && <span className="ans">{solidCounts[k]}</span>}</span>
                <span>{lb}</span>
                <span className="no-print ml-auto inline-flex gap-0.5">
                  <button type="button" onClick={() => setSolid(k, solidCounts[k] - 1)} className="tbtn !h-5 !w-5"><Minus size={10} /></button>
                  <button type="button" onClick={() => setSolid(k, solidCounts[k] + 1)} className="tbtn !h-5 !w-5"><Plus size={10} /></button>
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

/* ==================== 9. THƯỚC ĐO CM TRỰC QUAN (0–15 CM) ==================== */
export function G1RulerCmBlock({ b, upd, ctx }) {
  const { show, lineArt } = ctx
  const items = Array.isArray(b.items) && b.items.length ? b.items : [
    { obj: 'pencil', len: 8, label: 'Bút chì dài' },
    { obj: 'ribbon', len: 11, label: 'Băng giấy dài' },
  ]
  const setItem = (idx, patch) =>
    upd((x) => ({ ...x, items: (x.items || items).map((it, i) => (i === idx ? { ...it, ...patch } : it)) }))

  return (
    <div className="flex flex-col gap-[0.9em]">
      {items.map((it, idx) => {
        const len = Math.max(1, Math.min(14, Number(it.len) || 7))
        const pxPerCm = 24
        const x0 = 18
        const objW = len * pxPerCm

        return (
          <div key={idx} className="flex flex-col gap-1.5 rounded-xl border border-slate-200 bg-white/80 p-2.5">
            <svg viewBox="0 0 410 88" className="h-[5.2em] w-full max-w-[460px]" aria-label={`Thước đo ${len} cm`}>
              {/* Vật cần đo đặt sát vạch 0 */}
              {it.obj === 'ribbon' ? (
                <rect x={x0} y="10" width={objW} height="20" rx="3" fill={lineArt ? '#fff' : '#fb7185'} stroke="#111827" strokeWidth="2" />
              ) : (
                <g>
                  <rect x={x0} y="11" width={Math.max(12, objW - 14)} height="18" rx="2" fill={lineArt ? '#fff' : '#facc15'} stroke="#111827" strokeWidth="2" />
                  <polygon points={`${x0 + objW - 14},11 ${x0 + objW},20 ${x0 + objW - 14},29`} fill={lineArt ? '#fff' : '#fde68a'} stroke="#111827" strokeWidth="2" strokeLinejoin="round" />
                  <polygon points={`${x0 + objW - 5},17 ${x0 + objW},20 ${x0 + objW - 5},23`} fill="#111827" />
                </g>
              )}

              {/* Đường gióng nét đứt xuống vạch 0 và vạch kết quả */}
              <line x1={x0} y1="30" x2={x0} y2="42" stroke="#111827" strokeWidth="1.3" strokeDasharray="3 2" />
              <line x1={x0 + objW} y1="30" x2={x0 + objW} y2="42" stroke={lineArt ? '#000' : '#ea580c'} strokeWidth="1.5" strokeDasharray="3 2" />

              {/* Thước kẻ 0–15 cm */}
              <rect x="8" y="42" width="394" height="40" rx="5" fill={lineArt ? '#fff' : '#ffedd5'} stroke="#111827" strokeWidth="2" />
              {Array.from({ length: 16 }).map((_, cm) => {
                const x = x0 + cm * pxPerCm
                return (
                  <g key={cm}>
                    <line x1={x} y1="42" x2={x} y2="57" stroke="#111827" strokeWidth="1.8" />
                    {cm < 15 && (
                      <line x1={x + pxPerCm / 2} y1="42" x2={x + pxPerCm / 2} y2="51" stroke="#111827" strokeWidth="1" />
                    )}
                    <text x={x} y="73" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#111827">{cm}</text>
                  </g>
                )
              })}
              <text x="396" y="75" textAnchor="end" fontSize="9.5" fontWeight="800" fill="#111827">cm</text>
            </svg>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 font-bold">
                <Editable value={it.label || 'Bút chì dài'} onCommit={(t) => setItem(idx, { label: t })} />
                <span className="box !min-w-[2.4em] !h-[2em]">{show && <span className="ans">{len}</span>}</span>
                <span>cm.</span>
              </div>
              <div className="no-print flex items-center gap-1.5 text-[11px]">
                <select value={it.obj || 'pencil'} onChange={(e) => setItem(idx, { obj: e.target.value, label: e.target.value === 'ribbon' ? 'Băng giấy dài' : 'Bút chì dài' })} className="rounded border border-slate-200 px-1 py-0.5 font-bold">
                  <option value="pencil">Bút chì</option>
                  <option value="ribbon">Băng giấy</option>
                </select>
                <input type="range" min={1} max={14} value={len} onChange={(e) => setItem(idx, { len: Number(e.target.value) })} className="w-20 accent-orange-500" />
                <span className="font-extrabold text-orange-700">{len} cm</span>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ==================== 10. ĐỒNG HỒ XEM GIỜ ĐÚNG (KIM DÀI LUÔN CHỈ SỐ 12) ==================== */
export function G1ClockHourBlock({ b, upd, ctx }) {
  const { show, lineArt } = ctx
  const clocks = Array.isArray(b.clocks) && b.clocks.length ? b.clocks : [
    { hour: 7 }, { hour: 9 }, { hour: 2 },
  ]
  const setClock = (idx, h) => {
    const clamped = ((h - 1 + 12) % 12) + 1
    upd((x) => ({ ...x, clocks: (x.clocks || clocks).map((c, i) => (i === idx ? { ...c, hour: clamped } : c)) }))
  }

  return (
    <div className="flex flex-wrap items-start justify-around gap-[1.2em]">
      {clocks.map((c, idx) => {
        const hour = Math.max(1, Math.min(12, Number(c.hour) || 12))
        const hourDeg = (hour % 12) * 30
        return (
          <div key={idx} className="flex flex-col items-center gap-1.5">
            <svg viewBox="0 0 150 150" className="h-[8.5em] w-[8.5em]" aria-label={`Đồng hồ ${hour} giờ đúng`}>
              <circle cx="75" cy="75" r="68" fill={lineArt ? '#ffffff' : '#ffedd5'} stroke="#111827" strokeWidth="3.2" />
              <circle cx="75" cy="75" r="61" fill="#ffffff" stroke={lineArt ? '#111827' : '#f97316'} strokeWidth="1.6" />
              {Array.from({ length: 12 }).map((_, i) => {
                const n = i + 1
                const a = (n * 30 - 90) * (Math.PI / 180)
                return (
                  <g key={n}>
                    <line
                      x1={75 + 54 * Math.cos(a)} y1={75 + 54 * Math.sin(a)}
                      x2={75 + 60 * Math.cos(a)} y2={75 + 60 * Math.sin(a)}
                      stroke="#111827" strokeWidth="2.4"
                    />
                    <text
                      x={75 + 42 * Math.cos(a)}
                      y={75 + 42 * Math.sin(a) + 5.5}
                      textAnchor="middle"
                      fontSize="15"
                      fontWeight="800"
                      fontFamily='"Baloo 2", Nunito, sans-serif'
                      fill="#111827"
                    >
                      {n}
                    </text>
                  </g>
                )
              })}
              {/* Kim dài (phút) luôn chỉ đúng số 12 */}
              <line x1="75" y1="75" x2="75" y2="24" stroke={lineArt ? '#000000' : '#0284c7'} strokeWidth="3.6" strokeLinecap="round" />
              {/* Kim ngắn (giờ) */}
              <line x1="75" y1="75" x2="75" y2="41" stroke={lineArt ? '#000000' : '#dc2626'} strokeWidth="5.2" strokeLinecap="round" transform={`rotate(${hourDeg} 75 75)`} />
              <circle cx="75" cy="75" r="5" fill="#111827" />
            </svg>
            <div className="flex items-center gap-1.5 font-extrabold">
              <span className="box !min-w-[2.4em] !h-[2em]">{show && <span className="ans">{hour}</span>}</span>
              <span>giờ{c.period ? ` ${c.period}` : ''}</span>
            </div>
            <div className="no-print flex items-center gap-1 text-[10px]">
              <button type="button" onClick={() => setClock(idx, hour - 1)} className="tbtn !h-5 !w-5"><Minus size={11} /></button>
              <span className="font-extrabold text-orange-800">{hour}h</span>
              <button type="button" onClick={() => setClock(idx, hour + 1)} className="tbtn !h-5 !w-5"><Plus size={11} /></button>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ==================== 11. TỜ LỊCH BÓC NGÀY & CHUỖI 7 NGÀY TRONG TUẦN ==================== */
export function G1CalendarWeekBlock({ b, upd, ctx }) {
  const { show, lineArt } = ctx
  const mode = b.mode === 'week' ? 'week' : 'calendar'
  const month = Math.max(1, Math.min(12, Number(b.month) || 4))
  const day = Math.max(2, Math.min(28, Number(b.day) || 15))
  const wdIdx = Math.max(0, Math.min(6, Number(b.wdIdx) ?? 2)) // 0=Thứ Hai .. 6=Chủ nhật
  const blanks = Array.isArray(b.blanks) ? b.blanks : [1, 4, 6]

  const toggleDayBlank = (i) => {
    const next = blanks.includes(i) ? blanks.filter((x) => x !== i) : [...blanks, i]
    upd((x) => ({ ...x, blanks: next }))
  }

  return (
    <div>
      <div className="no-print mb-2 flex flex-wrap items-center gap-1.5" style={{ fontSize: '11px' }}>
        <span className="font-bold text-slate-500">Chế độ:</span>
        {[['calendar', 'Tờ lịch bóc ngày'], ['week', 'Chuỗi 7 ngày trong tuần']].map(([k, lb]) => (
          <button
            key={k}
            type="button"
            onClick={() => upd((x) => ({ ...x, mode: k }))}
            className={`cursor-pointer rounded-md border px-2 py-0.5 font-bold ${mode === k ? 'border-orange-500 bg-orange-100 text-orange-900' : 'border-slate-200 bg-white text-slate-600'}`}
          >
            {lb}
          </button>
        ))}
        {mode === 'calendar' && (
          <>
            <label className="ml-1 flex items-center gap-1 font-bold">
              Tháng
              <input type="number" min={1} max={12} value={month} onChange={(e) => upd((x) => ({ ...x, month: Number(e.target.value) || 1 }))} className="w-10 rounded border border-slate-300 px-1 text-center" />
            </label>
            <label className="flex items-center gap-1 font-bold">
              Ngày
              <input type="number" min={2} max={28} value={day} onChange={(e) => upd((x) => ({ ...x, day: Number(e.target.value) || 2 }))} className="w-10 rounded border border-slate-300 px-1 text-center" />
            </label>
            <select value={wdIdx} onChange={(e) => upd((x) => ({ ...x, wdIdx: Number(e.target.value) }))} className="rounded border border-slate-300 px-1 py-0.5 font-bold">
              {WEEKDAYS.map((w, i) => <option key={w} value={i}>{w}</option>)}
            </select>
          </>
        )}
      </div>

      {mode === 'calendar' ? (
        <div className="flex flex-wrap items-center gap-5">
          {/* SVG Tờ lịch bóc */}
          <svg viewBox="0 0 130 144" className="h-[8.2em] w-[7.4em] flex-none" aria-label={`Tờ lịch ${WEEKDAYS[wdIdx]} ngày ${day} tháng ${month}`}>
            <rect x="6" y="14" width="118" height="124" rx="12" fill="#ffffff" stroke="#111827" strokeWidth="2.6" />
            <path d="M6 26 Q6 14 18 14 L112 14 Q124 14 124 26 L124 44 L6 44 Z" fill={lineArt ? '#ffffff' : '#f97316'} stroke="#111827" strokeWidth="2.4" />
            {/* 2 khoen gáy lịch */}
            <rect x="30" y="5" width="10" height="18" rx="4" fill={lineArt ? '#fff' : '#334155'} stroke="#111827" strokeWidth="2" />
            <rect x="90" y="5" width="10" height="18" rx="4" fill={lineArt ? '#fff' : '#334155'} stroke="#111827" strokeWidth="2" />
            <text x="65" y="34" textAnchor="middle" fontSize="14" fontWeight="800" fill={lineArt ? '#000000' : '#ffffff'}>
              THÁNG {month}
            </text>
            <text x="65" y="96" textAnchor="middle" fontSize="48" fontWeight="800" fontFamily='"Baloo 2", Nunito, sans-serif' fill={lineArt ? '#000000' : '#ea580c'}>
              {day}
            </text>
            <text x="65" y="124" textAnchor="middle" fontSize="15" fontWeight="800" fill="#111827">
              {WEEKDAYS[wdIdx]}
            </text>
          </svg>

          {/* 3 câu hỏi Hôm nay – Hôm qua – Ngày mai */}
          <div className="flex flex-1 flex-col gap-2 font-bold">
            <div className="flex flex-wrap items-center gap-1.5">
              <span>• Hôm nay là</span>
              <span className="box box-wide !h-[1.95em]">{show && <span className="ans">{WEEKDAYS[wdIdx]}</span>}</span>
              <span>, ngày</span>
              <span className="box !min-w-[2.2em] !h-[1.95em]">{show && <span className="ans">{day}</span>}</span>
              <span>tháng {month}.</span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span>• Hôm qua là</span>
              <span className="box box-wide !h-[1.95em]">{show && <span className="ans">{WEEKDAYS[(wdIdx + 6) % 7]}</span>}</span>
              <span>, ngày</span>
              <span className="box !min-w-[2.2em] !h-[1.95em]">{show && <span className="ans">{day - 1}</span>}</span>.
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span>• Ngày mai là</span>
              <span className="box box-wide !h-[1.95em]">{show && <span className="ans">{WEEKDAYS[(wdIdx + 1) % 7]}</span>}</span>
              <span>, ngày</span>
              <span className="box !min-w-[2.2em] !h-[1.95em]">{show && <span className="ans">{day + 1}</span>}</span>.
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-center gap-1.5 py-1">
          {WEEKDAYS.map((w, i) => {
            const isBlank = blanks.includes(i)
            return (
              <React.Fragment key={w}>
                <button
                  type="button"
                  onClick={() => toggleDayBlank(i)}
                  title="Bấm để ẩn/hiện thứ này"
                  className={`flex min-w-[5.2em] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-slate-800 px-2 py-2 font-head text-[0.88em] font-extrabold transition-colors ${
                    isBlank
                      ? (lineArt ? 'bg-white' : 'bg-amber-50')
                      : (lineArt ? 'bg-white text-black' : 'bg-orange-100 text-orange-950')
                  }`}
                >
                  {isBlank ? (show ? <span className="ans">{w}</span> : <span className="text-slate-400">?</span>) : w}
                </button>
                {i < 6 && <span className="font-extrabold text-slate-500">→</span>}
              </React.Fragment>
            )
          })}
        </div>
      )}
    </div>
  )
}

/* ==================== 12. KHỐI SO SÁNH TRỰC QUAN (>, <, =) ==================== */
export function G1VisualCompareBlock({ b, upd, ctx }) {
  const { show, lineArt } = ctx
  const mode = b.mode === 'numbers' ? 'numbers' : 'icons'
  const items = Array.isArray(b.items) && b.items.length ? b.items : [
    { left: 5, right: 3, iconL: 'apple', iconR: 'apple' },
    { left: 4, right: 6, iconL: 'flower', iconR: 'flower' },
  ]
  const setItem = (idx, patch) =>
    upd((x) => ({ ...x, items: (x.items || items).map((it, i) => (i === idx ? { ...it, ...patch } : it)) }))

  return (
    <div>
      <div className="no-print mb-1.5 flex items-center gap-1.5" style={{ fontSize: '11px' }}>
        <span className="font-bold text-slate-500">Kiểu so sánh:</span>
        {[['icons', 'Đếm hình trực quan (0–10)'], ['numbers', 'So sánh số (0–100)']].map(([k, lb]) => (
          <button
            key={k}
            type="button"
            onClick={() => upd((x) => ({ ...x, mode: k }))}
            className={`cursor-pointer rounded-md border px-2 py-0.5 font-bold ${mode === k ? 'border-orange-500 bg-orange-100 text-orange-900' : 'border-slate-200 bg-white text-slate-600'}`}
          >
            {lb}
          </button>
        ))}
      </div>

      <div className={`grid gap-3 ${mode === 'numbers' ? 'grid-cols-2' : 'grid-cols-1'}`}>
        {items.map((it, idx) => {
          const l = Number(it.left) || 0
          const r = Number(it.right) || 0
          const sym = l > r ? '>' : l < r ? '<' : '='
          return (
            <div key={idx} className="flex items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white/80 px-3 py-2">
              {mode === 'icons' ? (
                <>
                  <div className="flex min-h-[3.2em] flex-1 flex-wrap items-center justify-center gap-1 rounded-xl border-2 border-dashed border-orange-300 bg-orange-50/40 p-1.5">
                    {Array.from({ length: Math.min(10, Math.max(0, l)) }).map((_, k) => (
                      <Icon key={k} name={it.iconL || 'apple'} size="1.65em" lineArt={lineArt} />
                    ))}
                  </div>
                  <span className="box box-circle !h-[2.3em] !w-[2.3em] flex-none font-head text-[1.15em] font-extrabold">
                    {show && <span className="ans">{sym}</span>}
                  </span>
                  <div className="flex min-h-[3.2em] flex-1 flex-wrap items-center justify-center gap-1 rounded-xl border-2 border-dashed border-amber-300 bg-amber-50/40 p-1.5">
                    {Array.from({ length: Math.min(10, Math.max(0, r)) }).map((_, k) => (
                      <Icon key={k} name={it.iconR || 'apple'} size="1.65em" lineArt={lineArt} />
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <span className="box box-given !min-w-[2.8em] !h-[2.3em] font-head text-[1.15em] font-extrabold">{l}</span>
                  <span className="box box-circle !h-[2.3em] !w-[2.3em] font-head text-[1.15em] font-extrabold">
                    {show && <span className="ans">{sym}</span>}
                  </span>
                  <span className="box box-given !min-w-[2.8em] !h-[2.3em] font-head text-[1.15em] font-extrabold">{r}</span>
                </>
              )}
              <span className="no-print flex flex-none items-center gap-1 text-[10px]">
                <input
                  type="number" min={0} max={mode === 'icons' ? 10 : 100} value={l}
                  onChange={(e) => setItem(idx, { left: Number(e.target.value) || 0 })}
                  className="w-10 rounded border border-slate-300 px-1 py-0.5 text-center font-bold"
                />
                <span>vs</span>
                <input
                  type="number" min={0} max={mode === 'icons' ? 10 : 100} value={r}
                  onChange={(e) => setItem(idx, { right: Number(e.target.value) || 0 })}
                  className="w-10 rounded border border-slate-300 px-1 py-0.5 text-center font-bold"
                />
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}


/* ==================== 13. KHUNG "KHÁM PHÁ / QUAN SÁT MẪU" CHUẨN SGK TOÁN 1 KNTT ==================== */
export function G1ExploreModelBlock({ b, upd, ctx }) {
  const { show, lineArt } = ctx
  const mt = b.modelType || 'count'
  const cardCls = `rounded-2xl border-2 p-3 ${lineArt ? 'border-black bg-white' : 'border-amber-300 bg-amber-50/45'}`
  const pillCls = `inline-flex items-center rounded-full px-2.5 py-0.5 text-[0.75em] font-extrabold ${lineArt ? 'border border-black bg-white text-black' : 'bg-amber-500 text-white'}`

  const renderVisual = () => {
    if (mt === 'count') {
      const n = Math.max(1, Math.min(10, Number(b.sampleNum) || 4))
      return (
        <div className="flex flex-wrap items-center justify-around gap-3 rounded-xl border border-slate-200 bg-white p-2.5">
          <VisualCountSvg mode="dots" count={n} lineArt={lineArt} />
          <span className="font-head text-[1.2em] font-extrabold text-amber-600">→</span>
          <div className="flex items-center gap-2 font-bold">
            <span className="box box-given !h-[2.2em] !min-w-[2.4em] font-head text-[1.2em] font-extrabold">{n}</span>
            <span className="text-[0.95em]">Đọc là: <b>“{readViNumber(n)}”</b></span>
          </div>
        </div>
      )
    }

    if (mt === 'pair11') {
      const topN = Math.max(2, Math.min(7, Number(b.topCount) || 5))
      const botN = Math.max(2, Math.min(7, Number(b.botCount) || 3))
      const pairs = Math.min(topN, botN)
      const cmp = topN > botN ? 'nhiều hơn' : topN < botN ? 'ít hơn' : 'bằng nhau'
      const sym = topN > botN ? '>' : topN < botN ? '<' : '='
      return (
        <div className="flex flex-wrap items-center justify-around gap-3 rounded-xl border border-slate-200 bg-white p-2.5">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              {Array.from({ length: topN }).map((_, i) => (
                <span key={`t${i}`} className="flex w-[1.8em] justify-center"><Icon name={b.iconTop || 'apple'} size="1.6em" lineArt={lineArt} /></span>
              ))}
            </div>
            <div className="flex items-center gap-2">
              {Array.from({ length: pairs }).map((_, i) => (
                <span key={`l${i}`} className="flex w-[1.8em] justify-center">
                  <span className="inline-block h-[1.1em] border-l-2 border-dashed border-orange-500" />
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2">
              {Array.from({ length: botN }).map((_, i) => (
                <span key={`b${i}`} className="flex w-[1.8em] justify-center"><Icon name={b.iconBot || 'flower'} size="1.6em" lineArt={lineArt} /></span>
              ))}
            </div>
          </div>
          <div className="text-[0.9em] font-bold leading-snug">
            <div>Nhóm trên <b>{cmp}</b> nhóm dưới</div>
            <div className="mt-1 font-head text-[1.08em] font-extrabold text-orange-700">
              {topN} {sym} {botN}
            </div>
          </div>
        </div>
      )
    }

    if (mt === 'split') {
      const tot = Number(b.total) || 7
      const pa = Number(b.partA) || 4
      const pb = Math.max(0, tot - pa)
      return (
        <div className="flex flex-wrap items-center justify-around gap-3 rounded-xl border border-slate-200 bg-white p-2.5">
          <div className="flex items-center gap-1.5">
            <div className="flex gap-1 rounded-full border-2 border-dashed border-orange-400 bg-orange-50/50 px-2 py-1">
              {Array.from({ length: pa }).map((_, i) => (
                <span key={`a${i}`} className="inline-block h-[1em] w-[1em] rounded-full border-2 border-slate-800" style={{ background: lineArt ? '#fff' : '#fb923c' }} />
              ))}
            </div>
            <div className="flex gap-1 rounded-full border-2 border-dashed border-sky-400 bg-sky-50/50 px-2 py-1">
              {Array.from({ length: pb }).map((_, i) => (
                <span key={`b${i}`} className="inline-block h-[1em] w-[1em] rounded-full border-2 border-slate-800" style={{ background: lineArt ? '#fff' : '#38bdf8' }} />
              ))}
            </div>
          </div>
          <svg viewBox="0 0 132 82" className="h-[4.2em] w-[6.8em] flex-none" aria-label={`Mẫu tách gộp ${tot} gồm ${pa} và ${pb}`}>
            <path d="M66 28 L30 56 M66 28 L102 56" stroke="#111827" strokeWidth="2.4" />
            <circle cx="66" cy="20" r="16" fill={lineArt ? '#fff' : '#ffedd5'} stroke="#111827" strokeWidth="2.2" />
            <text x="66" y="25" textAnchor="middle" fontSize="15" fontWeight="800" fill="#111827">{tot}</text>
            <circle cx="30" cy="64" r="15" fill={lineArt ? '#fff' : '#fef3c7'} stroke="#111827" strokeWidth="2.2" />
            <text x="30" y="69" textAnchor="middle" fontSize="14" fontWeight="800" fill="#111827">{pa}</text>
            <circle cx="102" cy="64" r="15" fill={lineArt ? '#fff' : '#e0f2fe'} stroke="#111827" strokeWidth="2.2" />
            <text x="102" y="69" textAnchor="middle" fontSize="14" fontWeight="800" fill="#111827">{pb}</text>
          </svg>
          <div className="text-[0.88em] font-bold leading-snug">
            <div>• <b>{tot}</b> gồm <b>{pa}</b> và <b>{pb}</b></div>
            <div>• Gộp <b>{pa}</b> và <b>{pb}</b> được <b>{tot}</b></div>
          </div>
        </div>
      )
    }

    if (mt === 'flatshape') {
      return (
        <div className="grid grid-cols-4 gap-2 rounded-xl border border-slate-200 bg-white p-2.5 text-center text-[0.82em] font-bold">
          <div className="flex flex-col items-center gap-1">
            <svg viewBox="0 0 44 44" className="h-[2.4em] w-[2.4em]"><rect x="6" y="6" width="32" height="32" rx="2" fill={lineArt ? '#fff' : '#fb923c'} stroke="#111827" strokeWidth="2.4" /></svg>
            <span>Hình vuông</span>
            <span className="text-[0.82em] font-semibold text-slate-500">Khăn tay</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <svg viewBox="0 0 44 44" className="h-[2.4em] w-[2.4em]"><circle cx="22" cy="22" r="16" fill={lineArt ? '#fff' : '#facc15'} stroke="#111827" strokeWidth="2.4" /></svg>
            <span>Hình tròn</span>
            <span className="text-[0.82em] font-semibold text-slate-500">Mặt đồng hồ</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <svg viewBox="0 0 48 44" className="h-[2.4em] w-[2.6em]"><polygon points="24,4 44,39 4,39" fill={lineArt ? '#fff' : '#4ade80'} stroke="#111827" strokeWidth="2.4" strokeLinejoin="round" /></svg>
            <span>Hình tam giác</span>
            <span className="text-[0.82em] font-semibold text-slate-500">Biển báo</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <svg viewBox="0 0 58 40" className="h-[2.3em] w-[3.2em]"><rect x="4" y="6" width="50" height="28" rx="2" fill={lineArt ? '#fff' : '#60a5fa'} stroke="#111827" strokeWidth="2.4" /></svg>
            <span>Hình chữ nhật</span>
            <span className="text-[0.82em] font-semibold text-slate-500">Quyển vở</span>
          </div>
        </div>
      )
    }

    if (mt === 'solid1') {
      return (
        <div className="grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-white p-2.5 text-center text-[0.86em] font-bold">
          <div className="flex items-center justify-center gap-2.5 rounded-lg border border-slate-100 bg-orange-50/40 p-2">
            <Icon name="cube" size="2.8em" lineArt={lineArt} />
            <div className="text-left">
              <div className="font-extrabold">Khối lập phương</div>
              <div className="text-[0.85em] font-semibold text-slate-600">Xúc xắc, khối ru-bích</div>
            </div>
          </div>
          <div className="flex items-center justify-center gap-2.5 rounded-lg border border-slate-100 bg-sky-50/40 p-2">
            <Icon name="box" size="2.8em" lineArt={lineArt} />
            <div className="text-left">
              <div className="font-extrabold">Khối hộp chữ nhật</div>
              <div className="text-[0.85em] font-semibold text-slate-600">Hộp sữa, hộp bút, viên gạch</div>
            </div>
          </div>
        </div>
      )
    }

    if (mt === 'position') {
      return (
        <div className="grid grid-cols-3 gap-2 rounded-xl border border-slate-200 bg-white p-2.5 text-center text-[0.82em] font-bold">
          <div className="flex flex-col items-center justify-center rounded-lg border border-slate-100 bg-emerald-50/40 p-1.5">
            <div className="flex items-center gap-1"><Icon name="bee" size="1.5em" lineArt={lineArt} /><span>Ở trên</span></div>
            <div className="my-1 h-0.5 w-4/5 bg-slate-700" />
            <div className="flex items-center gap-1"><Icon name="cat" size="1.5em" lineArt={lineArt} /><span>Ở dưới</span></div>
          </div>
          <div className="flex flex-col items-center justify-center rounded-lg border border-slate-100 bg-amber-50/40 p-1.5">
            <div className="flex items-center gap-1">
              <span className="rounded bg-white px-1.5 py-0.5 border border-slate-300">An</span>
              <span>→</span>
              <span className="rounded bg-amber-200 px-1.5 py-0.5 border border-amber-500">Bình</span>
              <span>→</span>
              <span className="rounded bg-white px-1.5 py-0.5 border border-slate-300">Chi</span>
            </div>
            <span className="mt-1 text-[0.85em] text-slate-600">Trước · Ở giữa · Sau</span>
          </div>
          <div className="flex flex-col items-center justify-center rounded-lg border border-slate-100 bg-sky-50/40 p-1.5">
            <div className="flex items-center gap-2 font-head text-[1.05em]">
              <span>← Trái</span>
              <span>|</span>
              <span>Phải →</span>
            </div>
            <span className="mt-1 text-[0.85em] text-slate-600">Cầm bút bằng tay phải</span>
          </div>
        </div>
      )
    }

    if (mt === 'addsub10') {
      const a = Number(b.a) || 5
      const bVal = Number(b.b) || 3
      const isSub = b.op === '−' || b.op === '-'
      const res = isSub ? Math.max(0, a - bVal) : a + bVal
      return (
        <div className="flex flex-wrap items-center justify-around gap-3 rounded-xl border border-slate-200 bg-white p-2.5">
          <div className="flex items-center gap-2">
            {isSub ? (
              <div className="flex flex-wrap gap-1">
                {Array.from({ length: a }).map((_, i) => (
                  <span
                    key={i}
                    className="relative inline-flex h-[1.3em] w-[1.3em] items-center justify-center rounded-full border-2 border-slate-800"
                    style={{ background: lineArt ? '#fff' : (i >= a - bVal ? '#fecdd3' : '#fde047') }}
                  >
                    {i >= a - bVal && <span className="text-[0.85em] font-black text-rose-600">✕</span>}
                  </span>
                ))}
              </div>
            ) : (
              <>
                <div className="flex gap-1 rounded-full border-2 border-dashed border-orange-400 px-2 py-1">
                  {Array.from({ length: a }).map((_, i) => (
                    <span key={`a${i}`} className="inline-block h-[1.05em] w-[1.05em] rounded-full border-2 border-slate-800" style={{ background: lineArt ? '#fff' : '#fb923c' }} />
                  ))}
                </div>
                <span className="font-head font-extrabold text-orange-600">+</span>
                <div className="flex gap-1 rounded-full border-2 border-dashed border-sky-400 px-2 py-1">
                  {Array.from({ length: bVal }).map((_, i) => (
                    <span key={`b${i}`} className="inline-block h-[1.05em] w-[1.05em] rounded-full border-2 border-slate-800" style={{ background: lineArt ? '#fff' : '#38bdf8' }} />
                  ))}
                </div>
              </>
            )}
          </div>
          <div className="text-[0.9em] font-bold leading-snug">
            <div className="font-head text-[1.15em] font-extrabold text-orange-700">
              {a} {isSub ? '−' : '+'} {bVal} = {res}
            </div>
            <div className="text-[0.86em] text-slate-600">
              {isSub ? `Chú ý: ${a} − 0 = ${a}; ${a} − ${a} = 0` : `Chú ý: ${a} + 0 = ${a}; 0 + ${bVal} = ${bVal}`}
            </div>
          </div>
        </div>
      )
    }

    if (mt === 'place100' || mt === 'cmp100' || mt === 'table100') {
      const n = Math.max(10, Math.min(99, Number(b.sampleNum) || 34))
      const chuc = Math.floor(n / 10)
      const dv = n % 10
      return (
        <div className="flex flex-wrap items-center justify-around gap-3 rounded-xl border border-slate-200 bg-white p-2.5">
          <VisualCountSvg mode="sticks" count={n} lineArt={lineArt} />
          <div className="text-[0.88em] font-bold leading-snug">
            {mt === 'cmp100' ? (
              <>
                <div>• So sánh <b>hàng chục</b> trước: số nào có hàng chục lớn hơn thì lớn hơn.</div>
                <div>• Hàng chục bằng nhau thì so sánh <b>hàng đơn vị</b>.</div>
                <div className="mt-0.5 font-head text-orange-700">Mẫu: {b.cmpSample || '45 > 38 (vì 4 chục > 3 chục); 52 < 57 (vì 2 < 7)'}</div>
              </>
            ) : mt === 'table100' ? (
              <>
                <div>• Trong bảng 1–100, đi sang phải 1 ô thì <b>tăng thêm 1</b>.</div>
                <div>• Đi xuống dưới 1 hàng thì <b>tăng thêm 1 chục (10)</b>.</div>
                <div className="mt-0.5 font-head text-orange-700">Mẫu: {n - 1} → <b>{n}</b> → {n + 1} · Xuống 1 hàng: <b>{Math.min(100, n + 10)}</b></div>
              </>
            ) : (
              <>
                <div>• <b>{n}</b> gồm <b>{chuc} chục</b> và <b>{dv} đơn vị</b> ({n} = {chuc * 10} + {dv})</div>
                <div>• Viết số: <b className="font-head text-orange-700">{n}</b> · Đọc số: <b>“{readViNumber(n)}”</b></div>
              </>
            )}
          </div>
        </div>
      )
    }

    if (mt === 'ruler') {
      const len = Math.max(3, Math.min(10, Number(b.sampleLen) || 6))
      const isCmp = !!b.compareBars
      return isCmp ? (
        <div className="flex flex-wrap items-center justify-around gap-3 rounded-xl border border-slate-200 bg-white p-2.5">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
              <span className="inline-block h-[1em] w-[11em] rounded border-2 border-slate-800" style={{ background: lineArt ? '#fff' : '#fb923c' }} />
              <span className="text-[0.85em] font-bold">Dài hơn</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-block h-[1em] w-[6.5em] rounded border-2 border-slate-800" style={{ background: lineArt ? '#fff' : '#38bdf8' }} />
              <span className="text-[0.85em] font-bold">Ngắn hơn</span>
            </div>
          </div>
          <div className="text-[0.86em] font-bold text-slate-700">
            Đặt hai vật <b>thẳng một đầu</b> để so sánh dài hơn – ngắn hơn.
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-around gap-3 rounded-xl border border-slate-200 bg-white p-2.5">
          <svg viewBox="0 0 260 72" className="h-[4.2em] w-[15em]" aria-label={`Mẫu đo thước ${len} cm`}>
            <rect x="14" y="6" width={len * 20 - 8} height="14" rx="2" fill={lineArt ? '#fff' : '#facc15'} stroke="#111827" strokeWidth="2" />
            <polygon points={`${14 + len * 20 - 8},6 ${14 + len * 20},13 ${14 + len * 20 - 8},20`} fill={lineArt ? '#fff' : '#fde68a'} stroke="#111827" strokeWidth="2" />
            <line x1="14" y1="20" x2="14" y2="34" stroke="#111827" strokeWidth="1.5" strokeDasharray="3 2" />
            <line x1={14 + len * 20} y1="20" x2={14 + len * 20} y2="34" stroke="#ea580c" strokeWidth="1.8" strokeDasharray="3 2" />
            <rect x="8" y="34" width="244" height="32" rx="4" fill={lineArt ? '#fff' : '#ffedd5'} stroke="#111827" strokeWidth="2" />
            {Array.from({ length: 11 }).map((_, k) => (
              <g key={k} transform={`translate(${14 + k * 20}, 34)`}>
                <line x1="0" y1="0" x2="0" y2="11" stroke="#111827" strokeWidth="1.8" />
                <text x="0" y="25" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#111827">{k}</text>
              </g>
            ))}
            <text x="246" y="60" textAnchor="end" fontSize="9.5" fontWeight="800" fill="#111827">cm</text>
          </svg>
          <div className="text-[0.86em] font-bold leading-snug">
            <div>• Đặt một đầu vật <b>sát vạch số 0</b> của thước.</div>
            <div>• Đầu kia trùng vạch <b>{len}</b> → Vật dài <b>{len} cm</b>.</div>
          </div>
        </div>
      )
    }

    if (mt === 'vertStep') {
      const a = Number(b.a) || 34
      const bVal = Number(b.b) || 25
      const isSub = b.op === '−' || b.op === '-'
      const opStr = isSub ? '−' : '+'
      const res = isSub ? a - bVal : a + bVal
      return (
        <div className="flex flex-wrap items-center justify-around gap-3 rounded-xl border border-slate-200 bg-white p-2.5">
          <div className="vcalc-grid-wrap flex flex-col items-center rounded-lg border border-orange-200 bg-orange-50/40 px-3 py-1.5">
            <div className="mb-0.5 grid items-center" style={{ gridTemplateColumns: '1em repeat(2, minmax(28px, 1.35em))', columnGap: '6px' }}>
              <span />
              <span className="whitespace-nowrap text-center text-[10px] font-extrabold leading-none text-slate-500">CHỤC</span>
              <span className="whitespace-nowrap text-center text-[10px] font-extrabold leading-none text-slate-500">ĐV</span>
            </div>
            <div className="vcalc-grid" style={{ gridTemplateColumns: '1em repeat(2, minmax(28px, 1.35em))', columnGap: '6px' }}>
              <span className="vop-cell" style={{ gridColumn: 1, gridRow: '1 / span 2' }}>{opStr}</span>
              <span className="vdigit" style={{ gridColumn: 2, gridRow: 1 }}>{Math.floor(a / 10) || ''}</span>
              <span className="vdigit" style={{ gridColumn: 3, gridRow: 1 }}>{a % 10}</span>
              <span className="vdigit" style={{ gridColumn: 2, gridRow: 2 }}>{bVal >= 10 ? Math.floor(bVal / 10) : ''}</span>
              <span className="vdigit" style={{ gridColumn: 3, gridRow: 2 }}>{bVal % 10}</span>
            </div>
            <div className="vline w-full" />
            <div className="vcalc-grid text-orange-700" style={{ gridTemplateColumns: '1em repeat(2, minmax(28px, 1.35em))', columnGap: '6px' }}>
              <span /><span className="vdigit">{res >= 10 ? Math.floor(res / 10) : ''}</span><span className="vdigit">{res % 10}</span>
            </div>
          </div>
          <div className="flex-1 min-w-[14em] text-[0.86em] font-bold leading-snug">
            <div>• <b>Bước 1 (Đặt tính):</b> Viết số đơn vị thẳng cột đơn vị, số chục thẳng cột chục.</div>
            <div>• <b>Bước 2 (Tính từ phải sang trái):</b> {a % 10} {opStr} {bVal % 10} = {res % 10} (viết {res % 10}); {Math.floor(a / 10)} {bVal >= 10 ? `${opStr} ${Math.floor(bVal / 10)}` : '(hạ)'} = {Math.floor(res / 10)} (viết {Math.floor(res / 10)}).</div>
            <div className="mt-0.5 font-head text-orange-700">Kết quả: {a} {opStr} {bVal} = {res} (không nhớ)</div>
          </div>
        </div>
      )
    }

    if (mt === 'clock') {
      const hour = Math.max(1, Math.min(12, Number(b.sampleHour) || 8))
      const hourDeg = (hour % 12) * 30
      return (
        <div className="flex flex-wrap items-center justify-around gap-3 rounded-xl border border-slate-200 bg-white p-2.5">
          <svg viewBox="0 0 120 120" className="h-[5.4em] w-[5.4em] flex-none" aria-label={`Mẫu đồng hồ ${hour} giờ đúng`}>
            <circle cx="60" cy="60" r="54" fill={lineArt ? '#fff' : '#ffedd5'} stroke="#111827" strokeWidth="2.8" />
            <circle cx="60" cy="60" r="48" fill="#fff" stroke={lineArt ? '#111827' : '#f97316'} strokeWidth="1.5" />
            {Array.from({ length: 12 }).map((_, i) => {
              const n = i + 1
              const a = (n * 30 - 90) * (Math.PI / 180)
              return <text key={n} x={60 + 35 * Math.cos(a)} y={60 + 35 * Math.sin(a) + 4.5} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#111827">{n}</text>
            })}
            <line x1="60" y1="60" x2="60" y2="20" stroke={lineArt ? '#000' : '#0284c7'} strokeWidth="3" strokeLinecap="round" />
            <line x1="60" y1="60" x2="60" y2="34" stroke={lineArt ? '#000' : '#dc2626'} strokeWidth="4.4" strokeLinecap="round" transform={`rotate(${hourDeg} 60 60)`} />
            <circle cx="60" cy="60" r="4" fill="#111827" />
          </svg>
          <div className="text-[0.88em] font-bold leading-snug">
            <div>• <b>Kim dài</b> (màu xanh) luôn chỉ đúng <b>số 12</b>.</div>
            <div>• <b>Kim ngắn</b> (màu đỏ) chỉ số <b>{hour}</b> → Đồng hồ chỉ <b>{hour} giờ đúng</b>.</div>
          </div>
        </div>
      )
    }

    // calendar
    return (
      <div className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-2.5 text-[0.84em] font-bold">
        <div className="flex flex-wrap items-center justify-center gap-1">
          {WEEKDAYS.map((w, i) => (
            <React.Fragment key={w}>
              <span className={`rounded-lg border px-1.5 py-0.5 ${lineArt ? 'border-black bg-white' : 'border-orange-300 bg-orange-50 text-orange-950'}`}>{w}</span>
              {i < 6 && <span className="text-slate-400">→</span>}
            </React.Fragment>
          ))}
        </div>
        <div className="text-center text-slate-700">
          Một tuần lễ có <b>7 ngày</b> (từ Thứ Hai đến Chủ nhật). Tờ lịch ngày cho biết <b>Tháng – Ngày – Thứ</b>.
        </div>
      </div>
    )
  }

  return (
    <div className={cardCls}>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <span className={pillCls}>KHÁM PHÁ · QUAN SÁT MẪU</span>
        <Editable
          value={b.caption || 'Quan sát ví dụ mẫu để nhận biết kiến thức mới:'}
          onCommit={(t) => upd((x) => ({ ...x, caption: t }))}
          className="text-[0.9em] font-bold text-slate-800"
        />
      </div>
      {renderVisual()}
      {b.miniCheck && (
        <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[0.9em] font-bold text-slate-800">
          <Editable
            value={b.miniCheck.label}
            onCommit={(t) => upd((x) => ({ ...x, miniCheck: { ...x.miniCheck, label: t } }))}
          />
          <span className="box !h-[1.9em] !min-w-[2.6em]">
            {show && <span className="ans">{b.miniCheck.ans}</span>}
          </span>
          {b.miniCheck.tail && (
            <Editable
              value={b.miniCheck.tail}
              onCommit={(t) => upd((x) => ({ ...x, miniCheck: { ...x.miniCheck, tail: t } }))}
            />
          )}
        </div>
      )}
    </div>
  )
}
