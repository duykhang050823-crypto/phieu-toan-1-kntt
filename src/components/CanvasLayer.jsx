import React, { useRef } from 'react'
import { ArrowDown, ArrowUp, Copy, EyeOff, Lock, RotateCw, Trash2, Unlock } from 'lucide-react'
import Editable from './Editable'
import { Icon } from './icons'
import MathVisualizer from './MathVisualizers'
import { STICKER_MAP, Sticker60Svg } from './Stickers60'
import { DecorativeShapeContent, NEW_SHAPE_IDS } from './DecorativeShapes'

const HANDLES = [
  { id: 'nw', cls: '-left-1.5 -top-1.5 cursor-nwse-resize' },
  { id: 'n', cls: 'left-1/2 -top-1.5 -translate-x-1/2 cursor-ns-resize' },
  { id: 'ne', cls: '-right-1.5 -top-1.5 cursor-nesw-resize' },
  { id: 'e', cls: '-right-1.5 top-1/2 -translate-y-1/2 cursor-ew-resize' },
  { id: 'se', cls: '-right-1.5 -bottom-1.5 cursor-nwse-resize' },
  { id: 's', cls: 'left-1/2 -bottom-1.5 -translate-x-1/2 cursor-ns-resize' },
  { id: 'sw', cls: '-left-1.5 -bottom-1.5 cursor-nesw-resize' },
  { id: 'w', cls: '-left-1.5 top-1/2 -translate-y-1/2 cursor-ew-resize' },
]

const SNAP = 6

let _justDragged = false
let _justDraggedTimer = null
export function markJustDragged() {
  _justDragged = true
  if (_justDraggedTimer) clearTimeout(_justDraggedTimer)
  requestAnimationFrame(() => {
    _justDraggedTimer = setTimeout(() => { _justDragged = false }, 0)
  })
}
export function isJustDragged() {
  return _justDragged
}

function computeSnap(rect, others, sheetW, sheetH) {
  let { x, y, w, h } = rect
  const guides = []
  const cx = x + w / 2, cy = y + h / 2, rx = x + w, by = y + h

  // Snap to page center
  if (Math.abs(cx - sheetW / 2) < SNAP) {
    x = sheetW / 2 - w / 2
    guides.push({ type: 'v', pos: sheetW / 2, color: '#ec4899' })
  }
  if (Math.abs(cy - sheetH / 2) < SNAP) {
    y = sheetH / 2 - h / 2
    guides.push({ type: 'h', pos: sheetH / 2, color: '#ec4899' })
  }

  // Snap to other elements
  let snappedX = guides.some((g) => g.type === 'v')
  let snappedY = guides.some((g) => g.type === 'h')
  for (const o of others) {
    const oxs = [o.x, o.x + o.w / 2, o.x + o.w]
    const oys = [o.y, o.y + o.h / 2, o.y + o.h]
    if (!snappedX) {
      for (const tx of oxs) {
        if (Math.abs(x - tx) < SNAP) { x = tx; guides.push({ type: 'v', pos: tx, color: '#06b6d4' }); snappedX = true; break }
        if (Math.abs(cx - tx) < SNAP) { x = tx - w / 2; guides.push({ type: 'v', pos: tx, color: '#06b6d4' }); snappedX = true; break }
        if (Math.abs(rx - tx) < SNAP) { x = tx - w; guides.push({ type: 'v', pos: tx, color: '#06b6d4' }); snappedX = true; break }
      }
    }
    if (!snappedY) {
      for (const ty of oys) {
        if (Math.abs(y - ty) < SNAP) { y = ty; guides.push({ type: 'h', pos: ty, color: '#06b6d4' }); snappedY = true; break }
        if (Math.abs(cy - ty) < SNAP) { y = ty - h / 2; guides.push({ type: 'h', pos: ty, color: '#06b6d4' }); snappedY = true; break }
        if (Math.abs(by - ty) < SNAP) { y = ty - h; guides.push({ type: 'h', pos: ty, color: '#06b6d4' }); snappedY = true; break }
      }
    }
  }
  return { x: Math.round(x), y: Math.round(y), guides }
}

const FONT_MIN = 8
const FONT_MAX = 36
const clampFont = (pt) => Math.max(FONT_MIN, Math.min(FONT_MAX, +Number(pt).toFixed(1)))

export function CanvasBox({
  item, selected, zoom, sheetW, sheetH, otherRects, baseFontPt = 15,
  onSelect, onChange, onGuides, onLayer, onHide, onDuplicate, onDelete, onToggleLock, toolbarExtra, children,
}) {
  const boxRef = useRef(null)

  const startDrag = (e) => {
    if (e.button !== 0) return
    if (e.target.isContentEditable || e.target.closest('button, input, select, textarea, .is-editing')) return
    e.stopPropagation()
    if (!e.target.closest('.editable')) e.preventDefault()
    if (document.activeElement instanceof HTMLElement && document.activeElement !== document.body) {
      document.activeElement.blur()
    }
    onSelect({ additive: e.shiftKey || e.ctrlKey || e.metaKey })
    if (item.locked) return
    const sx = e.clientX, sy = e.clientY
    const orig = { x: item.x, y: item.y, w: item.w, h: item.h }
    let moved = false
    const move = (ev) => {
      if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 2) moved = true
      const nx = orig.x + (ev.clientX - sx) / zoom
      const ny = orig.y + (ev.clientY - sy) / zoom
      const { x, y, guides } = computeSnap({ x: nx, y: ny, w: orig.w, h: orig.h }, otherRects, sheetW, sheetH)
      onGuides(guides)
      onChange({ x, y }, 'drag')
    }
    const up = () => {
      if (moved) markJustDragged()
      onGuides([])
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
  }

  const startResize = (dir) => (e) => {
    e.stopPropagation(); e.preventDefault()
    if (item.locked) return
    const sx = e.clientX, sy = e.clientY
    const orig = {
      x: item.x,
      y: item.y,
      w: Math.max(40, item.w || 120),
      h: Math.max(30, item.h || 80),
      fontSize: Number(item.style?.fontSize) || Number(baseFontPt) || 15,
    }
    const isCorner = dir.length === 2
    const isHorizontalEdge = dir === 'e' || dir === 'w'
    let moved = false
    const move = (ev) => {
      if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 2) moved = true
      const dx = (ev.clientX - sx) / zoom
      const dy = (ev.clientY - sy) / zoom
      let { x, y, w, h } = orig
      if (dir.includes('e')) w = Math.max(40, orig.w + dx)
      if (dir.includes('s')) h = Math.max(30, orig.h + dy)
      if (dir.includes('w')) { const nw = Math.max(40, orig.w - dx); x = orig.x + (orig.w - nw); w = nw }
      if (dir.includes('n')) { const nh = Math.max(30, orig.h - dy); y = orig.y + (orig.h - nh); h = nh }

      const patch = { x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(h) }
      if (isCorner) {
        const scaleW = w / orig.w
        const scaleH = h / orig.h
        const scaleFactor = (scaleW + scaleH) / 2
        patch._scaledFontSize = clampFont(orig.fontSize * scaleFactor)
      } else if (isHorizontalEdge && w < orig.w * 0.72) {
        // Kéo hẹp cạnh ngang quá mức -> tự động thu nhẹ cỡ chữ vừa khung
        const ratio = w / (orig.w * 0.72)
        patch._scaledFontSize = clampFont(orig.fontSize * ratio)
      }
      onChange(patch, 'resize')
    }
    const up = () => {
      if (moved) markJustDragged()
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
  }

  const startRotate = (e) => {
    e.stopPropagation(); e.preventDefault()
    if (item.locked || !boxRef.current) return
    const r = boxRef.current.getBoundingClientRect()
    const cx = r.left + r.width / 2
    const cy = r.top + r.height / 2
    let moved = false
    const move = (ev) => {
      moved = true
      let deg = (Math.atan2(ev.clientY - cy, ev.clientX - cx) * 180) / Math.PI - 90
      for (const snap of [-180, -90, 0, 90, 180]) {
        if (Math.abs(deg - snap) < 4) { deg = snap; break }
      }
      onChange({ rotate: Math.round(deg) }, 'rotate')
    }
    const up = () => {
      if (moved) markJustDragged()
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
  }

  return (
    <div
      ref={boxRef}
      data-canvas-id={item.id}
      onMouseDown={(e) => e.stopPropagation()}
      onClick={(e) => e.stopPropagation()}
      onPointerDown={startDrag}
      className={`canvas-box hover:outline hover:outline-1 hover:outline-dashed hover:outline-blue-400/70 ${selected ? 'canvas-selected' : ''} ${item.locked ? 'cursor-default' : 'cursor-move'}`}
      style={{
        position: 'absolute',
        left: `${item.x}px`,
        top: `${item.y}px`,
        width: `${item.w}px`,
        height: item.autoHeight ? 'auto' : `${item.h}px`,
        minHeight: item.autoHeight ? `${item.h}px` : undefined,
        transform: item.rotate ? `rotate(${item.rotate}deg)` : undefined,
        zIndex: selected ? Math.max(50, (item.z ?? 30) + 20) : Math.max(20, item.z ?? 30),
        touchAction: 'none',
      }}
    >
      {children}

      {selected && (
        <div
          data-html2canvas-ignore="true"
          data-export-ignore="true"
          className="no-print print:hidden pointer-events-none absolute inset-0 z-30 rounded border-[1.5px] border-blue-500 shadow-[0_0_0_1px_rgba(59,130,246,0.18)]"
        >
          {/* Thanh công cụ nổi liền mạch phía trên: [Thông số] | Đưa lên, Đưa xuống, Ẩn, Khóa, Nhân bản | Xóa */}
          {(toolbarExtra || onLayer || onHide || onToggleLock || onDuplicate || onDelete) && (
            <div
              data-html2canvas-ignore="true"
              data-export-ignore="true"
              onMouseDown={(e) => e.stopPropagation()}
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => e.stopPropagation()}
              className={`no-print print:hidden pointer-events-auto absolute z-[60] flex items-center ${
                (item.y ?? 0) < 48 ? 'top-full pt-2' : 'bottom-full pb-2'
              } ${(item.x ?? 0) + (item.w ?? 0) < 280 ? 'left-0' : 'right-0'}`}
              style={{ opacity: 1, pointerEvents: 'auto', fontSize: '11px' }}
            >
              <div className="flex items-center gap-0.5 whitespace-nowrap rounded-full border border-slate-200/90 bg-white/95 px-1.5 py-0.5 shadow-[0_6px_20px_-4px_rgba(15,23,42,0.18)] backdrop-blur-md">
                {toolbarExtra && (
                  <>
                    {toolbarExtra}
                    {(onLayer || onHide || onToggleLock || onDuplicate || onDelete) && (
                      <span className="mx-0.5 h-3.5 w-px bg-slate-200" />
                    )}
                  </>
                )}
                {onLayer && (
                  <>
                    <button type="button" onClick={() => onLayer(1)} title="Đưa lên lớp trên" aria-label="Đưa lên lớp trên" className="tbtn !h-6 !w-6 !rounded-full hover:!bg-slate-100"><ArrowUp size={13} /></button>
                    <button type="button" onClick={() => onLayer(-1)} title="Đưa xuống lớp dưới" aria-label="Đưa xuống lớp dưới" className="tbtn !h-6 !w-6 !rounded-full hover:!bg-slate-100"><ArrowDown size={13} /></button>
                  </>
                )}
                {onHide && (
                  <button type="button" onClick={onHide} title="Ẩn thành phần (có thể hiện lại)" aria-label="Ẩn thành phần" className="tbtn !h-6 !w-6 !rounded-full hover:!bg-slate-100"><EyeOff size={13} /></button>
                )}
                {onToggleLock && (
                  <button
                    type="button"
                    onClick={onToggleLock}
                    title={item.locked ? 'Mở khóa vị trí khối này' : 'Khóa vị trí tránh kéo nhầm'}
                    aria-label={item.locked ? 'Mở khóa vị trí' : 'Khóa vị trí'}
                    aria-pressed={!!item.locked}
                    className={`tbtn !h-6 !w-6 !rounded-full ${item.locked ? '!bg-blue-600 !text-white hover:!bg-blue-700' : 'hover:!bg-slate-100'}`}
                  >
                    {item.locked ? <Lock size={12} /> : <Unlock size={12} />}
                  </button>
                )}
                {onDuplicate && (
                  <button type="button" onClick={onDuplicate} title="Nhân bản (Ctrl+D)" aria-label="Nhân bản" className="tbtn !h-6 !w-6 !rounded-full hover:!bg-slate-100"><Copy size={13} /></button>
                )}
                {onDelete && (
                  <>
                    <span className="mx-0.5 h-3.5 w-px bg-slate-200" />
                    <button type="button" onClick={onDelete} title="Xóa (Delete / Backspace)" aria-label="Xóa (Delete / Backspace)" className="tbtn !h-6 !w-6 !rounded-full !text-rose-600 hover:!bg-rose-50"><Trash2 size={13} /></button>
                  </>
                )}
              </div>
            </div>
          )}
          {item.locked ? (
            <span className="absolute -right-2 -top-2 z-40 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-white shadow-sm">
              <Lock size={11} />
            </span>
          ) : (
            <>
              {HANDLES.map((h) => (
                <span
                  key={h.id}
                  data-handle={h.id}
                  onMouseDown={(e) => e.stopPropagation()}
                  onClick={(e) => e.stopPropagation()}
                  onPointerDown={startResize(h.id)}
                  className={`pointer-events-auto absolute z-40 h-2.5 w-2.5 rounded-full border-[1.5px] border-blue-600 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.28)] transition-transform hover:scale-125 ${h.cls}`}
                />
              ))}
              {/* Đường nối mảnh + nút tròn xoay thanh lịch */}
              <span className="pointer-events-none absolute -bottom-3.5 left-1/2 h-3.5 w-px -translate-x-1/2 bg-blue-400" />
              <button
                type="button"
                data-rotate-handle="true"
                onMouseDown={(e) => e.stopPropagation()}
                onClick={(e) => e.stopPropagation()}
                onPointerDown={startRotate}
                title="Xoay phần tử"
                aria-label="Xoay phần tử"
                className="pointer-events-auto absolute -bottom-9 left-1/2 flex h-6 w-6 -translate-x-1/2 cursor-grab items-center justify-center rounded-full border border-blue-500 bg-white text-blue-600 shadow-sm transition-colors hover:bg-blue-50 active:cursor-grabbing"
              >
                <RotateCw size={12} />
              </button>
            </>
          )}
        </div>
      )}
    </div>
  )
}

export function CanvasItemContent({ item, onUpdate, lineArt, show = false }) {
  const st = item.style || {}
  const boxStyle = {
    backgroundColor: st.bg || 'transparent',
    borderColor: st.borderColor || 'transparent',
    borderStyle: st.borderStyle || (st.borderColor ? 'solid' : 'none'),
    borderWidth: st.borderColor ? `${st.borderWidth ?? 2}px` : 0,
    borderRadius: st.radius != null ? `${st.radius}px` : '8px',
    opacity: st.opacity ?? 1,
    fontFamily: st.fontFamily || undefined,
    fontSize: st.fontSize ? `${st.fontSize}pt` : undefined,
    color: st.color || undefined,
    fontWeight: st.bold ? 700 : undefined,
    fontStyle: st.italic ? 'italic' : undefined,
    textDecoration: st.underline ? 'underline' : undefined,
    textAlign: st.align || 'left',
    lineHeight: st.lineHeight || 1.4,
  }

  if (item.kind === 'mathviz') {
    return (
      <div className="h-full w-full" style={{ opacity: st.opacity ?? 1 }}>
        <MathVisualizer item={item} lineArt={lineArt} show={show} />
      </div>
    )
  }

  if (item.kind === 'sticker') {
    const isNew60 = Boolean(STICKER_MAP[item.icon])
    return (
      <div
        className="flex h-full w-full items-center justify-center border-0 bg-transparent shadow-none"
        style={{
          opacity: st.opacity ?? 1,
          filter: 'drop-shadow(0 1px 1px rgba(255, 255, 255, 0.85))',
        }}
      >
        {isNew60
          ? <Sticker60Svg id={item.icon} size="100%" lineArt={lineArt} />
          : <Icon name={item.icon} size="100%" lineArt={lineArt} />}
      </div>
    )
  }

  if (item.kind === 'image') {
    return (
      <div className="h-full w-full overflow-hidden" style={{ borderRadius: boxStyle.borderRadius, border: st.borderColor ? `${st.borderWidth ?? 2}px ${st.borderStyle || 'solid'} ${st.borderColor}` : 'none', opacity: st.opacity ?? 1 }}>
        <img src={item.src} alt={item.name || 'Ảnh tải lên'} className="h-full w-full object-contain pointer-events-none select-none" />
      </div>
    )
  }

  if (item.kind === 'shape') {
    if (NEW_SHAPE_IDS.has(item.shape)) {
      return <DecorativeShapeContent item={item} onUpdate={onUpdate} lineArt={lineArt} boxStyle={boxStyle} />
    }
    if (item.shape === 'ribbon') {
      return (
        <div className="relative flex h-full w-full items-center justify-center" style={{ opacity: st.opacity ?? 1 }}>
          <svg viewBox="0 0 260 64" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <path d="M12 10h236l-14 22 14 22H12l14-22z" fill={lineArt ? '#fff' : st.bg || '#fde68a'} stroke={st.borderColor || '#b45309'} strokeWidth="3" strokeLinejoin="round" />
          </svg>
          <div className="relative z-10 px-6 font-head font-extrabold" style={{ fontSize: boxStyle.fontSize || '16pt', color: st.color || '#92400e', fontFamily: st.fontFamily }}>
            <Editable value={item.text || 'PHẦN THƯỞNG'} onCommit={(text) => onUpdate({ text })} />
          </div>
        </div>
      )
    }
    if (item.shape === 'titleFrame') {
      return (
        <div className="flex h-full w-full items-center justify-center px-3 text-center font-head font-extrabold"
          style={{ ...boxStyle, backgroundColor: lineArt ? '#fff' : st.bg || '#fef3c7', borderColor: st.borderColor || '#d97706', borderStyle: st.borderStyle || 'dashed', borderWidth: '2.5px', borderRadius: `${st.radius ?? 16}px` }}>
          <Editable value={item.text || 'TIÊU ĐỀ MỚI'} onCommit={(text) => onUpdate({ text })} />
        </div>
      )
    }
    if (item.shape === 'gridPaper') {
      return (
        <div className="grid-paper h-full w-full" style={{ ...boxStyle, borderColor: st.borderColor || '#94a3b8', borderStyle: st.borderStyle || 'solid', borderWidth: '1.5px', backgroundColor: '#fff' }} />
      )
    }
    if (item.shape === 'summaryBox') {
      return (
        <div className="flex h-full w-full flex-col p-2" style={{ ...boxStyle, backgroundColor: '#fff', borderColor: st.borderColor || '#475569', borderStyle: st.borderStyle || 'solid', borderWidth: '1.5px', borderRadius: `${st.radius ?? 10}px` }}>
          <div className="text-center font-head text-[0.95em] font-extrabold" style={{ color: st.color || 'var(--accent)' }}>
            <Editable value={item.text || 'Bài giải'} onCommit={(text) => onUpdate({ text })} />
          </div>
          <div className="flex-1 overflow-hidden">
            {Array.from({ length: 5 }).map((_, i) => <div key={i} className="dline !h-[1.7em]" />)}
          </div>
        </div>
      )
    }
    // rect / circle
    return (
      <div className="h-full w-full" style={{
        ...boxStyle,
        backgroundColor: lineArt ? '#fff' : st.bg || '#e0f2fe',
        borderColor: st.borderColor || '#0284c7',
        borderStyle: st.borderStyle || 'solid',
        borderWidth: `${st.borderWidth ?? 2}px`,
        borderRadius: item.shape === 'circle' ? '9999px' : `${st.radius ?? 12}px`,
      }} />
    )
  }

  // text
  return (
    <div className="flex h-full w-full items-center px-2 py-1" style={boxStyle}>
      <div className="w-full">
        <Editable value={item.text || 'Nhấp đúp để nhập chữ'} multiline onCommit={(text) => onUpdate({ text })} />
      </div>
    </div>
  )
}

export function AlignmentGuides({ guides }) {
  if (!guides || guides.length === 0) return null
  return (
    <div className="no-print pointer-events-none absolute inset-0 z-50">
      {guides.map((g, i) =>
        g.type === 'v' ? (
          <div key={i} style={{ position: 'absolute', left: `${g.pos}px`, top: 0, bottom: 0, width: '1px', background: g.color, opacity: 0.9 }} />
        ) : (
          <div key={i} style={{ position: 'absolute', top: `${g.pos}px`, left: 0, right: 0, height: '1px', background: g.color, opacity: 0.9 }} />
        ),
      )}
    </div>
  )
}
