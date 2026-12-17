import React from 'react'
import Editable from './Editable'
import { Sticker60Svg } from './Stickers60'

export const SHAPE_GROUPS = [
  { id: 'title', label: 'Khung tiêu đề / Nhãn bài (5)' },
  { id: 'note', label: 'Khung ghi chú & Mẹo học (5)' },
  { id: 'work', label: 'Khung làm bài & Ô nháp (4)' },
  { id: 'divider', label: 'Dải phân cách & Hình khối (4)' },
]

export const SHAPE_CATALOG = [
  // 1. Khung tiêu đề / Nhãn bài (5)
  { shape: 'waveRibbon', group: 'title', name: 'Ruy-băng lượn sóng', w: 280, h: 64, text: 'PHIẾU BÀI TẬP', keywords: 'ruy bang luon song tieu de' },
  { shape: 'woodSign', group: 'title', name: 'Biển gỗ nông trại', w: 260, h: 72, text: 'THỬ THÁCH TOÁN 1', keywords: 'bien go nong trai tieu de' },
  { shape: 'cloudBanner', group: 'title', name: 'Đám mây bồng bềnh', w: 260, h: 78, text: 'KHÁM PHÁ KIẾN THỨC', keywords: 'dam may bong benh tieu de' },
  { shape: 'pencilBanner', group: 'title', name: 'Khung bút chì ngang', w: 290, h: 58, text: 'BÀI TẬP THỰC HÀNH', keywords: 'but chi ngang nhan bai' },
  { shape: 'starBadge', group: 'title', name: 'Huy hiệu ngôi sao', w: 220, h: 76, text: 'PHẦN THƯỞNG', keywords: 'huy hieu ngoi sao tieu de' },

  // 2. Khung ghi chú & Mẹo học (5)
  { shape: 'chalkboardNote', group: 'note', name: 'Bảng xanh mini Lớp 1', w: 260, h: 120, text: 'Bé nhớ nhé! Đặt tính thẳng cột Chục và Đơn vị.', keywords: 'bang xanh lop hoc ghi chu be nho nhe' },
  { shape: 'stickyTapeNote', group: 'note', name: 'Giấy note dán băng dính', w: 230, h: 125, text: 'Bé nhớ nhé! Kiểm tra lại kết quả sau khi làm bài.', keywords: 'giay note bang dinh ghi chu be nho nhe' },
  { shape: 'beeRemember', group: 'note', name: 'Khung ghi nhớ "Bé nhớ nhé!"', w: 280, h: 110, text: 'Bé nhớ nhé! Đếm thật cẩn thận từng hình một nhé!', keywords: 'goc ghi nho be nho nhe ong cham chi meo' },
  { shape: 'speechBubble', group: 'note', name: 'Bong bóng thoại đố vui', w: 250, h: 105, text: 'Đố bé: 4 + 5 bằng mấy nào?', keywords: 'bong bong thoai do vui' },
  { shape: 'thoughtCloud', group: 'note', name: 'Khung mây suy nghĩ', w: 250, h: 115, text: 'Bé hãy chọn số thích hợp điền vào ô trống nhé!', keywords: 'khung may suy nghi' },

  // 3. Khung làm bài & Ô nháp (4)
  { shape: 'oly4Frame', group: 'work', name: 'Khung ô ly viết số 4 ô', w: 280, h: 145, text: 'Tập viết số', keywords: 'giay o ly 4 o tieu hoc viet so lam bai' },
  { shape: 'dottedLinesBox', group: 'work', name: 'Khung dòng kẻ chấm', w: 280, h: 150, text: 'Bài giải', keywords: 'dong ke cham giai toan' },
  { shape: 'scratchPad', group: 'work', name: 'Góc nháp của em', w: 240, h: 145, text: 'Góc nháp của em', keywords: 'goc nhap cua em o nhap' },
  { shape: 'twoColCompare', group: 'work', name: 'Bảng chia 2 cột so sánh', w: 300, h: 140, text: 'Cột 1 | Cột 2', keywords: 'bang chia 2 cot so sanh' },

  // 4. Dải phân cách & Hình khối cơ bản (4)
  { shape: 'starDivider', group: 'divider', name: 'Dây sao / hoa phân cách', w: 380, h: 32, text: '', keywords: 'duong phan cach day sao hoa' },
  { shape: 'waveDivider', group: 'divider', name: 'Đường sóng lượn đứt nét', w: 380, h: 28, text: '', keywords: 'duong ke song luon dut net' },
  { shape: 'dashedCircle', group: 'divider', name: 'Hình tròn nét đứt', w: 120, h: 120, text: '', keywords: 'hinh tron net dut khoanh ve' },
  { shape: 'dashedShapes', group: 'divider', name: 'Vuông / Tam giác / CN đứt nét', w: 240, h: 86, text: '', keywords: 'hinh vuong tam giac chu nhat net dut' },
]

export const NEW_SHAPE_IDS = new Set(SHAPE_CATALOG.map((s) => s.shape))

export function DecorativeShapeContent({ item, onUpdate, lineArt, boxStyle }) {
  const st = item.style || {}
  const stroke = lineArt ? '#000000' : (st.borderColor || '#b45309')
  const txtStyle = {
    fontFamily: st.fontFamily || undefined,
    fontSize: boxStyle.fontSize || undefined,
    color: lineArt ? '#000000' : (st.color || undefined),
    fontWeight: st.bold ? 800 : undefined,
    fontStyle: st.italic ? 'italic' : undefined,
    textDecoration: st.underline ? 'underline' : undefined,
    textAlign: st.align || 'center',
  }

  switch (item.shape) {
    case 'waveRibbon':
      return (
        <div className="relative flex h-full w-full items-center justify-center" style={{ opacity: st.opacity ?? 1 }}>
          <svg viewBox="0 0 300 70" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <path d="M12 18c60-12 216-12 276 0l-14 18 14 18c-60-12-216-12-276 0l14-18z" fill={lineArt ? '#fff' : (st.bg || '#fde68a')} stroke={lineArt ? '#000' : (st.borderColor || '#d97706')} strokeWidth="3" strokeLinejoin="round" />
          </svg>
          <div className="relative z-10 w-full px-8 font-head font-extrabold" style={{ ...txtStyle, color: lineArt ? '#000' : (st.color || '#92400e') }}>
            <Editable value={item.text || 'PHIẾU BÀI TẬP'} onCommit={(text) => onUpdate({ text })} />
          </div>
        </div>
      )

    case 'woodSign':
      return (
        <div className="relative flex h-full w-full items-center justify-center" style={{ opacity: st.opacity ?? 1 }}>
          <svg viewBox="0 0 280 78" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <rect x="8" y="8" width="264" height="62" rx="12" fill={lineArt ? '#fff' : (st.bg || '#fef3c7')} stroke={lineArt ? '#000' : (st.borderColor || '#92400e')} strokeWidth="3.2" />
            <rect x="15" y="14" width="250" height="50" rx="8" fill="none" stroke={lineArt ? '#000' : '#d97706'} strokeWidth="1.5" strokeDasharray="5 3" />
            <circle cx="24" cy="24" r="3" fill={lineArt ? '#000' : '#92400e'} />
            <circle cx="256" cy="24" r="3" fill={lineArt ? '#000' : '#92400e'} />
            <circle cx="24" cy="54" r="3" fill={lineArt ? '#000' : '#92400e'} />
            <circle cx="256" cy="54" r="3" fill={lineArt ? '#000' : '#92400e'} />
          </svg>
          <div className="relative z-10 w-full px-7 font-head font-extrabold" style={{ ...txtStyle, color: lineArt ? '#000' : (st.color || '#78350f') }}>
            <Editable value={item.text || 'THỬ THÁCH TOÁN 1'} onCommit={(text) => onUpdate({ text })} />
          </div>
        </div>
      )

    case 'cloudBanner':
      return (
        <div className="relative flex h-full w-full items-center justify-center" style={{ opacity: st.opacity ?? 1 }}>
          <svg viewBox="0 0 280 90" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <path d="M52 74a22 22 0 0 1-4-43 28 28 0 0 1 52-12 34 34 0 0 1 64-4 30 30 0 0 1 56 12 22 22 0 0 1 4 47z" fill={lineArt ? '#fff' : (st.bg || '#e0f2fe')} stroke={lineArt ? '#000' : (st.borderColor || '#0284c7')} strokeWidth="3" strokeLinejoin="round" />
          </svg>
          <div className="relative z-10 w-full px-8 pt-2 font-head font-extrabold" style={{ ...txtStyle, color: lineArt ? '#000' : (st.color || '#0369a1') }}>
            <Editable value={item.text || 'KHÁM PHÁ KIẾN THỨC'} onCommit={(text) => onUpdate({ text })} />
          </div>
        </div>
      )

    case 'pencilBanner':
      return (
        <div className="relative flex h-full w-full items-center justify-center" style={{ opacity: st.opacity ?? 1 }}>
          <svg viewBox="0 0 300 60" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <rect x="8" y="8" width="26" height="44" rx="7" fill={lineArt ? '#fff' : '#f9a8d4'} stroke={lineArt ? '#000' : '#9d174d'} strokeWidth="2.6" />
            <rect x="34" y="8" width="218" height="44" fill={lineArt ? '#fff' : (st.bg || '#fef08a')} stroke={lineArt ? '#000' : (st.borderColor || '#b45309')} strokeWidth="2.6" />
            <polygon points="252,8 292,30 252,52" fill={lineArt ? '#fff' : '#fde68a'} stroke={lineArt ? '#000' : '#b45309'} strokeWidth="2.6" strokeLinejoin="round" />
            <polygon points="278,22 292,30 278,38" fill="#1e293b" />
          </svg>
          <div className="relative z-10 w-full pl-11 pr-12 font-head font-extrabold" style={{ ...txtStyle, color: lineArt ? '#000' : (st.color || '#78350f') }}>
            <Editable value={item.text || 'BÀI TẬP THỰC HÀNH'} onCommit={(text) => onUpdate({ text })} />
          </div>
        </div>
      )

    case 'starBadge':
      return (
        <div className="relative flex h-full w-full items-center justify-center" style={{ opacity: st.opacity ?? 1 }}>
          <svg viewBox="0 0 240 80" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <rect x="26" y="14" width="188" height="52" rx="26" fill={lineArt ? '#fff' : (st.bg || '#fef9c3')} stroke={lineArt ? '#000' : (st.borderColor || '#eab308')} strokeWidth="3" />
            <path d="M26 20l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z" fill={lineArt ? '#fff' : '#facc15'} stroke={lineArt ? '#000' : '#a16207'} strokeWidth="2" />
            <path d="M214 20l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z" fill={lineArt ? '#fff' : '#facc15'} stroke={lineArt ? '#000' : '#a16207'} strokeWidth="2" />
          </svg>
          <div className="relative z-10 w-full px-10 font-head font-extrabold" style={{ ...txtStyle, color: lineArt ? '#000' : (st.color || '#a16207') }}>
            <Editable value={item.text || 'PHẦN THƯỞNG'} onCommit={(text) => onUpdate({ text })} />
          </div>
        </div>
      )

    case 'chalkboardNote':
      return (
        <div className="relative flex h-full w-full items-center justify-center p-4" style={{ opacity: st.opacity ?? 1 }}>
          <svg viewBox="0 0 260 120" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <rect x="4" y="4" width="252" height="106" rx="10" fill={lineArt ? '#fff' : (st.bg || '#166534')} stroke={lineArt ? '#000' : (st.borderColor || '#92400e')} strokeWidth="6" />
            <rect x="70" y="110" width="120" height="7" rx="3" fill={lineArt ? '#000' : '#b45309'} />
          </svg>
          <div className="relative z-10 w-full font-semibold leading-snug" style={{ ...txtStyle, color: lineArt ? '#000' : (st.color || '#ffffff') }}>
            <Editable value={item.text || 'Ghi nhớ: Muốn tìm tổng ta cộng các số hạng!'} multiline onCommit={(text) => onUpdate({ text })} />
          </div>
        </div>
      )

    case 'stickyTapeNote':
      return (
        <div className="relative flex h-full w-full items-center justify-center p-4 pt-6" style={{ opacity: st.opacity ?? 1 }}>
          <svg viewBox="0 0 240 130" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <path d="M10 18h220v90l-20 18H10z" fill={lineArt ? '#fff' : (st.bg || '#fef9c3')} stroke={lineArt ? '#000' : (st.borderColor || '#eab308')} strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M210 108h20l-20 18z" fill={lineArt ? '#fff' : '#fde047'} stroke={lineArt ? '#000' : '#ca8a04'} strokeWidth="2" />
            <rect x="86" y="4" width="68" height="20" rx="3" fill={lineArt ? '#fff' : '#bae6fd'} stroke={lineArt ? '#000' : '#0284c7'} strokeWidth="1.8" opacity="0.9" />
          </svg>
          <div className="relative z-10 w-full font-semibold leading-snug" style={{ ...txtStyle, color: lineArt ? '#000' : (st.color || '#713f12') }}>
            <Editable value={item.text || 'Mẹo nhỏ: Nhớ đặt tính thẳng cột nhé!'} multiline onCommit={(text) => onUpdate({ text })} />
          </div>
        </div>
      )

    case 'beeRemember':
      return (
        <div
          className="relative flex h-full w-full items-center gap-2 rounded-2xl border-2 px-3 py-2"
          style={{
            opacity: st.opacity ?? 1,
            background: lineArt ? '#fff' : (st.bg || '#fffbeb'),
            borderColor: lineArt ? '#000' : (st.borderColor || '#f59e0b'),
            borderStyle: 'dashed',
          }}
        >
          <div className="h-12 w-12 flex-none">
            <Sticker60Svg id="stk_bee" size="100%" lineArt={lineArt} />
          </div>
          <div className="min-w-0 flex-1 font-semibold leading-snug" style={{ ...txtStyle, textAlign: st.align || 'left', color: lineArt ? '#000' : (st.color || '#78350f') }}>
            <Editable value={item.text || 'Góc ghi nhớ của Ong: Kiểm tra lại kết quả nhé!'} multiline onCommit={(text) => onUpdate({ text })} />
          </div>
        </div>
      )

    case 'speechBubble':
      return (
        <div className="relative flex h-full w-full items-center justify-center p-4 pb-6" style={{ opacity: st.opacity ?? 1 }}>
          <svg viewBox="0 0 260 115" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <path d="M22 8h216a14 14 0 0 1 14 14v56a14 14 0 0 1-14 14H86l-28 18 8-18H22a14 14 0 0 1-14-14V22A14 14 0 0 1 22 8z" fill={lineArt ? '#fff' : (st.bg || '#f0f9ff')} stroke={lineArt ? '#000' : (st.borderColor || '#0284c7')} strokeWidth="2.6" strokeLinejoin="round" />
          </svg>
          <div className="relative z-10 w-full font-semibold leading-snug" style={{ ...txtStyle, color: lineArt ? '#000' : (st.color || '#0c4a6e') }}>
            <Editable value={item.text || 'Đố bạn: 8 + 7 bằng mấy nào?'} multiline onCommit={(text) => onUpdate({ text })} />
          </div>
        </div>
      )

    case 'thoughtCloud':
      return (
        <div className="relative flex h-full w-full items-center justify-center p-5 pb-7" style={{ opacity: st.opacity ?? 1 }}>
          <svg viewBox="0 0 260 120" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <path d="M46 84a20 20 0 0 1-4-39 26 26 0 0 1 48-16 32 32 0 0 1 62-4 28 28 0 0 1 56 14 20 20 0 0 1 4 45z" fill={lineArt ? '#fff' : (st.bg || '#faf5ff')} stroke={lineArt ? '#000' : (st.borderColor || '#9333ea')} strokeWidth="2.6" strokeLinejoin="round" />
            <circle cx="56" cy="98" r="6" fill={lineArt ? '#fff' : '#f3e8ff'} stroke={lineArt ? '#000' : '#9333ea'} strokeWidth="2" />
            <circle cx="42" cy="109" r="3.5" fill={lineArt ? '#fff' : '#f3e8ff'} stroke={lineArt ? '#000' : '#9333ea'} strokeWidth="1.8" />
          </svg>
          <div className="relative z-10 w-full font-semibold leading-snug" style={{ ...txtStyle, color: lineArt ? '#000' : (st.color || '#581c87') }}>
            <Editable value={item.text || 'Em nghĩ cách giải thế nào nhỉ?'} multiline onCommit={(text) => onUpdate({ text })} />
          </div>
        </div>
      )

    case 'oly4Frame':
      return (
        <div
          className="flex h-full w-full flex-col overflow-hidden rounded-xl border-2 bg-white p-2"
          style={{ opacity: st.opacity ?? 1, borderColor: lineArt ? '#000' : (st.borderColor || '#2563eb') }}
        >
          <div className="mb-1 text-center font-head text-[0.9em] font-extrabold" style={{ ...txtStyle, color: lineArt ? '#000' : (st.color || '#1d4ed8') }}>
            <Editable value={item.text || 'Bài làm'} onCommit={(text) => onUpdate({ text })} />
          </div>
          <div className="oly4-box flex-1 rounded border border-blue-200" />
        </div>
      )

    case 'dottedLinesBox':
      return (
        <div
          className="flex h-full w-full flex-col overflow-hidden rounded-xl border-2 bg-white p-2.5"
          style={{ opacity: st.opacity ?? 1, borderColor: lineArt ? '#000' : (st.borderColor || '#475569') }}
        >
          <div className="mb-1 text-center font-head text-[0.95em] font-extrabold" style={{ ...txtStyle, color: lineArt ? '#000' : (st.color || '#0f172a') }}>
            <Editable value={item.text || 'Bài giải'} onCommit={(text) => onUpdate({ text })} />
          </div>
          <div className="flex-1 overflow-hidden">
            {Array.from({ length: 6 }).map((_, i) => <div key={i} className="dline !h-[1.65em]" />)}
          </div>
        </div>
      )

    case 'scratchPad':
      return (
        <div
          className="flex h-full w-full flex-col overflow-hidden rounded-xl border-2 border-dashed bg-white p-2"
          style={{ opacity: st.opacity ?? 1, borderColor: lineArt ? '#000' : (st.borderColor || '#f59e0b') }}
        >
          <div className="mb-1 flex items-center justify-center gap-1 font-head text-[0.88em] font-extrabold" style={{ ...txtStyle, color: lineArt ? '#000' : (st.color || '#b45309') }}>
            <Editable value={item.text || 'Góc nháp của em'} onCommit={(text) => onUpdate({ text })} />
          </div>
          <div className="grid-paper flex-1 rounded" />
        </div>
      )

    case 'twoColCompare': {
      const parts = String(item.text || 'Cột 1 | Cột 2').split('|')
      const c1 = (parts[0] || 'Cột 1').trim()
      const c2 = (parts[1] || 'Cột 2').trim()
      return (
        <div
          className="grid h-full w-full grid-cols-2 overflow-hidden rounded-xl border-2 bg-white"
          style={{ opacity: st.opacity ?? 1, borderColor: lineArt ? '#000' : (st.borderColor || '#334155') }}
        >
          <div className="flex flex-col border-r-2 p-2" style={{ borderColor: lineArt ? '#000' : (st.borderColor || '#334155') }}>
            <div className="border-b pb-1 text-center font-head text-[0.9em] font-extrabold" style={{ borderColor: lineArt ? '#000' : '#cbd5e1', color: lineArt ? '#000' : (st.color || '#0f172a') }}>
              <Editable value={c1} onCommit={(v) => onUpdate({ text: `${v} | ${c2}` })} />
            </div>
            <div className="flex-1">{Array.from({ length: 4 }).map((_, i) => <div key={i} className="dline !h-[1.6em]" />)}</div>
          </div>
          <div className="flex flex-col p-2">
            <div className="border-b pb-1 text-center font-head text-[0.9em] font-extrabold" style={{ borderColor: lineArt ? '#000' : '#cbd5e1', color: lineArt ? '#000' : (st.color || '#0f172a') }}>
              <Editable value={c2} onCommit={(v) => onUpdate({ text: `${c1} | ${v}` })} />
            </div>
            <div className="flex-1">{Array.from({ length: 4 }).map((_, i) => <div key={i} className="dline !h-[1.6em]" />)}</div>
          </div>
        </div>
      )
    }

    case 'starDivider':
      return (
        <div className="flex h-full w-full items-center justify-center" style={{ opacity: st.opacity ?? 1 }}>
          <svg viewBox="0 0 380 32" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
            <line x1="8" y1="16" x2="372" y2="16" stroke={stroke} strokeWidth="2.2" strokeDasharray="6 4" />
            {[60, 125, 190, 255, 320].map((cx, i) => (
              <path key={cx} d={`M${cx} 5l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z`} fill={lineArt ? '#fff' : (i % 2 === 0 ? '#facc15' : '#f472b6')} stroke={lineArt ? '#000' : '#92400e'} strokeWidth="1.5" />
            ))}
          </svg>
        </div>
      )

    case 'waveDivider':
      return (
        <div className="flex h-full w-full items-center justify-center" style={{ opacity: st.opacity ?? 1 }}>
          <svg viewBox="0 0 380 28" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
            <path d="M6 14 Q 26 2, 46 14 T 86 14 T 126 14 T 166 14 T 206 14 T 246 14 T 286 14 T 326 14 T 374 14" fill="none" stroke={lineArt ? '#000' : (st.borderColor || '#0284c7')} strokeWidth="3" strokeDasharray="8 4" strokeLinecap="round" />
          </svg>
        </div>
      )

    case 'dashedCircle':
      return (
        <div className="flex h-full w-full items-center justify-center" style={{ opacity: st.opacity ?? 1 }}>
          <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
            <circle cx="60" cy="60" r="52" fill={lineArt ? '#fff' : (st.bg || 'transparent')} stroke={lineArt ? '#000' : (st.borderColor || '#2563eb')} strokeWidth="3.2" strokeDasharray="8 6" />
          </svg>
        </div>
      )

    case 'dashedShapes':
      return (
        <div className="flex h-full w-full items-center justify-around gap-2" style={{ opacity: st.opacity ?? 1 }}>
          <svg viewBox="0 0 240 86" className="h-full w-full" aria-hidden="true">
            <rect x="8" y="13" width="60" height="60" rx="10" fill={lineArt ? '#fff' : (st.bg || 'transparent')} stroke={lineArt ? '#000' : (st.borderColor || '#0284c7')} strokeWidth="2.8" strokeDasharray="6 4" />
            <polygon points="120,10 156,74 84,74" fill={lineArt ? '#fff' : (st.bg || 'transparent')} stroke={lineArt ? '#000' : (st.borderColor || '#16a34a')} strokeWidth="2.8" strokeDasharray="6 4" strokeLinejoin="round" />
            <rect x="168" y="20" width="64" height="46" rx="10" fill={lineArt ? '#fff' : (st.bg || 'transparent')} stroke={lineArt ? '#000' : (st.borderColor || '#d97706')} strokeWidth="2.8" strokeDasharray="6 4" />
          </svg>
        </div>
      )

    default:
      return null
  }
}
