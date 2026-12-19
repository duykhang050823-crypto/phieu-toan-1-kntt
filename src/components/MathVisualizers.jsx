import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { SlidersHorizontal, X } from 'lucide-react'
import { Icon } from './icons'

const POP_W = 280
const GAP = 8
const PAD = 12

const VIZ_TITLES = {
  clock: 'Đồng hồ giờ đúng',
  numline: 'Tia số tự động',
  scale: 'Cân thăng bằng',
  partwhole: 'Sơ đồ Tách – Gộp',
  shapeRuler: 'Thước cm & Hình khối',
}

export const MATH_VIZ_PRESETS = [
  {
    vizType: 'clock',
    label: 'Đồng hồ giờ đúng',
    desc: 'Kim dài chỉ 12 (1–12 giờ)',
    w: 170, h: 195,
    params: { hour: 7, minute: 0, showNumbers: true, showAnswerBox: true },
  },
  {
    vizType: 'numline',
    label: 'Tia số PV 10 / 100',
    desc: 'Bước nhảy 1, 2, 5, 10',
    w: 420, h: 95,
    params: { start: 0, step: 1, count: 6, blanks: [2, 4] },
  },
  {
    vizType: 'partwhole',
    label: 'Sơ đồ Tách – Gộp',
    desc: 'Chuẩn SGK Toán 1',
    w: 185, h: 150,
    params: { total: 8, partA: 5, partB: 3, hide: 'total' },
  },
  {
    vizType: 'shapeRuler',
    label: 'Thước cm & Hình khối',
    desc: 'Thước 0–10 cm / Khối',
    w: 270, h: 135,
    params: { mode: 'ruler', unit: 'cm', rulerLen: 7 },
  },
]

/* ---------- 1. ĐỒNG HỒ KIM ---------- */
function ClockSvg({ p, lineArt, show }) {
  const hour = Number(p.hour) || 12
  const minute = Math.max(0, Math.min(59, Number(p.minute) || 0))
  const hourDeg = ((hour % 12) + minute / 60) * 30
  const minDeg = minute * 6
  const stroke = '#000000'
  return (
    <div className="flex h-full w-full flex-col items-center justify-center">
      <svg viewBox="0 0 140 140" className="max-h-[82%] w-full" aria-label={`Đồng hồ ${hour} giờ ${minute} phút`}>
        <circle cx="70" cy="70" r="62" fill={lineArt ? '#fff' : '#fef9c3'} stroke={stroke} strokeWidth="3.2" />
        <circle cx="70" cy="70" r="56" fill="#fff" stroke={lineArt ? '#000' : '#f59e0b'} strokeWidth="1.5" />
        {Array.from({ length: 60 }).map((_, i) => {
          const a = (i * 6 - 90) * (Math.PI / 180)
          const big = i % 5 === 0
          const r1 = big ? 47 : 51
          const r2 = 55
          return (
            <line
              key={i}
              x1={70 + r1 * Math.cos(a)} y1={70 + r1 * Math.sin(a)}
              x2={70 + r2 * Math.cos(a)} y2={70 + r2 * Math.sin(a)}
              stroke={stroke} strokeWidth={big ? 2.4 : 1}
            />
          )
        })}
        {p.showNumbers !== false && Array.from({ length: 12 }).map((_, i) => {
          const n = i + 1
          const a = (n * 30 - 90) * (Math.PI / 180)
          return (
            <text key={n} x={70 + 38 * Math.cos(a)} y={70 + 38 * Math.sin(a) + 4.5} textAnchor="middle" fontSize="12" fontWeight="800" fill={stroke}>
              {n}
            </text>
          )
        })}
        {/* Kim phút (dài) */}
        <line x1="70" y1="70" x2="70" y2="24" stroke={lineArt ? '#000' : '#0284c7'} strokeWidth="3.2" strokeLinecap="round" transform={`rotate(${minDeg} 70 70)`} />
        {/* Kim giờ (ngắn) */}
        <line x1="70" y1="70" x2="70" y2="38" stroke={lineArt ? '#000' : '#dc2626'} strokeWidth="4.5" strokeLinecap="round" transform={`rotate(${hourDeg} 70 70)`} />
        <circle cx="70" cy="70" r="4.5" fill={stroke} />
      </svg>
      {p.showAnswerBox !== false && (
        <div className="mt-1 flex items-center gap-1 text-[13px] font-extrabold text-slate-900">
          <span className="inline-flex h-6 w-9 items-center justify-center rounded border-2 border-slate-800 bg-white">
            {show && <span className="ans">{hour}</span>}
          </span> giờ
        </div>
      )}
    </div>
  )
}

/* ---------- 2. TIA SỐ TỰ ĐỘNG ---------- */
function NumLineSvg({ p, lineArt, show }) {
  const start = Number(p.start) || 0
  const step = Number(p.step) || 1
  const count = Math.max(3, Math.min(9, Number(p.count) || 6))
  const blanks = Array.isArray(p.blanks) ? p.blanks : []
  const W = 420
  const padL = 28, padR = 40
  const span = (W - padL - padR) / (count - 1)
  return (
    <svg viewBox={`0 0 ${W} 86`} className="h-full w-full" aria-label="Tia số tự động">
      <line x1="12" y1="24" x2={W - 14} y2="24" stroke="#000" strokeWidth="2.5" />
      <polygon points={`${W - 6},24 ${W - 18},17 ${W - 18},31`} fill="#000" />
      {Array.from({ length: count }).map((_, i) => {
        const x = padL + i * span
        const val = start + i * step
        const isBlank = blanks.includes(i)
        return (
          <g key={i}>
            <line x1={x} y1="15" x2={x} y2="33" stroke="#000" strokeWidth="2.4" />
            {isBlank ? (
              <g>
                <rect x={x - 20} y="41" width="40" height="32" rx="7" fill="#fff" stroke="#000" strokeWidth="2" />
                <text
                  x={x}
                  y="62"
                  textAnchor="middle"
                  fontSize="15"
                  fontWeight="800"
                  fill={show ? (lineArt ? '#000' : '#e11d48') : (lineArt ? '#000' : '#94a3b8')}
                  textDecoration={show && lineArt ? 'underline' : undefined}
                >
                  {show ? val : '?'}
                </text>
              </g>
            ) : (
              <text x={x} y="62" textAnchor="middle" fontSize="16" fontWeight="800" fill="#000">{val}</text>
            )}
          </g>
        )
      })}
    </svg>
  )
}

/* ---------- 3. CÂN THĂNG BẰNG ---------- */
function ScaleSvg({ p, lineArt }) {
  const angle = p.tilt === 'left' ? -10 : p.tilt === 'right' ? 10 : 0
  const rad = (angle * Math.PI) / 180
  const cx = 130, cy = 48, arm = 80
  const lx = cx - arm * Math.cos(rad), ly = cy - arm * Math.sin(rad)
  const rx = cx + arm * Math.cos(rad), ry = cy + arm * Math.sin(rad)
  const lw = p.leftWeights || []
  const rw = p.rightWeights || [2, 1]
  return (
    <div className="relative h-full w-full">
      <svg viewBox="0 0 260 150" className="h-full w-full" aria-label="Cân thăng bằng">
        {/* Đế & trụ */}
        <polygon points="118,142 142,142 135,50 125,50" fill={lineArt ? '#fff' : '#cbd5e1'} stroke="#000" strokeWidth="2.2" />
        <rect x="88" y="138" width="84" height="9" rx="4" fill={lineArt ? '#fff' : '#94a3b8'} stroke="#000" strokeWidth="2.2" />
        {/* Thanh cân nghiêng */}
        <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#000" strokeWidth="4" strokeLinecap="round" />
        <circle cx={cx} cy={cy} r="5.5" fill={lineArt ? '#fff' : '#f59e0b'} stroke="#000" strokeWidth="2" />
        {/* Đĩa trái */}
        <line x1={lx} y1={ly} x2={lx} y2={ly + 36} stroke="#000" strokeWidth="2" />
        <path d={`M${lx - 34} ${ly + 36}h68c-6 11-62 11-68 0z`} fill={lineArt ? '#fff' : '#fde68a'} stroke="#000" strokeWidth="2" />
        {/* Đĩa phải */}
        <line x1={rx} y1={ry} x2={rx} y2={ry + 36} stroke="#000" strokeWidth="2" />
        <path d={`M${rx - 34} ${ry + 36}h68c-6 11-62 11-68 0z`} fill={lineArt ? '#fff' : '#fde68a'} stroke="#000" strokeWidth="2" />
        {/* Quả cân đĩa trái */}
        {lw.map((w, i) => (
          <g key={`l${i}`} transform={`translate(${lx - 20 + i * 24}, ${ly + 12})`}>
            <rect width="22" height="23" rx="3" fill={lineArt ? '#fff' : '#64748b'} stroke="#000" strokeWidth="1.8" />
            <text x="11" y="15" textAnchor="middle" fontSize="9" fontWeight="800" fill={lineArt ? '#000' : '#fff'}>{w}kg</text>
          </g>
        ))}
        {/* Quả cân đĩa phải */}
        {rw.map((w, i) => (
          <g key={`r${i}`} transform={`translate(${rx - (rw.length * 24) / 2 + i * 24}, ${ry + 12})`}>
            <rect width="22" height="23" rx="3" fill={lineArt ? '#fff' : '#64748b'} stroke="#000" strokeWidth="1.8" />
            <text x="11" y="15" textAnchor="middle" fontSize="9" fontWeight="800" fill={lineArt ? '#000' : '#fff'}>{w}kg</text>
          </g>
        ))}
      </svg>
      {/* Vật phẩm trên đĩa trái (nếu không có quả cân trái) */}
      {!lw.length && p.itemIcon && (
        <div className="pointer-events-none absolute" style={{ left: `${((lx - 18) / 260) * 100}%`, top: `${((ly + 2) / 150) * 100}%`, width: '16%' }}>
          <Icon name={p.itemIcon} size="100%" lineArt={lineArt} />
        </div>
      )}
    </div>
  )
}

/* ---------- 4. SƠ ĐỒ TÁCH – GỘP SỐ ---------- */
function PartWholeSvg({ p, lineArt, show }) {
  const hide = p.hide || 'total'
  const node = (cx, cy, val, isHide, fill) => (
    <g>
      <circle cx={cx} cy={cy} r="24" fill={isHide || lineArt ? '#fff' : fill} stroke="#000" strokeWidth="2.5" />
      <text
        x={cx}
        y={cy + 6}
        textAnchor="middle"
        fontSize="18"
        fontWeight="800"
        fill={isHide ? (show ? (lineArt ? '#000' : '#e11d48') : (lineArt ? '#000' : '#94a3b8')) : '#000'}
        textDecoration={isHide && show && lineArt ? 'underline' : undefined}
      >
        {isHide ? (show ? val : '?') : val}
      </text>
    </g>
  )
  return (
    <svg viewBox="0 0 180 144" className="h-full w-full" aria-label="Sơ đồ tách gộp số">
      <path d="M90 52 C90 76, 44 74, 44 92" fill="none" stroke="#000" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M90 52 C90 76, 136 74, 136 92" fill="none" stroke="#000" strokeWidth="2.6" strokeLinecap="round" />
      {node(90, 28, p.total ?? 14, hide === 'total', '#fef08a')}
      {node(44, 114, p.partA ?? 8, hide === 'a', '#bae6fd')}
      {node(136, 114, p.partB ?? 6, hide === 'b', '#bbf7d0')}
    </svg>
  )
}

/* ---------- 5. HÌNH KHỐI & ĐƯỜNG GẤP KHÚC / THƯỚC ---------- */
function ShapeRulerSvg({ p, lineArt, show }) {
  const mode = p.mode || 'polyline'
  if (['cylinder', 'sphere', 'cube', 'box'].includes(mode)) {
    const names = { cylinder: 'Khối trụ', sphere: 'Khối cầu', cube: 'Khối lập phương', box: 'Khối hộp chữ nhật' }
    return (
      <div className="flex h-full w-full flex-col items-center justify-center">
        <Icon name={mode} size="76%" lineArt={lineArt} />
        <div className="text-xs font-extrabold text-slate-900">{names[mode]}</div>
      </div>
    )
  }
  if (mode === 'ruler') {
    const len = Math.max(2, Math.min(10, Number(p.rulerLen) || 7))
    return (
      <svg viewBox="0 0 240 82" className="h-full w-full" aria-label="Thước kẻ cm">
        <g transform="translate(14, 6)">
          <rect x="0" y="4" width={len * 20 - 10} height="16" rx="2" fill={lineArt ? '#fff' : '#fbbf24'} stroke="#000" strokeWidth="2" />
          <polygon points={`${len * 20 - 10},4 ${len * 20},12 ${len * 20 - 10},20`} fill={lineArt ? '#fff' : '#fde68a'} stroke="#000" strokeWidth="2" />
          <line x1={len * 20} y1="20" x2={len * 20} y2="38" stroke="#000" strokeWidth="1.5" strokeDasharray="3 2" />
          {show && (
            <text x={Math.min(205, len * 20 + 6)} y="17" fontSize="11" fontWeight="800" fill={lineArt ? '#000' : '#e11d48'}>
              {len} {p.unit || 'cm'}
            </text>
          )}
        </g>
        <rect x="8" y="38" width="224" height="36" rx="4" fill={lineArt ? '#fff' : '#fef3c7'} stroke="#000" strokeWidth="2" />
        {Array.from({ length: 11 }).map((_, k) => (
          <g key={k} transform={`translate(${14 + k * 20}, 38)`}>
            <line x1="0" y1="0" x2="0" y2="12" stroke="#000" strokeWidth="1.8" />
            <text x="0" y="28" textAnchor="middle" fontSize="11" fontWeight="800" fill="#000">{k}</text>
          </g>
        ))}
        <text x="225" y="70" textAnchor="end" fontSize="9" fontWeight="800" fill="#000">{p.unit || 'cm'}</text>
      </svg>
    )
  }
  // polyline ABCD
  const u = p.unit || 'cm'
  const ab = Number(p.ab ?? 4)
  const bc = Number(p.bc ?? 5)
  const cd = Number(p.cd ?? 3)
  return (
    <svg viewBox="0 0 260 116" className="h-full w-full" aria-label="Đường gấp khúc ABCD">
      <polyline points="22,86 92,30 168,82 238,28" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {[['A', 22, 86, -4, 18], ['B', 92, 30, 0, -10], ['C', 168, 82, 0, 18], ['D', 238, 28, 4, -10]].map(([lb, x, y, dx, dy]) => (
        <g key={lb}>
          <circle cx={x} cy={y} r="4" fill="#000" />
          <text x={x + dx} y={y + dy} textAnchor="middle" fontSize="14" fontWeight="800" fill="#000">{lb}</text>
        </g>
      ))}
      <text x="48" y="50" textAnchor="middle" fontSize="13" fontWeight="800" fill={lineArt ? '#000' : '#0369a1'}>{ab} {u}</text>
      <text x="134" y="48" textAnchor="middle" fontSize="13" fontWeight="800" fill={lineArt ? '#000' : '#0369a1'}>{bc} {u}</text>
      <text x="212" y="68" textAnchor="middle" fontSize="13" fontWeight="800" fill={lineArt ? '#000' : '#0369a1'}>{cd} {u}</text>
      {show && (
        <text x="248" y="108" textAnchor="end" fontSize="12" fontWeight="800" fill={lineArt ? '#000' : '#e11d48'}>
          Tổng: {ab + bc + cd} {u}
        </text>
      )}
    </svg>
  )
}

/* ---------- Ô nhập số mượt mà (không chặn Backspace, đồng bộ Undo/Redo) ---------- */
function NumInput({ value, min, max, onCommit, className }) {
  const [draft, setDraft] = useState(() => String(value ?? ''))
  useEffect(() => {
    setDraft(String(value ?? ''))
  }, [value])

  const clamp = (n) => {
    let v = n
    if (min != null) v = Math.max(min, v)
    if (max != null) v = Math.min(max, v)
    return v
  }

  return (
    <input
      type="number"
      min={min}
      max={max}
      value={draft}
      onChange={(e) => {
        const raw = e.target.value
        setDraft(raw)
        if (raw.trim() === '' || raw === '-') return
        const n = Number(raw)
        if (!Number.isFinite(n)) return
        if (min != null && n < min) return
        onCommit(clamp(n))
      }}
      onBlur={() => {
        const n = Number(draft)
        const next = Number.isFinite(n) && draft.trim() !== '' ? clamp(n) : clamp(Number(value) || 0)
        setDraft(String(next))
        if (next !== value) onCommit(next)
      }}
      className={className}
    />
  )
}

/* ---------- Bảng chỉnh thông số trực quan ---------- */
function ParamEditor({ vizType, params, onChange }) {
  const set = (patch, historyKey) => onChange({ ...params, ...patch }, historyKey)
  if (vizType === 'clock') {
    return (
      <div className="flex flex-col gap-2">
        <label className="text-xs font-bold text-slate-700">Giờ đúng (1–12 giờ, kim dài luôn ở số 12)
          <NumInput
            min={1}
            max={12}
            value={params.hour ?? 7}
            onCommit={(hour) => set({ hour, minute: 0 }, 'viz_clock_hour')}
            className="mt-1 w-full rounded-lg border border-slate-300 px-2 py-1 text-slate-900"
          />
        </label>
        <div className="flex gap-1">
          {[7, 8, 9, 10, 2, 4].map((h) => (
            <button
              key={h}
              type="button"
              onClick={() => set({ hour: h, minute: 0 })}
              className={`flex-1 cursor-pointer rounded-lg border py-1 text-[11px] font-bold transition-colors ${
                Number(params.hour) === h ? 'border-orange-500 bg-orange-100 text-orange-900' : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-orange-50'
              }`}
            >
              {h}h
            </button>
          ))}
        </div>
        <label className="flex cursor-pointer items-center gap-1.5 text-xs font-bold text-slate-700">
          <input type="checkbox" checked={params.showNumbers !== false} onChange={(e) => set({ showNumbers: e.target.checked })} />
          Hiện số 1–12
        </label>
        <label className="flex cursor-pointer items-center gap-1.5 text-xs font-bold text-slate-700">
          <input type="checkbox" checked={params.showAnswerBox !== false} onChange={(e) => set({ showAnswerBox: e.target.checked })} />
          Hiện ô “? giờ”
        </label>
      </div>
    )
  }
  if (vizType === 'numline') {
    const cnt = Math.max(3, Math.min(9, Number(params.count) || 6))
    const blanks = params.blanks || []
    const toggleBlank = (i) => set({ blanks: blanks.includes(i) ? blanks.filter((x) => x !== i) : [...blanks, i] })
    return (
      <div className="flex flex-col gap-2">
        <div className="grid grid-cols-3 gap-1.5">
          <label className="text-[11px] font-bold text-slate-700">Bắt đầu
            <NumInput value={params.start ?? 0} onCommit={(start) => set({ start }, 'viz_num_start')} className="mt-0.5 w-full rounded-lg border border-slate-300 px-1.5 py-1 text-slate-900" />
          </label>
          <label className="text-[11px] font-bold text-slate-700">Bước nhảy
            <select value={params.step ?? 1} onChange={(e) => set({ step: Number(e.target.value) })} className="mt-0.5 w-full rounded-lg border border-slate-300 bg-white px-1 py-1 text-slate-900">
              {[1, 2, 5, 10, 100].map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </label>
          <label className="text-[11px] font-bold text-slate-700">Số vạch
            <NumInput min={3} max={9} value={cnt} onCommit={(count) => set({ count }, 'viz_num_count')} className="mt-0.5 w-full rounded-lg border border-slate-300 px-1.5 py-1 text-slate-900" />
          </label>
        </div>
        <div>
          <div className="mb-1 text-[11px] font-bold text-slate-600">Bấm chọn vị trí ẩn thành dấu ?:</div>
          <div className="flex flex-wrap gap-1">
            {Array.from({ length: cnt }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => toggleBlank(i)}
                className={`cursor-pointer rounded-lg border px-2 py-0.5 text-xs font-bold transition-colors ${
                  blanks.includes(i) ? 'border-amber-500 bg-amber-100 text-amber-900' : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {blanks.includes(i) ? '?' : (Number(params.start) || 0) + i * (Number(params.step) || 1)}
              </button>
            ))}
          </div>
        </div>
      </div>
    )
  }
  if (vizType === 'scale') {
    const rw = params.rightWeights || []
    return (
      <div className="flex flex-col gap-2">
        <div className="flex gap-1">
          {[['left', 'Trái nặng'], ['equal', 'Thăng bằng'], ['right', 'Phải nặng']].map(([k, l]) => (
            <button key={k} type="button" onClick={() => set({ tilt: k })} className={`flex-1 cursor-pointer rounded-lg border py-1 text-[11px] font-bold ${params.tilt === k ? 'border-amber-500 bg-amber-100 text-amber-950' : 'border-slate-200 text-slate-700 hover:bg-slate-50'}`}>{l}</button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-1">
          <span className="text-[11px] font-bold text-slate-700">Vật:</span>
          {[['apple', 'Táo'], ['carrot', 'Cà rốt'], ['chick', 'Gà'], ['box', 'Hộp']].map(([ic, lb]) => (
            <button key={ic} type="button" onClick={() => set({ itemIcon: ic })} className={`cursor-pointer rounded-lg border px-1.5 py-0.5 text-[11px] font-bold ${params.itemIcon === ic ? 'border-amber-500 bg-amber-100 text-amber-950' : 'border-slate-200 text-slate-700 hover:bg-slate-50'}`}>{lb}</button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-1">
          <span className="text-[11px] font-bold text-slate-700">Quả cân:</span>
          {[1, 2, 5].map((w) => (
            <button key={w} type="button" onClick={() => set({ rightWeights: [...rw.slice(0, 2), w] })} className="cursor-pointer rounded-lg border border-slate-200 px-1.5 py-0.5 text-[11px] font-bold text-slate-700 hover:bg-amber-50">+{w}kg</button>
          ))}
          {rw.length > 0 && <button type="button" onClick={() => set({ rightWeights: rw.slice(0, -1) })} className="cursor-pointer rounded-lg border border-rose-200 px-1.5 py-0.5 text-[11px] font-bold text-rose-600 hover:bg-rose-50">Xóa</button>}
        </div>
      </div>
    )
  }
  if (vizType === 'partwhole') {
    return (
      <div className="flex flex-col gap-2">
        <div className="grid grid-cols-3 gap-1.5">
          <label className="text-[11px] font-bold text-slate-700">Tổng
            <NumInput value={params.total ?? 14} onCommit={(total) => set({ total }, 'viz_pw_total')} className="mt-0.5 w-full rounded-lg border border-slate-300 px-1.5 py-1 text-slate-900" />
          </label>
          <label className="text-[11px] font-bold text-slate-700">Số 1
            <NumInput value={params.partA ?? 8} onCommit={(partA) => set({ partA }, 'viz_pw_a')} className="mt-0.5 w-full rounded-lg border border-slate-300 px-1.5 py-1 text-slate-900" />
          </label>
          <label className="text-[11px] font-bold text-slate-700">Số 2
            <NumInput value={params.partB ?? 6} onCommit={(partB) => set({ partB }, 'viz_pw_b')} className="mt-0.5 w-full rounded-lg border border-slate-300 px-1.5 py-1 text-slate-900" />
          </label>
        </div>
        <div className="flex gap-1">
          {[['total', 'Ẩn Tổng'], ['a', 'Ẩn Số 1'], ['b', 'Ẩn Số 2'], ['none', 'Hiện hết']].map(([k, l]) => (
            <button key={k} type="button" onClick={() => set({ hide: k })} className={`flex-1 cursor-pointer rounded-lg border py-1 text-[10px] font-bold ${params.hide === k ? 'border-amber-500 bg-amber-100 text-amber-950' : 'border-slate-200 text-slate-700 hover:bg-slate-50'}`}>{l}</button>
          ))}
        </div>
      </div>
    )
  }
  // shapeRuler
  return (
    <div className="flex flex-col gap-2">
      <div className="grid grid-cols-3 gap-1">
        {[['polyline', 'Gấp khúc'], ['ruler', 'Thước cm'], ['cylinder', 'Khối trụ'], ['sphere', 'Khối cầu'], ['cube', 'Lập phương'], ['box', 'Hộp CN']].map(([k, l]) => (
          <button key={k} type="button" onClick={() => set({ mode: k })} className={`cursor-pointer rounded-lg border py-1 text-[10px] font-bold ${params.mode === k ? 'border-amber-500 bg-amber-100 text-amber-950' : 'border-slate-200 text-slate-700 hover:bg-slate-50'}`}>{l}</button>
        ))}
      </div>
      {params.mode === 'polyline' && (
        <div className="grid grid-cols-4 gap-1">
          <label className="text-[10px] font-bold text-slate-700">AB
            <NumInput min={1} max={99} value={params.ab ?? 4} onCommit={(ab) => set({ ab }, 'viz_poly_ab')} className="mt-0.5 w-full rounded-lg border border-slate-300 px-1 py-0.5 text-slate-900" />
          </label>
          <label className="text-[10px] font-bold text-slate-700">BC
            <NumInput min={1} max={99} value={params.bc ?? 5} onCommit={(bc) => set({ bc }, 'viz_poly_bc')} className="mt-0.5 w-full rounded-lg border border-slate-300 px-1 py-0.5 text-slate-900" />
          </label>
          <label className="text-[10px] font-bold text-slate-700">CD
            <NumInput min={1} max={99} value={params.cd ?? 3} onCommit={(cd) => set({ cd }, 'viz_poly_cd')} className="mt-0.5 w-full rounded-lg border border-slate-300 px-1 py-0.5 text-slate-900" />
          </label>
          <label className="text-[10px] font-bold text-slate-700">Đơn vị
            <select value={params.unit || 'cm'} onChange={(e) => set({ unit: e.target.value })} className="mt-0.5 w-full rounded-lg border border-slate-300 bg-white px-0.5 py-0.5 text-slate-900">
              <option value="cm">cm</option><option value="dm">dm</option><option value="m">m</option>
            </select>
          </label>
        </div>
      )}
      {params.mode === 'ruler' && (
        <label className="text-xs font-bold text-slate-700">Độ dài bút chì ({params.rulerLen ?? 7} {params.unit || 'cm'})
          <input
            type="range"
            min={2}
            max={10}
            value={params.rulerLen ?? 7}
            onChange={(e) => set({ rulerLen: Number(e.target.value) }, 'viz_ruler_len')}
            className="mt-1 w-full cursor-pointer accent-amber-500"
          />
        </label>
      )}
    </div>
  )
}

/* ---------- Nút "Thông số" cố định + Bảng chỉnh qua Portal (document.body) ---------- */
export function MathParamTrigger({ item, selected, zoom, onUpdate }) {
  const [open, setOpen] = useState(false)
  const [pos, setPos] = useState({ top: 0, left: 0 })
  const btnRef = useRef(null)
  const popRef = useRef(null)
  const p = item.params || {}

  useEffect(() => {
    if (!selected) setOpen(false)
  }, [selected])

  const updatePos = useCallback(() => {
    const el = btnRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const vw = window.innerWidth
    const vh = window.innerHeight
    const popW = popRef.current?.offsetWidth || POP_W
    const popH = popRef.current?.offsetHeight || 220

    const spaceBelow = vh - r.bottom - PAD
    const spaceAbove = r.top - PAD
    let top = r.bottom + GAP
    if (spaceBelow < popH + GAP && spaceAbove > spaceBelow) {
      top = Math.max(PAD, r.top - GAP - popH)
    } else {
      top = Math.max(PAD, Math.min(vh - popH - PAD, top))
    }

    let left = r.left
    if (left + popW > vw - PAD) {
      left = r.right - popW
    }
    left = Math.max(PAD, Math.min(vw - popW - PAD, left))

    setPos({ top: Math.round(top), left: Math.round(left) })
  }, [])

  useLayoutEffect(() => {
    if (!open) return
    updatePos()
    const raf = requestAnimationFrame(updatePos)
    return () => cancelAnimationFrame(raf)
  }, [open, updatePos, item.x, item.y, item.w, item.h, item.rotate, zoom, p.mode])

  useEffect(() => {
    if (!open) return
    const onOutside = (e) => {
      if (btnRef.current?.contains(e.target) || popRef.current?.contains(e.target)) return
      setOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        e.stopImmediatePropagation()
        setOpen(false)
      }
    }
    const onRelayout = () => updatePos()
    document.addEventListener('mousedown', onOutside)
    window.addEventListener('keydown', onKey, true)
    window.addEventListener('resize', onRelayout)
    window.addEventListener('scroll', onRelayout, true)

    let ro = null
    if (typeof ResizeObserver !== 'undefined' && popRef.current) {
      ro = new ResizeObserver(onRelayout)
      ro.observe(popRef.current)
    }
    return () => {
      document.removeEventListener('mousedown', onOutside)
      window.removeEventListener('keydown', onKey, true)
      window.removeEventListener('resize', onRelayout)
      window.removeEventListener('scroll', onRelayout, true)
      ro?.disconnect()
    }
  }, [open, updatePos])

  if (!selected) return null

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        data-html2canvas-ignore="true"
        onMouseDown={(e) => e.stopPropagation()}
        onPointerDown={(e) => e.stopPropagation()}
        onClick={(e) => { e.stopPropagation(); setOpen((o) => !o) }}
        aria-expanded={open}
        title="Chỉnh thông số hình Toán học"
        style={{ opacity: 1, pointerEvents: 'auto' }}
        className={`no-print print:hidden inline-flex h-6 cursor-pointer items-center gap-1 rounded-full px-2 text-[11px] font-extrabold transition-colors ${
          open
            ? 'bg-blue-600 text-white shadow-xs'
            : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
        }`}
      >
        <SlidersHorizontal size={12} /> Thông số
      </button>

      {open && typeof document !== 'undefined' && createPortal(
        <div
          ref={popRef}
          data-html2canvas-ignore="true"
          data-param-popover="true"
          onMouseDown={(e) => e.stopPropagation()}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => e.stopPropagation()}
          onKeyDown={(e) => {
            if (['Delete', 'Backspace', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
              e.stopPropagation()
            }
          }}
          style={{ position: 'fixed', top: `${pos.top}px`, left: `${pos.left}px`, width: `${POP_W}px`, zIndex: 9999, fontSize: '12px' }}
          className="no-print print:hidden rounded-2xl border border-slate-200 bg-white p-3 text-slate-800 shadow-[0_18px_44px_-8px_rgba(15,23,42,0.3)]"
        >
          <div className="mb-2.5 flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
            <div className="flex items-center gap-1.5 font-extrabold text-slate-900">
              <SlidersHorizontal size={13} className="text-blue-600" />
              <span>{VIZ_TITLES[item.vizType] || 'Thông số hình Toán'}</span>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="cursor-pointer rounded-lg bg-blue-50 px-2 py-0.5 text-[11px] font-extrabold text-blue-700 hover:bg-blue-100"
              >
                Xong
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Đóng bảng thông số"
                title="Đóng (Esc)"
                className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={14} />
              </button>
            </div>
          </div>
          <ParamEditor
            vizType={item.vizType}
            params={p}
            onChange={(next, historyKey) => onUpdate({ params: next }, historyKey)}
          />
        </div>,
        document.body,
      )}
    </>
  )
}

export default function MathVisualizer({ item, lineArt, show = false }) {
  const p = item.params || {}
  return (
    <div className="relative h-full w-full select-none">
      {item.vizType === 'clock' && <ClockSvg p={p} lineArt={lineArt} show={show} />}
      {item.vizType === 'numline' && <NumLineSvg p={p} lineArt={lineArt} show={show} />}
      {item.vizType === 'scale' && <ScaleSvg p={p} lineArt={lineArt} show={show} />}
      {item.vizType === 'partwhole' && <PartWholeSvg p={p} lineArt={lineArt} show={show} />}
      {item.vizType === 'shapeRuler' && <ShapeRulerSvg p={p} lineArt={lineArt} show={show} />}
    </div>
  )
}
