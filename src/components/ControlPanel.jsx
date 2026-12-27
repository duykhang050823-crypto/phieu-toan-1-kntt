import React, { useRef, useState } from 'react'
import {
  BookOpen, Compass, Copy, Download, FolderOpen, Gamepad2, ImagePlus, Layers, LayoutGrid, Palette,
  Pencil, Save, Search, Sparkles, Trash2, Type, Upload,
} from 'lucide-react'
import { GOALS, TOPICS, lessonByNo, lessonLabel } from '../data/curriculum'
import { THEMES } from '../lib/themes'
import {
  BG_PATTERN_LIST, GRADIENT_DIRS, GRADIENT_PRESETS,
  PAGE_BORDER_LIST, PASTEL_COLORS, SCENIC_BACKGROUNDS,
} from '../lib/backgrounds'
import { PatternAndBorderPicker, ThemeCatalogPicker } from './DesignPickers'
import { Icon, ICON_LABELS, ICON_NAMES } from './icons'
import { ADD_TYPES_CLASSIC, ADD_TYPES_NEW } from './SheetPreview'
import { MATH_VIZ_PRESETS } from './MathVisualizers'
import { STICKER_CATALOG, STICKER_CATEGORIES, Sticker60Svg } from './Stickers60'
import { SHAPE_CATALOG, SHAPE_GROUPS } from './DecorativeShapes'

const normalizeVi = (s) =>
  String(s || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim()

const ELEM_SUBTABS = [
  { id: 'exercises', label: 'Khối Toán 1' },
  { id: 'shapes', label: 'Khung & Hình' },
  { id: 'stickers', label: 'Sticker Lớp 1' },
]

const G1_12_BLOCKS = [
  { type: 'g1TraceNum', name: '1. Tập viết số (0–10) & dấu >, <, =', desc: 'Ô ly 4 ô tiểu học có nét đứt mờ để bé tô', kw: 'tap viet so o ly net dut to so dau lon be bang' },
  { type: 'g1SplitMerge', name: '2. Sơ đồ Tách – Gộp số (Mấy và mấy)', desc: 'Nối 2 nhánh PV 10 & Chục – Đơn vị', kw: 'so do tach gop so may va may chuc don vi' },
  { type: 'g1CountVisual', name: '3. Đếm hình trực quan (Chấm/Que/Khối)', desc: 'Chấm tròn, bó chục que tính, khối lập phương', kw: 'dem hinh truc quan cham tron que tinh khoi lap phuong' },
  { type: 'g1Table100', name: '4. Bảng Các số từ 1 đến 100 (có ô ?)', desc: 'Chọn 1–20, 41–60 hoặc đủ 1–100, bấm ẩn ô', kw: 'bang cac so tu 1 den 100 o trong' },
  { type: 'g1PlaceValue', name: '5. Bảng Chục – Đơn vị (Viết & Đọc số)', desc: 'Thanh chục + ô đơn vị, tự đọc số tiếng Việt', kw: 'bang chuc don vi viet so doc so' },
  { type: 'g1VertNoCarry', name: '6. Đặt tính Cộng / Trừ không nhớ PV 100', desc: 'Thẳng cột Chục – Đơn vị nét to rõ ràng', kw: 'dat tinh cong tru khong nho pham vi 100' },
  { type: 'g1Word5Box', name: '7. Dãy 5 ô phép tính có lời văn', desc: '1–2 câu ngắn + [?][?][?]=[?] + Trả lời', kw: 'day 5 o phep tinh toan co loi van lop 1' },
  { type: 'g1Shapes', name: '8. Nhận diện Hình phẳng & Hình khối', desc: 'Vuông, Tròn, Tam giác, CN & Lập phương, Hộp CN', kw: 'hinh phang hinh khoi vuong tron tam giac chu nhat lap phuong hop' },
  { type: 'g1RulerCm', name: '9. Thước đo cm trực quan (0–15 cm)', desc: 'Thước vạch cm đặt dưới bút chì / băng giấy', kw: 'thuoc do cm do dai but chi bang giay' },
  { type: 'g1ClockHour', name: '10. Đồng hồ xem Giờ đúng (1–12 giờ)', desc: 'Kim dài luôn chỉ số 12, nét số to dễ nhìn', kw: 'dong ho xem gio dung kim ngan kim dai' },
  { type: 'g1CalendarWeek', name: '11. Tờ lịch bóc & 7 ngày trong tuần', desc: 'Tháng–Ngày–Thứ, Hôm qua–Hôm nay–Ngày mai', kw: 'to lich boc ngay thu hai chu nhat 7 ngay trong tuan' },
  { type: 'g1VisualCompare', name: '12. So sánh trực quan (>, <, =)', desc: 'Hai khung đếm hình hoặc hai số kèm ô tròn', kw: 'so sanh truc quan lon hon be hon bang nhau' },
]

const VIVID_10_LIST = [
  { type: 'match', name: '1. Nối hình / Nối phép tính với kết quả', desc: '2 cột hình có chấm đầu nối cho bé kẻ thước', kw: 'noi hinh noi phep tinh ket qua' },
  { type: 'g1NumberTrain', name: '2. Đoàn tàu số liên tiếp', desc: 'Đầu tàu kéo 6 toa PV 10 / Tròn chục / PV 100', kw: 'doan tau so lien tiep toa tau' },
  { type: 'colorby', name: '3. Tô màu theo số / kết quả phép tính', desc: 'Hình nét mảnh ghi phép tính PV 10 để tô sáp', kw: 'to mau theo so ket qua phep tinh' },
  { type: 'maze', name: '4. Tìm đường về nhà (Mê cung số)', desc: 'Ong tìm hoa / Thỏ tìm cà rốt có đáp án đỏ', kw: 'tim duong ve nha me cung so ong tho' },
  { type: 'mathHouse', name: '5. Ngôi nhà Mấy và Mấy', desc: 'Mái nhà tổng 5–10 + các tầng cửa sổ tách số', kw: 'ngoi nha may va may tach gop so' },
  { type: 'g1CircleMaxMin', name: '6. Khoanh tròn số lớn nhất / bé nhất', desc: 'Dãy 4 quả táo / ngôi sao / chiếc lọ ghi số', kw: 'khoanh tron so lon nhat be nhat qua tao ngoi sao' },
  { type: 'chain', name: '7. Con sâu / Chuỗi phép tính 2 bước', desc: 'Chuỗi ô nối mũi tên (5 + 4 → ? − 2 → ?)', kw: 'con sau chuoi phep tinh 2 buoc mui ten' },
  { type: 'g1BoardGame', name: '8. Bàn cờ Cầu thang – Cầu trượt mini', desc: 'Lưới 9 ô trò chơi nhóm so sánh & tính nhẩm', kw: 'ban co cau thang cau truot mini nhom' },
  { type: 'g1CompositeShapes', name: '9. Đếm hình ghép (Nhà / Tàu / Rô-bốt)', desc: 'Đếm hình vuông, tròn, tam giác, chữ nhật', kw: 'dem hinh ghep ngoi nha doan tau ro bot' },
  { type: 'footer', name: '10. Khung Bé tự đánh giá (3 mặt & 5 sao)', desc: 'Rất vui / Bình thường / Cần cố gắng + 5 sao', kw: 'be tu danh gia 3 khuon mat cam xuc 5 ngoi sao' },
]

const TABS = [
  { id: 'sgk', label: 'SGK Toán 1', icon: BookOpen },
  { id: 'elements', label: 'Thành phần', icon: LayoutGrid },
  { id: 'text', label: 'Văn bản', icon: Type },
  { id: 'themes', label: 'Phong cách', icon: Palette },
  { id: 'background', label: 'Nền A4', icon: Layers },
]
const VALID_TAB_IDS = new Set(TABS.map((t) => t.id))

const label = 'mb-1 block text-xs font-extrabold uppercase tracking-wide text-slate-500'
const field = 'min-h-[42px] w-full cursor-pointer rounded-xl border-2 border-slate-200 bg-white px-3 text-sm font-semibold text-slate-800 hover:border-amber-300'
const pill = (on) => `min-h-[40px] flex-1 cursor-pointer rounded-xl border-2 px-2 text-xs font-extrabold transition-colors ${on ? 'border-amber-500 bg-amber-100 text-amber-900' : 'border-slate-200 bg-white text-slate-600 hover:border-amber-300'}`

function Slider({ id, text, value, min, max, step = 1, unit, onChange }) {
  return (
    <div className="mb-3">
      <label htmlFor={id} className="mb-1 flex justify-between text-xs font-bold text-slate-700">
        <span>{text}</span><span className="text-amber-700">{value}{unit}</span>
      </label>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="h-5 w-full cursor-pointer accent-amber-500" />
    </div>
  )
}

function ThemeThumb({ id, active, onClick }) {
  const th = THEMES[id]
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex cursor-pointer flex-col overflow-hidden rounded-xl border-2 text-left transition-all ${active ? 'border-amber-500 ring-2 ring-amber-300' : 'border-slate-200 hover:border-amber-300'}`}
    >
      <div
        className="relative flex h-16 w-full flex-col items-center justify-center p-1.5"
        style={{ background: th.paper, borderBottom: `2px ${th.frame} ${th.accent}` }}
      >
        <div className="flex items-center gap-1">
          <Icon name={th.deco[0]} size="22px" lineArt={th.lineArt} />
          <Icon name={th.deco[1]} size="22px" lineArt={th.lineArt} />
          <Icon name={th.deco[2]} size="22px" lineArt={th.lineArt} />
        </div>
        <div className="mt-1 h-2 w-4/5 rounded-full" style={{ background: th.lineArt ? '#fff' : th.band, border: `1px solid ${th.accent}` }} />
      </div>
      <div className="bg-white px-2 py-1.5">
        <div className="truncate text-xs font-extrabold text-slate-800">{th.name}</div>
        <div className="truncate text-[10px] font-semibold text-slate-500">{th.desc}</div>
      </div>
    </button>
  )
}

export default function ControlPanel({
  sheet, setMeta, setOrientation, selectLesson, onAdd, onAddCanvas, tpl, globalLines,
  onExportJson, onImportJson,
  drawerOpen = true, drawerWidth = 320, isResizing = false, onToggleDrawer, onOpenDrawer,
}) {
  const [rawTab, setRawTab] = useState('sgk')
  const tab = VALID_TAB_IDS.has(rawTab) ? rawTab : 'sgk'
  const setTab = (id) => {
    const next = VALID_TAB_IDS.has(id) ? id : 'sgk'
    setRawTab(next)
    if (!drawerOpen) onOpenDrawer?.()
  }
  const handleRailClick = (id) => {
    const next = VALID_TAB_IDS.has(id) ? id : 'sgk'
    if (drawerOpen && tab === next) {
      onToggleDrawer?.()
      return
    }
    setRawTab(next)
    if (!drawerOpen) onOpenDrawer?.()
  }
  const [name, setName] = useState('')
  const [tplSearch, setTplSearch] = useState('')
  const [elemSubTab, setElemSubTab] = useState('exercises')
  const [elemSearch, setElemSearch] = useState('')
  const [stickerCat, setStickerCat] = useState('all')
  const bgFileRef = useRef(null)
  const jsonFileRef = useRef(null)

  const { meta } = sheet
  const lesson = lessonByNo(meta.lessonNo)
  const vol = lesson.vol
  const topics = TOPICS.filter((t) => t.vol === vol)
  const topic = TOPICS.find((t) => t.no === lesson.topic)
  const go = (no, goal) => selectLesson(no, goal, meta)

  const handleBgImageFile = (e) => {
    const f = e.target.files?.[0]
    if (!f) return
    const reader = new FileReader()
    reader.onload = () => setMeta({ bgImage: reader.result, bgOpacity: meta.bgOpacity > 0.6 ? 0.35 : meta.bgOpacity })
    reader.readAsDataURL(f)
    e.target.value = ''
  }

  return (
    <div className="flex h-full">
      {/* Thanh Icon dọc kiểu Light Studio — sắc nét với thanh chỉ báo màu ngọc */}
      <nav aria-label="Danh mục công cụ" className="z-20 flex w-[74px] flex-none flex-col items-center gap-1.5 border-r border-slate-200 bg-white py-3 text-slate-500">
        {TABS.map(({ id, label: lb, icon: I }) => {
          const on = tab === id
          return (
            <button
              key={id}
              type="button"
              title={drawerOpen && on ? `${lb} (bấm lại để thu gọn)` : lb}
              onClick={() => handleRailClick(id)}
              className={`relative flex w-[60px] cursor-pointer flex-col items-center gap-1 rounded-xl px-1 py-2.5 text-[10px] font-bold transition-all ${
                on && drawerOpen
                  ? 'bg-orange-50 text-orange-700 shadow-xs ring-1 ring-orange-200/80'
                  : on && !drawerOpen
                    ? 'bg-slate-100 text-orange-700 hover:bg-orange-50'
                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {on && drawerOpen && (
                <span className="absolute -left-[7px] top-1/2 h-6 w-[3px] -translate-y-1/2 rounded-r-full bg-orange-500" />
              )}
              <I size={19} strokeWidth={on && drawerOpen ? 2.2 : 1.85} />
              <span className="text-center leading-tight">{lb}</span>
            </button>
          )
        })}
      </nav>

      {/* Nội dung Tab có thể thu gọn & kéo giãn mượt mà */}
      <div
        aria-hidden={!drawerOpen}
        style={{ width: drawerOpen ? `${drawerWidth}px` : '0px' }}
        className={`min-w-0 flex-none overflow-hidden bg-slate-50 ${isResizing ? '' : 'transition-[width] duration-200 ease-out'}`}
      >
        <div style={{ width: `${drawerWidth}px` }} className="thin-scroll h-full overflow-y-auto p-3.5">
        {tab === 'sgk' && (
          <div className="flex flex-col gap-3.5">
            <div className="flex items-center gap-2.5">
              <Icon name="rocket" size="2.2rem" />
              <div>
                <h1 className="font-head text-lg font-extrabold leading-tight text-slate-900">Phiếu Học Tập Toán 1 – KNTT</h1>
                <p className="text-xs font-semibold text-orange-600">Kết nối tri thức · 10 Chủ đề · 41 Bài</p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs">
              <span className={label}>Chọn tập</span>
              <div className="mb-3 flex gap-2">
                {[1, 2].map((v) => (
                  <button key={v} type="button" className={pill(vol === v)}
                    onClick={() => go(TOPICS.find((t) => t.vol === v).lessons[0].no, meta.goal)}>Tập {v}</button>
                ))}
              </div>
              <label className={label} htmlFor="topic">Chủ đề ({topics[0].no}–{topics[topics.length - 1].no})</label>
              <select
                id="topic"
                title={`Chủ đề ${topic.no}: ${topic.title}`}
                className={`${field} mb-2.5`}
                value={topic.no}
                onChange={(e) => go(TOPICS.find((t) => t.no === +e.target.value).lessons[0].no, meta.goal)}
              >
                {topics.map((t) => <option key={t.no} value={t.no} title={`Chủ đề ${t.no}: ${t.title}`}>Chủ đề {t.no}: {t.title}</option>)}
              </select>
              <label className={label} htmlFor="lesson">Bài học</label>
              <select
                id="lesson"
                title={lessonLabel(lesson)}
                className={`${field} mb-1`}
                value={meta.lessonNo}
                onChange={(e) => go(+e.target.value, meta.goal)}
              >
                {topic.lessons.map((l) => <option key={l.no} value={l.no} title={lessonLabel(l)}>{lessonLabel(l)}</option>)}
              </select>
              <p className="mb-2.5 px-0.5 text-[11px] font-semibold leading-snug text-slate-600" title={lessonLabel(lesson)}>
                {lessonLabel(lesson)}
              </p>
              <span className={label}>Mục tiêu tiết học</span>
              <div role="group" aria-label="Mục tiêu tiết học" className="grid grid-cols-3 gap-1 rounded-xl border border-slate-200 bg-slate-100/90 p-1">
                {GOALS.map((g) => {
                  const active = meta.goal === g.id
                  return (
                    <button
                      key={g.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => go(meta.lessonNo, g.id)}
                      className={`min-h-[36px] cursor-pointer rounded-lg px-1.5 text-xs font-extrabold transition-all duration-150 ${
                        active
                          ? 'bg-white text-orange-700 shadow-xs ring-1 ring-orange-200'
                          : 'text-slate-600 hover:bg-white/60 hover:text-slate-900'
                      }`}
                    >
                      {g.label}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs">
              <div className="mb-2 font-head text-sm font-extrabold text-slate-800">Thông tin đầu phiếu</div>
              {[['school', 'Trường'], ['className', 'Lớp'], ['studentName', 'Họ và tên HS'], ['date', 'Thứ / ngày']].map(([k, l]) => (
                <div key={k} className="mb-2">
                  <label htmlFor={k} className="mb-0.5 block text-xs font-bold text-slate-600">{l}</label>
                  <input id={k} value={meta[k]} onChange={(e) => setMeta({ [k]: e.target.value }, k)}
                    className="min-h-[38px] w-full rounded-lg border-2 border-slate-200 px-2.5 text-sm font-semibold focus:border-amber-500" />
                </div>
              ))}
              <span className={label}>Kiểu ô ly đặt tính &amp; viết tay</span>
              <div className="flex gap-1.5">
                <button type="button" className={pill((meta.lineStyle || 'dotted') === 'dotted')} onClick={() => setMeta({ lineStyle: 'dotted' })}>Dòng kẻ chấm</button>
                <button type="button" className={pill(meta.lineStyle === 'oly4')} onClick={() => setMeta({ lineStyle: 'oly4' })}>4 ô ly Tiểu học</button>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs">
              <div className="mb-1 flex items-center justify-between">
                <span className="flex items-center gap-1.5 font-head text-sm font-extrabold text-slate-800">
                  <Save size={15} className="text-amber-600" /> Mẫu phiếu đã lưu ({tpl.list.length})
                </span>
                <span className="text-[10px] font-bold text-emerald-700">Không giới hạn</span>
              </div>
              <div className="flex gap-1.5">
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Đặt tên mẫu…" aria-label="Tên mẫu"
                  onKeyDown={(e) => { if (e.key === 'Enter' && name.trim()) { tpl.save(name.trim()); setName('') } }}
                  className="min-h-[38px] min-w-0 flex-1 rounded-lg border-2 border-slate-200 px-2.5 text-sm font-semibold focus:border-amber-500" />
                <button type="button" onClick={() => { tpl.save(name.trim()); setName('') }}
                  className="min-h-[38px] cursor-pointer rounded-lg bg-amber-500 px-3 text-xs font-extrabold text-white transition-colors hover:bg-amber-600">Lưu</button>
              </div>

              {/* Lưu & Mở file dự án .json để sao lưu / chia sẻ giữa các máy */}
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => onExportJson?.()}
                  title="Tải xuống file dự án .json để sao lưu hoặc gửi cho đồng nghiệp"
                  className="flex min-h-[34px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2 text-[11px] font-bold text-slate-700 transition-colors hover:border-amber-300 hover:bg-amber-50 hover:text-amber-900"
                >
                  <Download size={13} /> Xuất file .json
                </button>
                <button
                  type="button"
                  onClick={() => jsonFileRef.current?.click()}
                  title="Mở lại file dự án phiếu học tập .json từ máy tính"
                  className="flex min-h-[34px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2 text-[11px] font-bold text-slate-700 transition-colors hover:border-sky-300 hover:bg-sky-50 hover:text-sky-900"
                >
                  <Upload size={13} /> Nhập file .json
                </button>
                <input
                  ref={jsonFileRef}
                  type="file"
                  accept=".json,application/json"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0]
                    if (f) onImportJson?.(f)
                    e.target.value = ''
                  }}
                />
              </div>

              {tpl.list.length >= 4 && (
                <div className="relative mt-2">
                  <Search size={13} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    value={tplSearch}
                    onChange={(e) => setTplSearch(e.target.value)}
                    placeholder="Tìm nhanh theo tên mẫu…"
                    aria-label="Tìm mẫu phiếu đã lưu"
                    className="h-8 w-full rounded-lg border border-slate-200 bg-slate-50 pl-7 pr-2 text-xs font-semibold focus:border-amber-400 focus:bg-white"
                  />
                </div>
              )}

              <ul className="mt-2.5 flex max-h-64 flex-col gap-1.5 overflow-y-auto pr-0.5">
                {tpl.list.length === 0 && (
                  <li className="text-xs text-slate-500">Chưa có mẫu nào. Lưu thoải mái bằng IndexedDB, kể cả phiếu có ảnh nền.</li>
                )}
                {tpl.list
                  .filter((t) => !tplSearch.trim() || String(t.name || '').toLowerCase().includes(tplSearch.trim().toLowerCase()))
                  .map((t) => {
                    const ts = t.updatedAt || t.createdAt || (typeof t.id === 'number' ? t.id : null)
                    const dateStr = ts ? new Date(ts).toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit' }) : ''
                    return (
                      <li key={t.id} className="flex items-center gap-1 rounded-xl border border-slate-100 bg-slate-50 p-1.5 hover:border-amber-200 hover:bg-amber-50/40">
                        <button
                          type="button"
                          onClick={() => tpl.load(t)}
                          title={`Mở mẫu “${t.name}”`}
                          className="flex min-w-0 flex-1 cursor-pointer items-start gap-1.5 rounded px-1 py-0.5 text-left"
                        >
                          <FolderOpen size={14} className="mt-0.5 flex-none text-amber-600" />
                          <div className="min-w-0 flex-1">
                            <div className="truncate text-xs font-extrabold text-slate-800">{t.name}</div>
                            {dateStr && <div className="text-[10px] font-semibold text-slate-400">{dateStr}</div>}
                          </div>
                        </button>
                        <button
                          type="button"
                          title="Đổi tên mẫu"
                          aria-label={`Đổi tên ${t.name}`}
                          onClick={() => {
                            const nextName = window.prompt('Nhập tên mới cho mẫu phiếu:', t.name)
                            if (nextName && nextName.trim()) tpl.rename?.(t.id, nextName.trim())
                          }}
                          className="flex h-7 w-7 flex-none cursor-pointer items-center justify-center rounded-lg text-slate-500 hover:bg-slate-200 hover:text-slate-800"
                        >
                          <Pencil size={13} />
                        </button>
                        <button
                          type="button"
                          title="Nhân bản mẫu"
                          aria-label={`Nhân bản ${t.name}`}
                          onClick={() => tpl.duplicate?.(t)}
                          className="flex h-7 w-7 flex-none cursor-pointer items-center justify-center rounded-lg text-slate-500 hover:bg-amber-100 hover:text-amber-800"
                        >
                          <Copy size={13} />
                        </button>
                        <button
                          type="button"
                          title="Xóa mẫu"
                          aria-label={`Xóa ${t.name}`}
                          onClick={() => tpl.remove(t.id)}
                          className="flex h-7 w-7 flex-none cursor-pointer items-center justify-center rounded-lg text-rose-600 hover:bg-rose-100"
                        >
                          <Trash2 size={13} />
                        </button>
                      </li>
                    )
                  })}
              </ul>
            </div>
          </div>
        )}

        {tab === 'elements' && (() => {
          const q = normalizeVi(elemSearch)
          const matchesQ = (txt) => !q || normalizeVi(txt).includes(q)
          const filteredG1 = G1_12_BLOCKS.filter((x) => matchesQ(`${x.name} ${x.desc} ${x.kw}`))
          const filteredVivid = VIVID_10_LIST.filter((x) => matchesQ(`${x.name} ${x.desc} ${x.kw}`))
          const filteredClassic = ADD_TYPES_CLASSIC.filter(([, l]) => matchesQ(l))
          const filteredMathViz = MATH_VIZ_PRESETS.filter((mv) => matchesQ(`${mv.label} ${mv.desc}`))
          const filteredShapes = SHAPE_CATALOG.filter((s) => matchesQ(`${s.name} ${s.keywords}`))
          const filteredStickers = STICKER_CATALOG.filter(
            (s) => (stickerCat === 'all' || s.category === stickerCat) && matchesQ(`${s.name} ${s.keywords}`),
          )

          return (
            <div className="flex flex-col gap-3">
              {/* Thanh tìm kiếm tiếng Việt không dấu */}
              <div className="relative">
                <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={elemSearch}
                  onChange={(e) => setElemSearch(e.target.value)}
                  placeholder="Tìm bài tập, khung, sticker (VD: ong, thap cong)…"
                  className="h-9 w-full rounded-xl border-2 border-slate-200 bg-white pl-8 pr-7 text-xs font-semibold text-slate-800 placeholder:text-slate-400 focus:border-amber-400 focus:outline-none"
                />
                {elemSearch && (
                  <button
                    type="button"
                    onClick={() => setElemSearch('')}
                    aria-label="Xóa từ khóa"
                    className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer text-xs font-extrabold text-slate-400 hover:text-slate-700"
                  >
                    ×
                  </button>
                )}
              </div>

              {/* 3 nhóm thẻ lọc (sub-tabs) */}
              <div className="grid grid-cols-3 gap-1 rounded-xl border border-slate-200/90 bg-slate-100/90 p-1">
                {ELEM_SUBTABS.map((st) => {
                  const active = elemSubTab === st.id
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setElemSubTab(st.id)}
                      className={`cursor-pointer rounded-lg px-1.5 py-1.5 text-[11px] font-bold leading-tight transition-all ${
                        active ? 'bg-white text-orange-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {st.label}
                    </button>
                  )
                })}
              </div>

              {/* SUB-TAB 1: 12 KHỐI SƯ PHẠM SVG TOÁN 1 + BÀI TẬP SINH ĐỘNG */}
              {elemSubTab === 'exercises' && (
                <div className="flex flex-col gap-3">
                  <div className="rounded-2xl border border-orange-200 bg-white p-3 shadow-xs">
                    <div className="mb-2 flex items-center gap-1.5 font-head text-sm font-extrabold text-orange-700">
                      <Sparkles size={14} className="flex-none" /> 12 Khối sư phạm SVG Toán 1 – KNTT
                    </div>
                    <div className="grid grid-cols-1 gap-1.5">
                      {filteredG1.map((ex) => (
                        <button
                          key={ex.type}
                          type="button"
                          onClick={() => onAdd(ex.type)}
                          className="flex min-h-[42px] cursor-pointer flex-col justify-center rounded-xl border border-orange-200 bg-orange-50/70 px-2.5 py-1.5 text-left transition-colors hover:border-orange-400 hover:bg-orange-100"
                        >
                          <span className="text-xs font-extrabold text-orange-950">+ {ex.name}</span>
                          <span className="text-[10px] font-semibold text-orange-800/80">{ex.desc}</span>
                        </button>
                      ))}
                      {filteredG1.length === 0 && <div className="py-2 text-center text-xs font-semibold text-slate-400">Không tìm thấy khối sư phạm phù hợp.</div>}
                    </div>
                  </div>

                  {filteredVivid.length > 0 && (
                  <div className="rounded-2xl border border-amber-200 bg-white p-3 shadow-xs">
                    <div className="mb-2 flex items-center gap-1.5 font-head text-xs font-extrabold uppercase text-amber-800">
                      <Gamepad2 size={14} className="flex-none" /> 10 Dạng bài tập trò chơi Lớp 1
                    </div>
                    <div className="grid grid-cols-1 gap-1.5">
                      {filteredVivid.map((ex) => (
                        <button
                          key={ex.type}
                          type="button"
                          onClick={() => onAdd(ex.type)}
                          className="flex min-h-[40px] cursor-pointer flex-col justify-center rounded-xl border border-amber-200 bg-amber-50/50 px-2.5 py-1.5 text-left transition-colors hover:border-amber-400 hover:bg-amber-100"
                        >
                          <span className="text-xs font-extrabold text-slate-900">+ {ex.name}</span>
                          <span className="text-[10px] font-semibold text-slate-600">{ex.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  )}

                  {filteredClassic.length > 0 && (
                    <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-xs">
                      <div className="mb-1.5 font-head text-xs font-extrabold uppercase text-slate-500">Dạng SGK cơ bản</div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {filteredClassic.map(([t, l]) => (
                          <button key={t} type="button" onClick={() => onAdd(t)}
                            className="min-h-[36px] cursor-pointer rounded-xl border border-slate-200 bg-white px-2 text-left text-xs font-bold text-slate-700 hover:border-amber-400 hover:bg-amber-50">
                            + {l}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {filteredMathViz.length > 0 && (
                    <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-3 shadow-xs">
                      <div className="mb-1 flex items-center gap-1.5 font-head text-sm font-extrabold text-emerald-900">
                        <Compass size={15} /> Công cụ Toán trực quan (SVG)
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {filteredMathViz.map((mv) => (
                          <button
                            key={mv.vizType}
                            type="button"
                            onClick={() => onAddCanvas({ kind: 'mathviz', vizType: mv.vizType, w: mv.w, h: mv.h, params: { ...mv.params } })}
                            className="flex min-h-[42px] cursor-pointer flex-col justify-center rounded-xl border border-emerald-200 bg-white px-2 py-1 text-left hover:border-emerald-500 hover:bg-emerald-50"
                          >
                            <span className="text-xs font-extrabold text-slate-800">+ {mv.label}</span>
                            <span className="text-[10px] font-semibold text-slate-500">{mv.desc}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-3 shadow-xs">
                    <div className="mb-1.5 font-head text-sm font-extrabold text-amber-900">Đánh giá &amp; Khen thưởng</div>
                    <div className="flex flex-col gap-1.5">
                      <button type="button" onClick={() => onAdd('selfeval')}
                        className="flex min-h-[36px] cursor-pointer items-center justify-between rounded-xl border border-amber-200 bg-white px-2.5 text-left text-xs font-bold text-slate-800 hover:border-amber-400 hover:bg-amber-50">
                        <span>+ Khung “Em tự đánh giá”</span><span className="text-[10px] font-semibold text-slate-500">3 cảm xúc</span>
                      </button>
                      <button type="button" onClick={() => onAdd('praise')}
                        className="flex min-h-[36px] cursor-pointer items-center justify-between rounded-xl border border-amber-200 bg-white px-2.5 text-left text-xs font-bold text-slate-800 hover:border-amber-400 hover:bg-amber-50">
                        <span>+ Khung “Lời khen của thầy/cô”</span><span className="text-[10px] font-semibold text-slate-500">5 sao</span>
                      </button>
                      <button type="button" onClick={() => onAdd('footer')}
                        className="flex min-h-[36px] cursor-pointer items-center justify-between rounded-xl border border-amber-300 bg-amber-100/70 px-2.5 text-left text-xs font-extrabold text-amber-950 hover:bg-amber-100">
                        <span>+ Cụm chân trang đầy đủ</span><span className="text-[10px] font-bold text-amber-800">Cả 2 khung</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* SUB-TAB 2: KHUNG & HÌNH KHỐI (18 MẪU MỚI + KÍ TỰ TOÁN) */}
              {elemSubTab === 'shapes' && (
                <div className="flex flex-col gap-3">
                  {SHAPE_GROUPS.map((grp) => {
                    const list = filteredShapes.filter((s) => s.group === grp.id)
                    if (!list.length) return null
                    return (
                      <div key={grp.id} className="rounded-2xl border border-slate-200 bg-white p-3 shadow-xs">
                        <div className="mb-2 font-head text-xs font-extrabold uppercase tracking-wide text-slate-600">{grp.label}</div>
                        <div className="grid grid-cols-2 gap-1.5">
                          {list.map((sh) => (
                            <button
                              key={sh.shape}
                              type="button"
                              onClick={() => onAddCanvas({ kind: 'shape', shape: sh.shape, w: sh.w, h: sh.h, text: sh.text })}
                              className="min-h-[42px] cursor-pointer rounded-xl border border-slate-200/90 bg-white px-2.5 py-1.5 text-left text-xs font-bold text-slate-800 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all hover:-translate-y-0.5 hover:border-teal-300 hover:bg-teal-50/40 hover:shadow-md"
                            >
                              + {sh.name}
                            </button>
                          ))}
                        </div>
                      </div>
                    )
                  })}

                  <div className="rounded-2xl border border-sky-200 bg-sky-50/60 p-3 shadow-xs">
                    <div className="mb-1.5 font-head text-sm font-extrabold text-sky-900">Kí tự &amp; Dấu Toán học rời</div>
                    <div className="mb-2 flex flex-wrap gap-1">
                      {['+', '−', '=', '>', '<', '?', 'Đ', 'S', '→', 'cm', 'giờ'].map((sym) => (
                        <button
                          key={sym}
                          type="button"
                          onClick={() => onAddCanvas({
                            kind: 'text', text: sym, w: sym.length > 1 ? 64 : 48, h: 48,
                            style: { fontFamily: '"Baloo 2", sans-serif', fontSize: 22, bold: true, align: 'center', color: '#0f172a' },
                          })}
                          className="flex h-8 min-w-[34px] cursor-pointer items-center justify-center rounded-lg border border-sky-200 bg-white px-1.5 font-head text-sm font-extrabold text-slate-800 hover:border-sky-500 hover:bg-sky-100"
                        >
                          {sym}
                        </button>
                      ))}
                    </div>
                    <div className="mb-2 flex flex-wrap gap-1">
                      {['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => onAddCanvas({
                            kind: 'text', text: d, w: 46, h: 48,
                            style: { fontFamily: '"Baloo 2", sans-serif', fontSize: 22, bold: true, align: 'center', color: '#1e293b' },
                          })}
                          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white font-head text-sm font-extrabold text-slate-800 hover:border-amber-400 hover:bg-amber-50"
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      <button type="button" onClick={() => onAddCanvas({ kind: 'text', text: ' ', w: 54, h: 48, style: { bg: '#ffffff', borderColor: '#1f2937', borderStyle: 'solid', radius: 8, align: 'center', fontSize: 18, bold: true } })}
                        className="min-h-[32px] cursor-pointer rounded-lg border border-slate-300 bg-white text-[11px] font-bold text-slate-700 hover:border-sky-400 hover:bg-sky-50">
                        + Ô vuông
                      </button>
                      <button type="button" onClick={() => onAddCanvas({ kind: 'text', text: ' ', w: 50, h: 50, style: { bg: '#ffffff', borderColor: '#1f2937', borderStyle: 'solid', radius: 32, align: 'center', fontSize: 18, bold: true } })}
                        className="min-h-[32px] cursor-pointer rounded-lg border border-slate-300 bg-white text-[11px] font-bold text-slate-700 hover:border-sky-400 hover:bg-sky-50">
                        + Ô tròn
                      </button>
                      <button type="button" onClick={() => onAddCanvas({ kind: 'text', text: '?', w: 52, h: 48, style: { bg: '#fef9c3', borderColor: '#d97706', borderStyle: 'dashed', radius: 10, align: 'center', fontFamily: '"Baloo 2", sans-serif', fontSize: 20, bold: true, color: '#b45309' } })}
                        className="min-h-[32px] cursor-pointer rounded-lg border border-amber-300 bg-amber-50 text-[11px] font-bold text-amber-900 hover:bg-amber-100">
                        + Ô dấu ?
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* SUB-TAB 3: STICKER SVG LỚP 1 */}
              {elemSubTab === 'stickers' && (
                <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-xs">
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="font-head text-sm font-extrabold text-slate-800">60 Sticker SVG Lớp 1 (Trong suốt)</span>
                    <span className="rounded-full bg-orange-100 px-2 py-0.5 text-[10px] font-extrabold text-orange-900">
                      {filteredStickers.length} mẫu
                    </span>
                  </div>
                  {/* 6 chip lọc nhanh theo chủ đề con */}
                  <div className="mb-2.5 flex flex-wrap gap-1">
                    {STICKER_CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setStickerCat(cat.id)}
                        className={`cursor-pointer rounded-full border px-2.5 py-0.5 text-[10px] font-bold transition-all ${
                          stickerCat === cat.id
                            ? 'border-orange-500 bg-orange-500 text-white shadow-xs'
                            : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-orange-300 hover:bg-orange-50'
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {filteredStickers.map((stk) => (
                      <button
                        key={stk.id}
                        type="button"
                        title={stk.name}
                        onClick={() => onAddCanvas({ kind: 'sticker', icon: stk.id, w: 78, h: 78 })}
                        className="flex h-[68px] cursor-pointer flex-col items-center justify-center rounded-xl border border-slate-200/80 bg-white p-1.5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all hover:-translate-y-0.5 hover:border-teal-300 hover:bg-teal-50/40 hover:shadow-md"
                      >
                        <Sticker60Svg id={stk.id} size="34px" />
                        <span className="mt-1 max-w-full truncate text-[9px] font-bold text-slate-600">{stk.name}</span>
                      </button>
                    ))}
                  </div>
                  {filteredStickers.length === 0 && (
                    <div className="py-4 text-center text-xs font-semibold text-slate-400">Không tìm thấy sticker phù hợp.</div>
                  )}
                </div>
              )}
            </div>
          )
        })()}

        {tab === 'text' && (
          <div className="flex flex-col gap-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs">
              <div className="mb-2 font-head text-sm font-extrabold text-slate-800">Thêm văn bản lên A4</div>
              <button type="button" onClick={() => onAddCanvas({ kind: 'text', text: 'TIÊU ĐỀ LỚN', w: 340, h: 56, style: { fontFamily: '"Baloo 2", sans-serif', fontSize: 24, bold: true, align: 'center', color: '#b45309' } })}
                className="mb-2 flex min-h-[54px] w-full cursor-pointer items-center justify-center rounded-xl border-2 border-slate-200 bg-amber-50/50 font-head text-xl font-extrabold text-slate-900 hover:border-amber-400">
                + Thêm Tiêu đề lớn
              </button>
              <button type="button" onClick={() => onAddCanvas({ kind: 'text', text: 'Tiểu đề phần bài tập', w: 280, h: 46, style: { fontFamily: 'Nunito, sans-serif', fontSize: 17, bold: true, color: '#0369a1' } })}
                className="mb-2 flex min-h-[46px] w-full cursor-pointer items-center justify-center rounded-xl border-2 border-slate-200 bg-white text-base font-bold text-slate-700 hover:border-amber-400">
                + Thêm Tiểu đề
              </button>
              <button type="button" onClick={() => onAddCanvas({ kind: 'text', text: 'Ghi chú / Gợi ý cho học sinh…', w: 260, h: 72, style: { fontFamily: 'Nunito, sans-serif', fontSize: 14, bg: '#fef9c3', borderColor: '#f59e0b', borderStyle: 'dashed', radius: 10 } })}
                className="flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-xl border-2 border-dashed border-amber-300 bg-amber-50/40 text-sm font-bold text-amber-900 hover:bg-amber-50">
                + Ô văn bản ghi chú
              </button>
            </div>
            <p className="px-1 text-xs font-semibold text-slate-500">Mẹo: Bấm chọn khung chữ trên tờ A4 để đổi Font (Nunito, Quicksand, Baloo 2, Comic Neue), màu chữ, căn lề ở thanh công cụ phía trên.</p>
          </div>
        )}

        {tab === 'themes' && (
          <div className="flex flex-col gap-3.5">
            <ThemeCatalogPicker
              activeThemeId={meta.theme}
              onSelectTheme={(th) =>
                setMeta({
                  theme: th.id,
                  deco: [...th.deco],
                  bw: !!th.lineArt,
                  paperBg: '',
                  bgImage: '',
                  bgType: 'solid',
                  frameBorderStyle: 'auto',
                  frameBorderColor: '',
                })
              }
            />

            <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs">
              <div className="mb-2 font-head text-sm font-extrabold text-slate-800">Khổ giấy &amp; Cỡ chữ</div>
              <span className={label}>Khổ giấy</span>
              <div className="mb-3 flex gap-2">
                <button type="button" className={pill(meta.orientation === 'portrait')} onClick={() => (setOrientation ? setOrientation('portrait') : setMeta({ orientation: 'portrait' }))}>A4 Dọc</button>
                <button type="button" className={pill(meta.orientation === 'landscape')} onClick={() => (setOrientation ? setOrientation('landscape') : setMeta({ orientation: 'landscape' }))}>A4 Ngang</button>
              </div>
              <Slider id="font" text="Cỡ chữ chung Lớp 1 (khuyên ≥14.5pt)" value={meta.fontPt} min={13} max={22} step={0.5} unit="pt" onChange={(v) => setMeta({ fontPt: v }, 'font')} />
              {meta.fontPt < 14.5 && (
                <div className="-mt-1.5 mb-2.5 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-900">
                  Đang thu nhỏ cỡ chữ ({meta.fontPt}pt) để ép gọn vừa 1 trang A4.
                </div>
              )}
              <Slider id="margin" text="Lề giấy" value={meta.margin} min={5} max={22} unit="mm" onChange={(v) => setMeta({ margin: v }, 'margin')} />
              <label className="flex min-h-[36px] cursor-pointer items-center gap-2 text-xs font-bold text-slate-700">
                <input type="checkbox" className="h-4 w-4 accent-amber-500" checked={meta.bw} onChange={(e) => setMeta({ bw: e.target.checked })} /> Chế độ nét mảnh đen trắng
              </label>
              <button type="button" onClick={() => setTab('background')}
                className="mt-2 flex min-h-[38px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border-2 border-amber-300 bg-amber-50 text-xs font-extrabold text-amber-900 hover:bg-amber-100">
                <Layers size={14} /> Mở trình thiết kế Nền &amp; Viền A4 →
              </button>
            </div>
          </div>
        )}

        {tab === 'background' && (
          <div className="flex flex-col gap-3.5">
            {/* 1. Màu nền & Dải màu */}
            <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs">
              <div className="mb-2 font-head text-sm font-extrabold text-slate-800">1. Màu nền &amp; Dải màu</div>
              <div className="mb-3 flex gap-2">
                <button type="button" className={pill((meta.bgType || 'solid') === 'solid')} onClick={() => setMeta({ bgType: 'solid', bgImage: '' })}>Màu đơn</button>
                <button type="button" className={pill(meta.bgType === 'gradient')} onClick={() => setMeta({ bgType: 'gradient', bgImage: '' })}>Chuyển sắc</button>
              </div>

              {(meta.bgType || 'solid') === 'solid' ? (
                <>
                  <div className="mb-2.5 flex flex-wrap gap-1.5">
                    {PASTEL_COLORS.map((c) => {
                      const active = !meta.bgImage && (meta.paperBg || THEMES[meta.theme]?.paper || '#ffffff').toLowerCase() === c.color
                      return (
                        <button
                          key={c.id}
                          type="button"
                          title={c.name}
                          onClick={() => setMeta({ paperBg: c.color, bgType: 'solid', bgImage: '', bw: false })}
                          className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 transition-transform hover:scale-105 ${active ? 'border-amber-500 ring-2 ring-amber-300' : 'border-slate-300'}`}
                          style={{ background: c.color }}
                        />
                      )
                    })}
                    <label title="Chọn màu tự do" className="flex h-9 cursor-pointer items-center gap-1 rounded-full border-2 border-slate-200 bg-slate-50 px-2.5 text-[11px] font-bold text-slate-700 hover:border-amber-400">
                      <span>Tự chọn</span>
                      <input type="color" value={meta.paperBg || THEMES[meta.theme]?.paper || '#ffffff'} onChange={(e) => setMeta({ paperBg: e.target.value, bgType: 'solid', bgImage: '', bw: false })} className="h-5 w-5 cursor-pointer border-0 bg-transparent p-0" />
                    </label>
                  </div>
                </>
              ) : (
                <>
                  <div className="mb-2.5 grid grid-cols-2 gap-1.5">
                    {GRADIENT_PRESETS.map((g) => (
                      <button key={g.name} type="button" onClick={() => setMeta({ bgType: 'gradient', bgGrad1: g.c1, bgGrad2: g.c2, bgImage: '', bw: false })}
                        className="flex h-10 cursor-pointer items-center justify-center rounded-xl border-2 border-slate-200 text-xs font-extrabold text-slate-700 hover:border-amber-400"
                        style={{ background: `linear-gradient(${meta.bgGradDir || '180deg'}, ${g.c1}, ${g.c2})` }}>
                        {g.name}
                      </button>
                    ))}
                  </div>
                  <div className="mb-2.5 flex items-center gap-2">
                    <label className="flex flex-1 cursor-pointer items-center justify-between rounded-xl border border-slate-200 px-2.5 py-1.5 text-xs font-bold">
                      <span>Màu 1</span>
                      <input type="color" value={meta.bgGrad1 || '#fffbeb'} onChange={(e) => setMeta({ bgType: 'gradient', bgGrad1: e.target.value, bgImage: '' })} className="h-6 w-7 cursor-pointer border-0 bg-transparent" />
                    </label>
                    <label className="flex flex-1 cursor-pointer items-center justify-between rounded-xl border border-slate-200 px-2.5 py-1.5 text-xs font-bold">
                      <span>Màu 2</span>
                      <input type="color" value={meta.bgGrad2 || '#fce7f3'} onChange={(e) => setMeta({ bgType: 'gradient', bgGrad2: e.target.value, bgImage: '' })} className="h-6 w-7 cursor-pointer border-0 bg-transparent" />
                    </label>
                  </div>
                  <span className={label}>Hướng chuyển sắc</span>
                  <div className="flex gap-1.5">
                    {GRADIENT_DIRS.map((d) => (
                      <button key={d.id} type="button" className={pill((meta.bgGradDir || '180deg') === d.id)} onClick={() => setMeta({ bgType: 'gradient', bgGradDir: d.id, bgImage: '' })}>
                        {d.label}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* 2. Họa tiết nền & Khung viền độc lập (50 Họa tiết + 50 Khung viền) */}
            <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs">
              <div className="mb-2 font-head text-sm font-extrabold text-slate-800">2. Họa tiết nền &amp; Khung viền ({BG_PATTERN_LIST.length + PAGE_BORDER_LIST.length})</div>
              <PatternAndBorderPicker
                activePattern={meta.bgPattern || 'none'}
                activeBorder={meta.frameBorderStyle || 'auto'}
                onSelectPattern={(pid) => setMeta({ bgPattern: pid })}
                onSelectBorder={(bid) => setMeta({ frameBorderStyle: bid })}
              />

              <Slider id="border-w" text="Độ dày viền" value={meta.frameBorderWidth ?? 3} min={1} max={8} unit="px" onChange={(v) => setMeta({ frameBorderWidth: v }, 'bw')} />

              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">Màu khung viền</span>
                <div className="flex items-center gap-1.5">
                  <input type="color" value={meta.frameBorderColor || THEMES[meta.theme]?.accent || '#15803d'} onChange={(e) => setMeta({ frameBorderColor: e.target.value })} className="h-7 w-9 cursor-pointer rounded border border-slate-300" />
                  {meta.frameBorderColor && <button type="button" onClick={() => setMeta({ frameBorderColor: '' })} className="cursor-pointer rounded border border-slate-200 px-2 py-1 text-xs font-bold">Mặc định</button>}
                </div>
              </div>

              <label className="flex min-h-[34px] cursor-pointer items-center gap-2 text-xs font-bold text-slate-700">
                <input type="checkbox" className="h-4 w-4 accent-amber-500" checked={meta.showDeco} onChange={(e) => setMeta({ showDeco: e.target.checked })} /> Họa tiết trang trí 4 góc
              </label>
              {meta.showDeco && (
                <div className="mt-1.5 flex flex-wrap gap-1">
                  {['farm', 'ocean', 'space', 'forest', 'festival', 'school'].map((id) => (
                    <button key={id} type="button" onClick={() => setMeta({ deco: [...THEMES[id].deco] })}
                      className="cursor-pointer rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-bold text-slate-700 hover:border-amber-400 hover:bg-amber-50">
                      {THEMES[id].name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 3. Ảnh nền tùy chỉnh & Cảnh quan lớp 1 */}
            <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs">
              <div className="mb-2 font-head text-sm font-extrabold text-slate-800">3. Ảnh nền &amp; Cảnh quan lớp 1</div>
              <input ref={bgFileRef} type="file" accept="image/*" onChange={handleBgImageFile} className="hidden" />
              <button type="button" onClick={() => bgFileRef.current?.click()}
                className="mb-2.5 flex min-h-[40px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-orange-500 px-3 text-xs font-extrabold text-white hover:bg-orange-600">
                <ImagePlus size={16} /> Tải ảnh nền từ máy tính
              </button>

              <span className={label}>Cảnh quan lớp 1 có sẵn</span>
              <div className="mb-2.5 grid grid-cols-2 gap-1.5">
                {SCENIC_BACKGROUNDS.map((sc) => {
                  const on = meta.bgImage === sc.src
                  return (
                    <button key={sc.id} type="button" onClick={() => setMeta({ bgImage: sc.src, bgOpacity: meta.bgOpacity > 0.7 ? 0.45 : meta.bgOpacity, bw: false })}
                      className={`overflow-hidden rounded-xl border-2 text-left transition-all ${on ? 'border-amber-500 ring-2 ring-amber-300' : 'border-slate-200 hover:border-amber-300'}`}>
                      <div className="h-12 w-full bg-cover bg-center" style={{ backgroundImage: `url("${sc.src}")` }} />
                      <div className="bg-white px-2 py-1 text-[11px] font-bold text-slate-700">{sc.name}</div>
                    </button>
                  )
                })}
              </div>

              {meta.bgImage && (
                <>
                  <span className={label}>Căn chỉnh ảnh nền</span>
                  <div className="mb-2 flex gap-1.5">
                    {[['cover', 'Phủ kín'], ['contain', 'Vừa khung'], ['tile', 'Lặp lại']].map(([m, lb]) => (
                      <button key={m} type="button" className={pill((meta.bgImageMode || 'cover') === m)} onClick={() => setMeta({ bgImageMode: m })}>{lb}</button>
                    ))}
                  </div>
                  <button type="button" onClick={() => setMeta({ bgImage: '' })}
                    className="flex min-h-[36px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 text-xs font-extrabold text-rose-700 hover:bg-rose-100">
                    <Trash2 size={14} /> Xóa ảnh nền
                  </button>
                </>
              )}
            </div>

            {/* 4. Độ mờ & An toàn khi in */}
            <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs">
              <div className="mb-2 font-head text-sm font-extrabold text-slate-800">4. Độ mờ &amp; Chế độ in ấn</div>
              <Slider id="bg-op" text="Độ mờ màu/ảnh nền" value={Math.round((meta.bgOpacity ?? 1) * 100)} min={5} max={100} step={5} unit="%" onChange={(v) => setMeta({ bgOpacity: v / 100 }, 'bgop')} />
              <Slider id="pat-op" text="Độ mờ họa tiết nền" value={Math.round((meta.patternOpacity ?? 0.55) * 100)} min={5} max={100} step={5} unit="%" onChange={(v) => setMeta({ patternOpacity: v / 100 }, 'patop')} />

              <label className="mb-2 flex min-h-[40px] cursor-pointer items-center justify-between gap-2 rounded-xl border border-slate-200 px-3 py-1.5">
                <span className="text-xs font-bold text-slate-700">Giữ màu nền khi in PDF</span>
                <button type="button" role="switch" aria-checked={meta.printKeepBg !== false} onClick={() => setMeta({ printKeepBg: meta.printKeepBg === false })}
                  className={`relative h-5 w-10 flex-none cursor-pointer rounded-full transition-colors ${meta.printKeepBg !== false ? 'bg-amber-500' : 'bg-slate-300'}`}>
                  <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ${meta.printKeepBg !== false ? 'left-[22px]' : 'left-0.5'}`} />
                </button>
              </label>

              <label className="flex min-h-[40px] cursor-pointer items-center justify-between gap-2 rounded-xl border border-slate-200 px-3 py-1.5">
                <div>
                  <div className="text-xs font-bold text-slate-700">Chế độ in tiết kiệm mực</div>
                  <div className="text-[10px] font-semibold text-slate-500">Ẩn nền &amp; ảnh khi in, chỉ giữ khung viền nét mảnh</div>
                </div>
                <button type="button" role="switch" aria-checked={!!meta.printEco} onClick={() => setMeta({ printEco: !meta.printEco })}
                  className={`relative h-5 w-10 flex-none cursor-pointer rounded-full transition-colors ${meta.printEco ? 'bg-emerald-600' : 'bg-slate-300'}`}>
                  <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ${meta.printEco ? 'left-[22px]' : 'left-0.5'}`} />
                </button>
              </label>
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  )
}
