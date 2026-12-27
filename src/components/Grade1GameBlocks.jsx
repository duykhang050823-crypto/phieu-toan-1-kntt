import React from 'react'
import { Trophy } from 'lucide-react'
import Editable from './Editable'

/* ==================== 1. ĐOÀN TÀU SỐ LIÊN TIẾP (PV 10 / TRÒN CHỤC / PV 100) ==================== */
const TRAIN_PRESETS = [
  ['PV 10 tăng', [3, 4, 5, 6, 7, 8], [1, 3, 5]],
  ['PV 10 giảm', [10, 9, 8, 7, 6, 5], [1, 4]],
  ['Tròn chục', [10, 20, 30, 40, 50, 60], [2, 4, 5]],
  ['PV 100', [45, 46, 47, 48, 49, 50], [1, 3, 4]],
]

export function G1NumberTrainBlock({ b, upd, ctx }) {
  const { show, lineArt } = ctx
  const nums = Array.isArray(b.nums) && b.nums.length ? b.nums : [3, 4, 5, 6, 7, 8]
  const blanks = Array.isArray(b.blanks) ? b.blanks : [1, 3, 5]
  const carColors = ['#fed7aa', '#fef08a', '#bbf7d0', '#bae6fd', '#fbcfe8', '#ddd6fe']

  const toggleBlank = (i) => {
    const next = blanks.includes(i) ? blanks.filter((x) => x !== i) : [...blanks, i]
    upd((x) => ({ ...x, blanks: next }))
  }

  return (
    <div>
      <div className="no-print mb-2 flex flex-wrap items-center gap-1" style={{ fontSize: '11px' }}>
        <span className="font-bold text-slate-500">Dãy số:</span>
        {TRAIN_PRESETS.map(([lb, arr, bl]) => (
          <button
            key={lb}
            type="button"
            onClick={() => upd((x) => ({ ...x, nums: arr, blanks: bl }))}
            className="cursor-pointer rounded-md border border-orange-200 bg-orange-50 px-2 py-0.5 font-bold text-orange-900 hover:bg-orange-100"
          >
            {lb}
          </button>
        ))}
        <span className="ml-1 text-[10px] font-semibold text-slate-400">(Bấm toa tàu để ẩn/hiện ?)</span>
      </div>

      <svg viewBox={`0 0 ${110 + nums.length * 88} 96`} className="h-[5.4em] w-full max-w-full" aria-label="Đoàn tàu số liên tiếp">
        {/* Đường ray */}
        <line x1="8" y1="86" x2={102 + nums.length * 88} y2="86" stroke="#475569" strokeWidth="2.5" strokeDasharray="8 5" />

        {/* Đầu tàu hỏa */}
        <g transform="translate(8, 12)">
          <circle cx="14" cy="4" r="5" fill={lineArt ? '#fff' : '#e2e8f0'} stroke="#64748b" strokeWidth="1.4" />
          <circle cx="24" cy="0" r="3.5" fill={lineArt ? '#fff' : '#f1f5f9'} stroke="#64748b" strokeWidth="1.2" />
          <rect x="16" y="10" width="12" height="16" rx="3" fill={lineArt ? '#fff' : '#f97316'} stroke="#111827" strokeWidth="2.2" />
          <rect x="10" y="24" width="44" height="36" rx="8" fill={lineArt ? '#fff' : '#fb923c'} stroke="#111827" strokeWidth="2.2" />
          <rect x="50" y="14" width="38" height="46" rx="6" fill={lineArt ? '#fff' : '#ea580c'} stroke="#111827" strokeWidth="2.2" />
          <rect x="57" y="21" width="24" height="18" rx="4" fill={lineArt ? '#fff' : '#e0f2fe'} stroke="#111827" strokeWidth="1.8" />
          <polygon points="10,44 2,58 10,58" fill={lineArt ? '#fff' : '#facc15'} stroke="#111827" strokeWidth="2" />
          <circle cx="28" cy="63" r="10" fill={lineArt ? '#fff' : '#334155'} stroke="#111827" strokeWidth="2.2" />
          <circle cx="28" cy="63" r="4" fill="#fff" />
          <circle cx="68" cy="63" r="11" fill={lineArt ? '#fff' : '#334155'} stroke="#111827" strokeWidth="2.2" />
          <circle cx="68" cy="63" r="4.5" fill="#fff" />
        </g>

        {/* Các toa tàu chở số */}
        {nums.map((val, i) => {
          const x = 108 + i * 88
          const isBlank = blanks.includes(i)
          return (
            <g key={i} transform={`translate(${x}, 18)`} onClick={() => toggleBlank(i)} className="cursor-pointer">
              {/* Khớp nối */}
              <line x1="-12" y1="36" x2="2" y2="36" stroke="#111827" strokeWidth="3.5" />
              {/* Thân toa */}
              <rect
                x="2" y="8" width="74" height="48" rx="10"
                fill={lineArt ? '#ffffff' : (isBlank ? '#ffffff' : carColors[i % carColors.length])}
                stroke="#111827" strokeWidth="2.4"
                strokeDasharray={isBlank ? '5 3' : undefined}
              />
              {/* Bánh xe */}
              <circle cx="20" cy="59" r="8.5" fill={lineArt ? '#fff' : '#475569'} stroke="#111827" strokeWidth="2" />
              <circle cx="20" cy="59" r="3" fill="#fff" />
              <circle cx="58" cy="59" r="8.5" fill={lineArt ? '#fff' : '#475569'} stroke="#111827" strokeWidth="2" />
              <circle cx="58" cy="59" r="3" fill="#fff" />
              {/* Số trên toa */}
              <text
                x="39" y="40"
                textAnchor="middle"
                fontSize="24"
                fontWeight="800"
                fontFamily='"Baloo 2", Nunito, sans-serif'
                fill={isBlank ? (show ? '#e11d48' : '#94a3b8') : '#111827'}
              >
                {isBlank ? (show ? val : '?') : val}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

/* ==================== 2. KHOANH TRÒN SỐ LỚN NHẤT / BÉ NHẤT ==================== */
export function G1CircleMaxMinBlock({ b, upd, ctx }) {
  const { show, lineArt } = ctx
  const mode = b.mode === 'min' ? 'min' : 'max'
  const shape = ['apple', 'star', 'jar'].includes(b.shape) ? b.shape : 'apple'
  const nums = Array.isArray(b.nums) && b.nums.length ? b.nums : [4, 9, 6, 2]
  const targetVal = mode === 'max' ? Math.max(...nums) : Math.min(...nums)

  const setNum = (idx, v) =>
    upd((x) => ({ ...x, nums: (x.nums || nums).map((n, i) => (i === idx ? Math.max(0, Math.min(100, Number(v) || 0)) : n)) }))

  return (
    <div>
      <div className="no-print mb-2 flex flex-wrap items-center gap-1.5" style={{ fontSize: '11px' }}>
        <span className="font-bold text-slate-500">Yêu cầu:</span>
        {[['max', 'Số lớn nhất'], ['min', 'Số bé nhất']].map(([k, lb]) => (
          <button
            key={k}
            type="button"
            onClick={() => upd((x) => ({
              ...x,
              mode: k,
              prompt: k === 'max' ? 'Khoanh tròn vào số LỚN NHẤT:' : 'Khoanh tròn vào số BÉ NHẤT:',
            }))}
            className={`cursor-pointer rounded-md border px-2 py-0.5 font-bold ${mode === k ? 'border-orange-500 bg-orange-100 text-orange-900' : 'border-slate-200 bg-white text-slate-600'}`}
          >
            {lb}
          </button>
        ))}
        <span className="ml-1 font-bold text-slate-500">Hình:</span>
        {[['apple', 'Quả táo'], ['star', 'Ngôi sao'], ['jar', 'Chiếc lọ']].map(([k, lb]) => (
          <button
            key={k}
            type="button"
            onClick={() => upd((x) => ({ ...x, shape: k }))}
            className={`cursor-pointer rounded-md border px-2 py-0.5 font-bold ${shape === k ? 'border-amber-500 bg-amber-100 text-amber-900' : 'border-slate-200 bg-white text-slate-600'}`}
          >
            {lb}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-around gap-3 py-1">
        {nums.map((val, idx) => {
          const isAns = val === targetVal
          return (
            <div key={idx} className="relative flex flex-col items-center">
              <svg viewBox="0 0 92 92" className="h-[5.2em] w-[5.2em]" aria-label={`Số ${val}`}>
                {shape === 'apple' && (
                  <g>
                    <path d="M46 22c2-9 10-12 16-9-3 6-8 10-16 9z" fill={lineArt ? '#fff' : '#4ade80'} stroke="#111827" strokeWidth="2.2" />
                    <path d="M46 24c-2-5-4-9-4-12" stroke="#78350f" strokeWidth="2.5" strokeLinecap="round" />
                    <path d="M46 24c-14-4-28 8-26 28 2 18 14 28 26 24 12 4 24-6 26-24 2-20-12-32-26-28z" fill={lineArt ? '#fff' : '#fca5a5'} stroke="#111827" strokeWidth="2.4" />
                  </g>
                )}
                {shape === 'star' && (
                  <polygon
                    points="46,8 57,31 82,35 64,53 68,78 46,66 24,78 28,53 10,35 35,31"
                    fill={lineArt ? '#fff' : '#fde047'}
                    stroke="#111827" strokeWidth="2.4" strokeLinejoin="round"
                  />
                )}
                {shape === 'jar' && (
                  <g>
                    <rect x="28" y="12" width="36" height="10" rx="3" fill={lineArt ? '#fff' : '#fb923c'} stroke="#111827" strokeWidth="2.2" />
                    <rect x="20" y="22" width="52" height="58" rx="14" fill={lineArt ? '#fff' : '#bae6fd'} stroke="#111827" strokeWidth="2.4" />
                  </g>
                )}
                <text x="46" y="57" textAnchor="middle" fontSize="24" fontWeight="800" fontFamily='"Baloo 2", Nunito, sans-serif' fill="#111827">
                  {val}
                </text>
                {show && isAns && (
                  <circle cx="46" cy="48" r="40" fill="none" stroke="#e11d48" strokeWidth="3.5" strokeDasharray="7 3" />
                )}
              </svg>
              <input
                type="number" min={0} max={100} value={val}
                onChange={(e) => setNum(idx, e.target.value)}
                className="no-print mt-0.5 w-11 rounded border border-slate-300 bg-white text-center text-xs font-bold"
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ==================== 3. BÀN CỜ "CẦU THANG – CẦU TRƯỢT" MINI (9–12 Ô) ==================== */
export function G1BoardGameBlock({ b, upd, ctx }) {
  const { show, lineArt } = ctx
  const cells = Array.isArray(b.cells) && b.cells.length ? b.cells : [
    { no: 1, label: 'XUẤT PHÁT', ans: '' },
    { no: 2, label: '3 + 4 = ?', ans: '7' },
    { no: 3, label: '5 ? 8', ans: '<' },
    { no: 4, label: 'Leo thang ↑8', ans: '' },
    { no: 5, label: '9 − 3 = ?', ans: '6' },
    { no: 6, label: 'Trượt ↓2', ans: '' },
    { no: 7, label: '10 ? 7', ans: '>' },
    { no: 8, label: '6 + 4 = ?', ans: '10' },
    { no: 9, label: 'ĐÍCH', ans: '' },
  ]
  const bgPalette = ['#fef3c7', '#ffedd5', '#fce7f3', '#dcfce7', '#e0f2fe', '#ede9fe']

  const setCell = (idx, patch) =>
    upd((x) => ({ ...x, cells: (x.cells || cells).map((c, i) => (i === idx ? { ...c, ...patch } : c)) }))

  return (
    <div className="grid grid-cols-3 gap-2">
      {cells.map((c, idx) => {
        const isStart = idx === 0
        const isEnd = idx === cells.length - 1
        return (
          <div
            key={idx}
            className="relative flex min-h-[4.2em] flex-col items-center justify-center rounded-xl border-2 border-slate-800 p-2 text-center"
            style={{ background: lineArt ? '#ffffff' : (isStart ? '#bbf7d0' : isEnd ? '#fde047' : bgPalette[idx % bgPalette.length]) }}
          >
            <span className="absolute left-1.5 top-1 rounded-full bg-white/90 px-1.5 text-[0.68em] font-extrabold text-slate-700 border border-slate-400">
              {c.no}
            </span>
            <div className="mt-2 flex items-center justify-center gap-1 font-head text-[0.95em] font-extrabold text-slate-900">
              {isEnd && <Trophy size={14} className="flex-none text-amber-700" />}
              <Editable value={c.label} onCommit={(t) => setCell(idx, { label: t })} />
            </div>
            {show && c.ans && (
              <div className="ans text-[0.82em]">Đáp án: {c.ans}</div>
            )}
          </div>
        )
      })}
    </div>
  )
}

/* ==================== 4. BÀI ĐẾM HÌNH GHÉP (NGÔI NHÀ, ĐOÀN TÀU, CHÚ RÔ-BỐT) ==================== */
const COMPOSITE_MODELS = {
  house: {
    name: 'Ngôi nhà',
    counts: { square: 2, circle: 2, triangle: 2, rect: 3 },
    render: (lineArt) => (
      <svg viewBox="0 0 280 155" className="h-[9.2em] w-auto" aria-label="Hình ghép Ngôi nhà">
        {/* Mặt trời (1 hình tròn) */}
        <circle cx="242" cy="30" r="16" fill={lineArt ? '#fff' : '#fde047'} stroke="#111827" strokeWidth="2.4" />
        {/* Ống khói (1 hình chữ nhật) */}
        <rect x="166" y="22" width="18" height="36" fill={lineArt ? '#fff' : '#fca5a5'} stroke="#111827" strokeWidth="2.4" />
        {/* Mái nhà (1 hình tam giác) */}
        <polygon points="120,16 40,74 200,74" fill={lineArt ? '#fff' : '#fb923c'} stroke="#111827" strokeWidth="2.5" strokeLinejoin="round" />
        {/* Thân nhà (1 hình chữ nhật lớn) */}
        <rect x="54" y="74" width="132" height="72" fill={lineArt ? '#fff' : '#fef3c7'} stroke="#111827" strokeWidth="2.5" />
        {/* Cửa chính (1 hình chữ nhật đứng) */}
        <rect x="104" y="102" width="32" height="44" fill={lineArt ? '#fff' : '#93c5fd'} stroke="#111827" strokeWidth="2.4" />
        {/* 2 cửa sổ vuông (2 hình vuông) */}
        <rect x="66" y="92" width="26" height="26" fill={lineArt ? '#fff' : '#bae6fd'} stroke="#111827" strokeWidth="2.2" />
        <rect x="148" y="92" width="26" height="26" fill={lineArt ? '#fff' : '#bae6fd'} stroke="#111827" strokeWidth="2.2" />
        {/* Cửa sổ tròn trên mái (1 hình tròn) */}
        <circle cx="120" cy="54" r="10" fill={lineArt ? '#fff' : '#e0f2fe'} stroke="#111827" strokeWidth="2.2" />
        {/* Cây thông bên cạnh (1 hình tam giác) */}
        <polygon points="236,78 210,146 262,146" fill={lineArt ? '#fff' : '#86efac'} stroke="#111827" strokeWidth="2.4" strokeLinejoin="round" />
      </svg>
    ),
  },
  train: {
    name: 'Đoàn tàu',
    counts: { square: 2, circle: 4, triangle: 1, rect: 3 },
    render: (lineArt) => (
      <svg viewBox="0 0 300 140" className="h-[8.8em] w-auto" aria-label="Hình ghép Đoàn tàu">
        {/* Ống khói (1 HCN) */}
        <rect x="52" y="20" width="16" height="30" fill={lineArt ? '#fff' : '#fca5a5'} stroke="#111827" strokeWidth="2.4" />
        {/* Đầu máy (1 HCN) */}
        <rect x="34" y="50" width="76" height="54" fill={lineArt ? '#fff' : '#fb923c'} stroke="#111827" strokeWidth="2.5" />
        {/* Mũi tàu (1 tam giác) */}
        <polygon points="34,76 12,104 34,104" fill={lineArt ? '#fff' : '#fde047'} stroke="#111827" strokeWidth="2.4" strokeLinejoin="round" />
        {/* Buồng lái (1 hình vuông) */}
        <rect x="110" y="34" width="54" height="70" fill={lineArt ? '#fff' : '#60a5fa'} stroke="#111827" strokeWidth="2.5" />
        {/* Cửa sổ buồng lái (1 hình vuông) */}
        <rect x="124" y="46" width="26" height="26" fill={lineArt ? '#fff' : '#e0f2fe'} stroke="#111827" strokeWidth="2.2" />
        {/* Toa sau (1 HCN) */}
        <rect x="178" y="48" width="96" height="56" fill={lineArt ? '#fff' : '#86efac'} stroke="#111827" strokeWidth="2.5" />
        <line x1="164" y1="84" x2="178" y2="84" stroke="#111827" strokeWidth="3.5" />
        {/* 4 bánh xe (4 hình tròn) */}
        {[58, 136, 202, 250].map((cx) => (
          <circle key={cx} cx={cx} cy="112" r="15" fill={lineArt ? '#fff' : '#facc15'} stroke="#111827" strokeWidth="2.5" />
        ))}
      </svg>
    ),
  },
  robot: {
    name: 'Chú Rô-bốt',
    counts: { square: 2, circle: 3, triangle: 2, rect: 4 },
    render: (lineArt) => (
      <svg viewBox="0 0 220 165" className="h-[9.5em] w-auto" aria-label="Hình ghép Chú Rô-bốt">
        {/* Ăng-ten tròn (1 tròn) */}
        <circle cx="110" cy="14" r="7" fill={lineArt ? '#fff' : '#f43f5e'} stroke="#111827" strokeWidth="2.2" />
        <line x1="110" y1="21" x2="110" y2="32" stroke="#111827" strokeWidth="2.4" />
        {/* Đầu (1 hình vuông) */}
        <rect x="86" y="32" width="48" height="44" fill={lineArt ? '#fff' : '#bae6fd'} stroke="#111827" strokeWidth="2.4" />
        {/* 2 mắt tròn (2 tròn) */}
        <circle cx="99" cy="50" r="6" fill={lineArt ? '#fff' : '#fde047'} stroke="#111827" strokeWidth="2" />
        <circle cx="121" cy="50" r="6" fill={lineArt ? '#fff' : '#fde047'} stroke="#111827" strokeWidth="2" />
        {/* Thân (1 hình vuông lớn) */}
        <rect x="76" y="76" width="68" height="52" fill={lineArt ? '#fff' : '#fdba74'} stroke="#111827" strokeWidth="2.4" />
        {/* 2 tay (2 HCN) */}
        <rect x="44" y="82" width="32" height="16" fill={lineArt ? '#fff' : '#86efac'} stroke="#111827" strokeWidth="2.2" />
        <rect x="144" y="82" width="32" height="16" fill={lineArt ? '#fff' : '#86efac'} stroke="#111827" strokeWidth="2.2" />
        {/* 2 chân (2 HCN) */}
        <rect x="86" y="128" width="18" height="28" fill={lineArt ? '#fff' : '#93c5fd'} stroke="#111827" strokeWidth="2.2" />
        <rect x="116" y="128" width="18" height="28" fill={lineArt ? '#fff' : '#93c5fd'} stroke="#111827" strokeWidth="2.2" />
        {/* 2 mũi chân (2 tam giác) */}
        <polygon points="86,142 70,156 86,156" fill={lineArt ? '#fff' : '#fca5a5'} stroke="#111827" strokeWidth="2" />
        <polygon points="134,142 150,156 134,156" fill={lineArt ? '#fff' : '#fca5a5'} stroke="#111827" strokeWidth="2" />
      </svg>
    ),
  },
}

export function G1CompositeShapesBlock({ b, upd, ctx }) {
  const { show, lineArt } = ctx
  const modelKey = COMPOSITE_MODELS[b.model] ? b.model : 'house'
  const model = COMPOSITE_MODELS[modelKey]

  return (
    <div>
      <div className="no-print mb-2 flex flex-wrap items-center gap-1.5" style={{ fontSize: '11px' }}>
        <span className="font-bold text-slate-500">Chọn hình ghép:</span>
        {Object.entries(COMPOSITE_MODELS).map(([k, m]) => (
          <button
            key={k}
            type="button"
            onClick={() => upd((x) => ({ ...x, model: k }))}
            className={`cursor-pointer rounded-md border px-2 py-0.5 font-bold ${modelKey === k ? 'border-orange-500 bg-orange-100 text-orange-900' : 'border-slate-200 bg-white text-slate-600'}`}
          >
            {m.name}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-around gap-4 rounded-xl border border-slate-200 bg-white/85 p-3">
        <div className="flex items-center justify-center">
          {model.render(lineArt)}
        </div>
        <div className="grid grid-cols-1 gap-2 font-bold">
          {[
            ['square', 'Hình vuông', <rect key="s" x="4" y="4" width="22" height="22" fill={lineArt ? '#fff' : '#fb923c'} stroke="#111827" strokeWidth="2.2" />],
            ['circle', 'Hình tròn', <circle key="c" cx="15" cy="15" r="11" fill={lineArt ? '#fff' : '#fde047'} stroke="#111827" strokeWidth="2.2" />],
            ['triangle', 'Hình tam giác', <polygon key="t" points="15,3 27,26 3,26" fill={lineArt ? '#fff' : '#4ade80'} stroke="#111827" strokeWidth="2.2" strokeLinejoin="round" />],
            ['rect', 'Hình chữ nhật', <rect key="r" x="2" y="7" width="26" height="16" fill={lineArt ? '#fff' : '#60a5fa'} stroke="#111827" strokeWidth="2.2" />],
          ].map(([k, lb, icon]) => (
            <div key={k} className="flex items-center gap-2">
              <svg viewBox="0 0 30 30" className="h-[1.5em] w-[1.5em] flex-none">{icon}</svg>
              <span className="min-w-[7em]">{lb}:</span>
              <span className="box !min-w-[2.3em] !h-[2em]">{show && <span className="ans">{model.counts[k]}</span>}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
