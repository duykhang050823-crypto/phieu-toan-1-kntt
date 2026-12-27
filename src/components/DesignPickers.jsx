import React, { memo, useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import { Icon } from './icons'
import {
  THEME_CATEGORIES, THEME_LIST, THEMES, normalizeVi,
} from '../data/themes'
import {
  BG_PATTERN_LIST, BORDER_CATEGORIES, PAGE_BORDER_LIST, PATTERN_CATEGORIES,
} from '../data/patternsAndBorders'

const PAGE_SIZE = 16

const ThemeCard = memo(function ThemeCard({ th, active, onSelect }) {
  return (
    <button
      type="button"
      title={`${th.name} — ${th.desc}`}
      onClick={() => onSelect(th)}
      className={`group flex cursor-pointer flex-col overflow-hidden rounded-xl border-2 text-left transition-all ${
        active ? 'border-amber-500 ring-2 ring-amber-300' : 'border-slate-200 hover:border-amber-300'
      }`}
    >
      <div
        className="relative flex h-12 w-full items-center justify-between px-2"
        style={{ background: th.paper, borderBottom: `2px ${th.frame || 'solid'} ${th.accent}` }}
      >
        <span
          className="h-3.5 w-11 rounded-full border"
          style={{ background: th.band, borderColor: th.accent }}
        />
        <span className="flex items-center gap-0.5">
          {(th.deco || []).slice(0, 3).map((d, i) => (
            <Icon key={`${d}-${i}`} name={d} size="1.1rem" lineArt={th.lineArt} />
          ))}
        </span>
      </div>
      <div className="bg-white px-2 py-1.5">
        <div className="line-clamp-2 text-[11px] font-extrabold leading-tight text-slate-800">{th.name}</div>
        <div className="mt-0.5 truncate text-[10px] font-semibold text-slate-500">{th.desc}</div>
      </div>
    </button>
  )
})

export function ThemeCatalogPicker({ activeThemeId, onSelectTheme }) {
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState('all')
  const [limit, setLimit] = useState(PAGE_SIZE)

  const filtered = useMemo(() => {
    const q = normalizeVi(query)
    return THEME_LIST.filter((t) => {
      if (cat !== 'all' && t.cat !== cat) return false
      if (q && !t.searchKey.includes(q)) return false
      return true
    })
  }, [query, cat])

  const visible = filtered.slice(0, limit)
  const remaining = filtered.length - visible.length
  const activeTheme = THEMES[activeThemeId]

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs">
      <div className="mb-2 flex items-center justify-between gap-2">
        <div className="font-head text-sm font-extrabold text-slate-800">
          Chọn phong cách phiếu ({filtered.length}/{THEME_LIST.length})
        </div>
        {activeTheme && (
          <span
            title={activeTheme.name}
            className="max-w-[125px] truncate rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-900"
          >
            {activeTheme.name}
          </span>
        )}
      </div>

      {/* Ô tìm kiếm hỗ trợ không dấu */}
      <div className="relative mb-2">
        <Search size={13} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          value={query}
          onChange={(e) => { setQuery(e.target.value); setLimit(PAGE_SIZE) }}
          placeholder="Tìm phong cách (vd: bang xanh, gau bong, cau vong, doan tau)…"
          aria-label="Tìm phong cách phiếu"
          className="h-8 w-full rounded-lg border border-slate-200 bg-slate-50 pl-7 pr-7 text-xs font-semibold text-slate-800 focus:border-amber-400 focus:bg-white"
        />
        {query && (
          <button
            type="button"
            aria-label="Xóa từ khóa"
            onClick={() => { setQuery(''); setLimit(PAGE_SIZE) }}
            className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-slate-700"
          >
            <X size={13} />
          </button>
        )}
      </div>

      {/* Thanh thẻ lọc danh mục cuộn ngang */}
      <div className="thin-scroll mb-2.5 flex gap-1 overflow-x-auto pb-1">
        {THEME_CATEGORIES.map((c) => {
          const on = cat === c.id
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => { setCat(c.id); setLimit(PAGE_SIZE) }}
              className={`flex-none cursor-pointer whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-extrabold transition-colors ${
                on
                  ? 'border-amber-500 bg-amber-500 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-amber-300 hover:bg-amber-50'
              }`}
            >
              {c.label}
            </button>
          )
        })}
      </div>

      {/* Danh sách cuộn mượt có phân trang */}
      <div className="thin-scroll max-h-80 overflow-y-auto pr-1">
        {visible.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 py-6 text-center text-xs font-semibold text-slate-500">
            Không tìm thấy phong cách phù hợp với “{query}”.
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            {visible.map((th) => (
              <ThemeCard
                key={th.id}
                th={th}
                active={activeThemeId === th.id}
                onSelect={onSelectTheme}
              />
            ))}
          </div>
        )}

        {remaining > 0 && (
          <button
            type="button"
            onClick={() => setLimit((n) => n + PAGE_SIZE)}
            className="mt-2.5 flex min-h-[34px] w-full cursor-pointer items-center justify-center rounded-xl border border-amber-300 bg-amber-50 text-xs font-extrabold text-amber-900 hover:bg-amber-100"
          >
            Xem thêm (+{Math.min(PAGE_SIZE, remaining)} / còn {remaining})
          </button>
        )}
      </div>
    </div>
  )
}

function BorderSwatch({ b }) {
  if (b.id === 'none') {
    return (
      <span className="flex h-7 w-7 flex-none items-center justify-center rounded-md border border-dashed border-slate-300 bg-slate-50 text-[10px] font-extrabold text-slate-400">
        ∅
      </span>
    )
  }
  if (b.img) {
    return (
      <span
        className="h-7 w-7 flex-none rounded-md border border-slate-300 bg-white"
        style={{
          backgroundImage: b.img,
          backgroundRepeat: 'repeat-x',
          backgroundPosition: 'center',
          backgroundSize: 'auto 14px',
        }}
      />
    )
  }
  if (b.cornerImg) {
    return (
      <span className="flex h-7 w-7 flex-none items-center justify-center rounded-md border border-slate-300 bg-white">
        <img src={b.cornerImg} alt="" className="h-5 w-5" />
      </span>
    )
  }
  return (
    <span
      className="h-7 w-7 flex-none rounded-md bg-white"
      style={{
        borderWidth: b.widthMul ? `${Math.max(2, Math.round(2 * b.widthMul))}px` : '2px',
        borderStyle: b.cssStyle || 'solid',
        borderColor: b.kind === 'lineart' ? '#111827' : '#d97706',
        borderRadius: b.radius ? '10px' : '4px',
      }}
    />
  )
}

export function PatternAndBorderPicker({ activePattern, activeBorder, onSelectPattern, onSelectBorder }) {
  const [mode, setMode] = useState('pattern') // 'pattern' | 'border'
  const [patQuery, setPatQuery] = useState('')
  const [patCat, setPatCat] = useState('all')
  const [patLimit, setPatLimit] = useState(PAGE_SIZE)

  const [borQuery, setBorQuery] = useState('')
  const [borCat, setBorCat] = useState('all')
  const [borLimit, setBorLimit] = useState(PAGE_SIZE)

  const filteredPatterns = useMemo(() => {
    const q = normalizeVi(patQuery)
    return BG_PATTERN_LIST.filter((p) => {
      if (patCat !== 'all' && p.cat !== patCat) return false
      if (q && !p.searchKey.includes(q)) return false
      return true
    })
  }, [patQuery, patCat])

  const filteredBorders = useMemo(() => {
    const q = normalizeVi(borQuery)
    return PAGE_BORDER_LIST.filter((b) => {
      if (borCat !== 'all' && b.cat !== borCat) return false
      if (q && !b.searchKey.includes(q)) return false
      return true
    })
  }, [borQuery, borCat])

  const visPatterns = filteredPatterns.slice(0, patLimit)
  const remPatterns = filteredPatterns.length - visPatterns.length

  const visBorders = filteredBorders.slice(0, borLimit)
  const remBorders = filteredBorders.length - visBorders.length

  return (
    <div className="mb-3">
      {/* Chuyển đổi gọn giữa 50 Họa tiết nền và 50 Khung viền A4 */}
      <div className="mb-2.5 grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1">
        <button
          type="button"
          onClick={() => setMode('pattern')}
          className={`min-h-[34px] cursor-pointer rounded-lg text-xs font-extrabold transition-colors ${
            mode === 'pattern' ? 'bg-white text-amber-800 shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Họa tiết nền ({BG_PATTERN_LIST.length})
        </button>
        <button
          type="button"
          onClick={() => setMode('border')}
          className={`min-h-[34px] cursor-pointer rounded-lg text-xs font-extrabold transition-colors ${
            mode === 'border' ? 'bg-white text-amber-800 shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Khung viền A4 ({PAGE_BORDER_LIST.length})
        </button>
      </div>

      {mode === 'pattern' ? (
        <>
          <div className="mb-2 flex items-center gap-1.5">
            <div className="relative flex-1">
              <Search size={13} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={patQuery}
                onChange={(e) => { setPatQuery(e.target.value); setPatLimit(PAGE_SIZE) }}
                placeholder="Tìm họa tiết (vd: o ly, cham bi, sao)…"
                aria-label="Tìm họa tiết nền"
                className="h-8 w-full rounded-lg border border-slate-200 bg-slate-50 pl-7 pr-6 text-xs font-semibold text-slate-800 focus:border-amber-400 focus:bg-white"
              />
              {patQuery && (
                <button
                  type="button"
                  aria-label="Xóa tìm kiếm họa tiết"
                  onClick={() => { setPatQuery(''); setPatLimit(PAGE_SIZE) }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-slate-700"
                >
                  <X size={12} />
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={() => onSelectPattern('none')}
              className={`h-8 flex-none cursor-pointer rounded-lg border px-2 text-[11px] font-extrabold ${
                (activePattern || 'none') === 'none'
                  ? 'border-amber-500 bg-amber-100 text-amber-900'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-amber-300'
              }`}
            >
              Tắt nền
            </button>
          </div>

          <div className="thin-scroll mb-2 flex gap-1 overflow-x-auto pb-1">
            {PATTERN_CATEGORIES.map((c) => {
              const on = patCat === c.id
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => { setPatCat(c.id); setPatLimit(PAGE_SIZE) }}
                  className={`flex-none cursor-pointer whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-extrabold ${
                    on
                      ? 'border-amber-500 bg-amber-500 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-amber-300'
                  }`}
                >
                  {c.label}
                </button>
              )
            })}
          </div>

          <div className="thin-scroll max-h-72 overflow-y-auto pr-1">
            {visPatterns.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 py-5 text-center text-xs font-semibold text-slate-500">
                Không có họa tiết khớp “{patQuery}”.
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-1.5">
                {visPatterns.map((p) => {
                  const on = (activePattern || 'none') === p.id
                  return (
                    <button
                      key={p.id}
                      type="button"
                      title={p.name}
                      onClick={() => onSelectPattern(p.id)}
                      className={`flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border-2 px-2 py-1 text-left text-[11px] font-bold transition-colors ${
                        on
                          ? 'border-amber-500 bg-amber-50 text-amber-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-amber-300'
                      }`}
                    >
                      <span className="h-7 w-7 flex-none rounded-md border border-slate-300 bg-white" style={p.css} />
                      <span className="line-clamp-2 leading-tight">{p.name}</span>
                    </button>
                  )
                })}
              </div>
            )}
            {remPatterns > 0 && (
              <button
                type="button"
                onClick={() => setPatLimit((n) => n + PAGE_SIZE)}
                className="mt-2 flex min-h-[32px] w-full cursor-pointer items-center justify-center rounded-xl border border-amber-300 bg-amber-50 text-xs font-extrabold text-amber-900 hover:bg-amber-100"
              >
                Xem thêm họa tiết (+{Math.min(PAGE_SIZE, remPatterns)} / còn {remPatterns})
              </button>
            )}
          </div>
        </>
      ) : (
        <>
          <div className="mb-2 flex items-center gap-1.5">
            <div className="relative flex-1">
              <Search size={13} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={borQuery}
                onChange={(e) => { setBorQuery(e.target.value); setBorLimit(PAGE_SIZE) }}
                placeholder="Tìm khung viền (vd: hoa mai, photocopy, song)…"
                aria-label="Tìm khung viền A4"
                className="h-8 w-full rounded-lg border border-slate-200 bg-slate-50 pl-7 pr-6 text-xs font-semibold text-slate-800 focus:border-amber-400 focus:bg-white"
              />
              {borQuery && (
                <button
                  type="button"
                  aria-label="Xóa tìm kiếm khung viền"
                  onClick={() => { setBorQuery(''); setBorLimit(PAGE_SIZE) }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-slate-700"
                >
                  <X size={12} />
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={() => onSelectBorder('auto')}
              title="Dùng khung viền mặc định của phong cách đang chọn"
              className={`h-8 flex-none cursor-pointer rounded-lg border px-2 text-[11px] font-extrabold ${
                (activeBorder || 'auto') === 'auto'
                  ? 'border-amber-500 bg-amber-100 text-amber-900'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-amber-300'
              }`}
            >
              Theo chủ đề
            </button>
          </div>

          <div className="thin-scroll mb-2 flex gap-1 overflow-x-auto pb-1">
            {BORDER_CATEGORIES.map((c) => {
              const on = borCat === c.id
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => { setBorCat(c.id); setBorLimit(PAGE_SIZE) }}
                  className={`flex-none cursor-pointer whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-extrabold ${
                    on
                      ? 'border-amber-500 bg-amber-500 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-amber-300'
                  }`}
                >
                  {c.label}
                </button>
              )
            })}
          </div>

          <div className="thin-scroll max-h-72 overflow-y-auto pr-1">
            {visBorders.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 py-5 text-center text-xs font-semibold text-slate-500">
                Không có khung viền khớp “{borQuery}”.
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-1.5">
                {visBorders.map((b) => {
                  const on = activeBorder === b.id
                  return (
                    <button
                      key={b.id}
                      type="button"
                      title={b.name}
                      onClick={() => onSelectBorder(b.id)}
                      className={`flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border-2 px-2 py-1 text-left text-[11px] font-bold transition-colors ${
                        on
                          ? 'border-amber-500 bg-amber-50 text-amber-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-amber-300'
                      }`}
                    >
                      <BorderSwatch b={b} />
                      <span className="line-clamp-2 leading-tight">{b.name}</span>
                    </button>
                  )
                })}
              </div>
            )}
            {remBorders > 0 && (
              <button
                type="button"
                onClick={() => setBorLimit((n) => n + PAGE_SIZE)}
                className="mt-2 flex min-h-[32px] w-full cursor-pointer items-center justify-center rounded-xl border border-amber-300 bg-amber-50 text-xs font-extrabold text-amber-900 hover:bg-amber-100"
              >
                Xem thêm khung viền (+{Math.min(PAGE_SIZE, remBorders)} / còn {remBorders})
              </button>
            )}
          </div>
        </>
      )}
    </div>
  )
}
