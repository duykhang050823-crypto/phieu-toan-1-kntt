import React, { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUp, Copy, Eye, Plus, Ruler, Trash2 } from 'lucide-react'
import Editable from './Editable'
import IconSlot from './IconSlot'
import Movable from './Movable'
import { BlockShell, isEvalBlock, SheetCtx } from './Blocks'
import { AlignmentGuides, CanvasBox, CanvasItemContent, isJustDragged, markJustDragged } from './CanvasLayer'
import { MathParamTrigger } from './MathVisualizers'
import { PAGE_BORDERS, THEMES } from '../lib/themes'
import { BG_PATTERNS } from '../lib/backgrounds'
import { GOALS, lessonByNo, lessonLabel } from '../data/curriculum'

export const ADD_TYPES_CLASSIC = [
  ['vertical', 'Đặt tính'],
  ['fill', 'Điền số'],
  ['compare', 'So sánh'],
  ['match', 'Nối hình'],
  ['word', 'Toán lời văn'],
  ['truefalse', 'Đúng / Sai'],
]

export const ADD_TYPES_NEW = [
  ['g1TraceNum', 'Tập viết số 0–10 & dấu'],
  ['g1SplitMerge', 'Tách – gộp số'],
  ['g1CountVisual', 'Đếm hình trực quan'],
  ['g1Table100', 'Bảng số 1–100'],
  ['g1PlaceValue', 'Bảng Chục – Đơn vị'],
  ['g1VertNoCarry', 'Đặt tính không nhớ'],
  ['g1Word5Box', 'Lời văn 5 ô phép tính'],
  ['g1Shapes', 'Hình phẳng & Hình khối'],
  ['g1RulerCm', 'Thước đo cm (0–15)'],
  ['g1ClockHour', 'Đồng hồ giờ đúng'],
  ['g1CalendarWeek', 'Tờ lịch & 7 ngày tuần'],
  ['g1VisualCompare', 'So sánh trực quan'],
]

export const ADD_TYPES = [...ADD_TYPES_CLASSIC, ...ADD_TYPES_NEW]

const CORNERS = [
  { left: '-1.3em', top: '-1.3em' }, { right: '-1.3em', top: '-1.3em' },
  { left: '-1.3em', bottom: '-1.3em' }, { right: '-1.3em', bottom: '-1.3em' },
]
const CORNER_LABELS = [
  'Họa tiết góc trên-trái',
  'Họa tiết góc trên-phải',
  'Họa tiết góc dưới-trái',
  'Họa tiết góc dưới-phải',
]

function blurActiveIfNotEditing(e) {
  if (!e?.target) return
  if (e.target.isContentEditable || e.target.closest?.('input, textarea, select, [contenteditable="true"], .is-editing')) return
  if (document.activeElement instanceof HTMLElement && document.activeElement !== document.body) {
    document.activeElement.blur()
  }
}

function AddBlock({ onAdd }) {
  const [open, setOpen] = useState(false)
  return (
    <div data-export-ignore="true" data-html2canvas-ignore="true" className="no-print print:hidden relative mt-2 flex justify-center" style={{ fontSize: '13px' }}>
      <button type="button" onClick={() => setOpen((o) => !o)}
        className="flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border-2 border-dashed border-slate-400 bg-white/90 px-4 font-bold text-slate-600 transition-colors hover:border-amber-500 hover:text-amber-700">
        <Plus size={16} /> Thêm bài tập mới vào trang này
      </button>
      {open && (
        <div className="absolute bottom-full z-50 mb-2 w-[360px] rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl">
          <div className="mb-1.5 text-xs font-extrabold uppercase tracking-wide text-slate-400">Dạng SGK cơ bản</div>
          <div className="mb-2.5 grid grid-cols-2 gap-1">
            {ADD_TYPES_CLASSIC.map(([t, l]) => (
              <button key={t} type="button" onClick={() => { onAdd(t); setOpen(false) }}
                className="min-h-[36px] cursor-pointer rounded-lg border border-slate-100 px-2.5 text-left text-xs font-bold text-slate-700 hover:border-amber-300 hover:bg-amber-50">+ {l}</button>
            ))}
          </div>
          <div className="mb-1.5 text-xs font-extrabold uppercase tracking-wide text-orange-600">12 Khối sư phạm SVG Toán 1</div>
          <div className="grid grid-cols-2 gap-1">
            {ADD_TYPES_NEW.map(([t, l]) => (
              <button key={t} type="button" onClick={() => { onAdd(t); setOpen(false) }}
                className="min-h-[36px] cursor-pointer rounded-lg border border-orange-100 bg-orange-50/60 px-2.5 text-left text-xs font-bold text-orange-950 hover:border-orange-300 hover:bg-orange-100">+ {l}</button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default function SheetPreview({
  meta, page, pageIndex, totalPages, blockNumberMap, isActive, onActivate,
  setMeta, setOrientation, ctx, onOverflow, onAdd, onFitOnePage, onPushOverflow,
  onMovePage, onDuplicatePage, onDeletePage, onTogglePageHeader, onRenamePage,
  zoom, moveMode, printPreview = false, selected, selectedItems = [], onSelect, onDeleteTarget, onDuplicateTarget, onLayerTarget, onUpdateBlockBox, onUpdateCanvasItem, registerPageRef,
  printHidden = false, isLastPrintPage = false,
}) {
  const { blocks = [], canvasItems = [], hiddenParts = {} } = page
  const th = THEMES[meta.theme] || THEMES.forest
  const lesson = lessonByNo(meta.lessonNo)
  const goal = GOALS.find((g) => g.id === meta.goal)?.label
  const land = meta.orientation === 'landscape'
  const freeform = meta.layoutMode === 'freeform'
  const photocopy = !!meta.photocopy
  const lineArt = photocopy || !!th.lineArt || !!meta.bw
  const localRef = useRef(null)
  const frame = useRef(null)
  const lastOverRef = useRef(false)
  const [guides, setGuides] = useState([])
  const [isOver, setIsOver] = useState(false)

  const sheetW = land ? 1123 : 794
  const sheetH = land ? 794 : 1123

  const bindRef = useCallback((el) => {
    localRef.current = el
    registerPageRef?.(page.id, el)
  }, [page.id, registerPageRef])

  // Đo tràn trang A4 an toàn: có dependency array rõ ràng, dùng ResizeObserver + so sánh trạng thái trước khi setState
  useEffect(() => {
    const updateOver = (next) => {
      if (lastOverRef.current === next) return
      lastOverRef.current = next
      setIsOver((prev) => (prev === next ? prev : next))
      onOverflow?.(page.id, next)
    }

    const frameEl = frame.current
    if (!frameEl || freeform) {
      updateOver(false)
      return
    }

    let rafId = 0
    const check = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        const el = localRef.current
        const fr = frame.current
        if (!el || !fr) return
        // Loại trừ hoàn toàn nút/thanh phụ trợ chỉnh sửa ([data-export-ignore="true"], .no-print) khỏi phép đo tràn A4
        const sheetRect = el.getBoundingClientRect()
        const scale = sheetRect.width > 0 ? sheetRect.width / sheetW : (zoom || 1)
        const printableNodes = fr.querySelectorAll('header[data-header-block="true"], section[data-block-id]')
        let maxBottom = sheetRect.top
        printableNodes.forEach((node) => {
          if (node.closest('[data-export-ignore="true"], .no-print')) return
          const r = node.getBoundingClientRect()
          if (r.bottom > maxBottom) maxBottom = r.bottom
        })
        const marginPx = (Number(meta.margin) || 10) * 3.7795
        const framePadBottom = parseFloat(window.getComputedStyle(fr).paddingBottom) || 14
        const printableHeight = (maxBottom - sheetRect.top) / scale + marginPx + framePadBottom
        const overNow = printableNodes.length > 0 && printableHeight > sheetH + 8
        updateOver(overNow)
      })
    }

    check()
    const ro = new ResizeObserver(check)
    ro.observe(frameEl)
    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
    }
  }, [page.id, freeform, sheetH, sheetW, zoom, onOverflow, blocks.length, meta.fontPt, meta.margin, printPreview])

  // Tìm các khối bài tập vượt quá ranh giới 297mm để đẩy sang Trang sau bằng 1-click
  const handlePushOverflow = () => {
    const el = localRef.current
    if (!el || blocks.length <= 1) return
    const sRect = el.getBoundingClientRect()
    const cutY = sRect.top + sheetH * zoom
    const overflowIds = []
    blocks.forEach((b) => {
      const node = el.querySelector(`[data-block-id="${b.id}"]`)
      if (node && node.getBoundingClientRect().bottom > cutY - 6) overflowIds.push(b.id)
    })
    if (!overflowIds.length) overflowIds.push(blocks[blocks.length - 1].id)
    if (overflowIds.length === blocks.length) overflowIds.shift()
    onPushOverflow?.(page.id, overflowIds)
  }

  const safeDeco = Array.isArray(meta.deco) && meta.deco.length === 4 ? meta.deco : [...th.deco]
  const setDeco = (i, v) => setMeta({ deco: safeDeco.map((d, j) => (j === i ? v : d)) })
  const subtitle = meta.subtitle ?? `${lessonLabel(lesson)} · ${goal}`
  const hideFrameBorder = !!hiddenParts.frameBorder
  const hideBgLayer = !!hiddenParts.bgLayer
  const fStyle = hideFrameBorder ? 'none' : (meta.frameBorderStyle || 'auto')
  const resolvedBorderId = fStyle === 'auto' ? (th.border || th.frame || 'dashed') : fStyle
  const borderSpec = hideFrameBorder ? null : (PAGE_BORDERS[resolvedBorderId] || null)
  const isBwBorder = borderSpec?.kind === 'lineart'
  const showBorderGraphic = !hideFrameBorder && (!lineArt || isBwBorder)
  const borderTile = showBorderGraphic && borderSpec?.img ? borderSpec : null
  const borderCornerImg = showBorderGraphic && borderSpec?.cornerImg ? borderSpec.cornerImg : null
  const cssBorderStyle = hideFrameBorder || fStyle === 'none' || borderSpec?.cssStyle === 'none'
    ? 'none'
    : (borderSpec?.cssStyle || (lineArt ? 'dashed' : th.frame || 'dashed'))
  const frameBorderColor = photocopy || isBwBorder ? '#000000' : (meta.frameBorderColor || th.accent)
  const baseW = meta.frameBorderWidth ?? 3
  const frameBorderWidth = cssBorderStyle === 'none'
    ? 0
    : photocopy
      ? Math.min(2, Math.max(1, Math.round(baseW * (borderSpec?.widthMul ?? 1))))
      : Math.max(1, Math.round(baseW * (borderSpec?.widthMul ?? 1)))
  const frameExtraStyle = {}
  if (borderSpec?.radius) frameExtraStyle.borderRadius = borderSpec.radius
  if (borderSpec?.shadow && !photocopy) frameExtraStyle.boxShadow = borderSpec.shadow
  if (borderSpec?.outlineOffset) {
    frameExtraStyle.outline = `2px solid ${photocopy ? '#000000' : (th.secondary || '#94a3b8')}`
    frameExtraStyle.outlineOffset = '4px'
  }
  if (borderSpec?.stitch) {
    frameExtraStyle.outline = `1.5px solid ${frameBorderColor}`
    frameExtraStyle.outlineOffset = '3px'
  }
  if (borderSpec?.polaroid) {
    frameExtraStyle.borderRadius = '6px'
    frameExtraStyle.paddingBottom = '2.4em'
    if (!photocopy) frameExtraStyle.boxShadow = '0 8px 24px rgba(15,23,42,0.14)'
  }
  if (borderSpec?.chamfer) {
    frameExtraStyle.borderRadius = '0px'
    frameExtraStyle.clipPath = 'polygon(18px 0, calc(100% - 18px) 0, 100% 18px, 100% calc(100% - 18px), calc(100% - 18px) 100%, 18px 100%, 0 calc(100% - 18px), 0 18px)'
  }

  // Layer 0: Màu nền / Gradient / Ảnh nền
  const baseColor = lineArt || hideBgLayer ? '#ffffff' : (meta.paperBg || th.paper || '#ffffff')
  const bgLayerStyle = { opacity: lineArt || hideBgLayer ? 1 : (meta.bgOpacity ?? 1) }
  const hasVisibleBg = !lineArt && !hideBgLayer && (Boolean(meta.bgImage) || meta.bgType === 'gradient' || (baseColor && baseColor.toLowerCase() !== '#ffffff') || (meta.bgPattern && meta.bgPattern !== 'none'))
  if (!lineArt && !hideBgLayer) {
    if (meta.bgImage) {
      bgLayerStyle.backgroundColor = baseColor
      bgLayerStyle.backgroundImage = `url("${meta.bgImage}")`
      if (meta.bgImageMode === 'tile') {
        bgLayerStyle.backgroundRepeat = 'repeat'
        bgLayerStyle.backgroundSize = '220px auto'
      } else {
        bgLayerStyle.backgroundRepeat = 'no-repeat'
        bgLayerStyle.backgroundPosition = 'center'
        bgLayerStyle.backgroundSize = meta.bgImageMode === 'contain' ? 'contain' : 'cover'
      }
    } else if (meta.bgType === 'gradient') {
      bgLayerStyle.background = `linear-gradient(${meta.bgGradDir || '180deg'}, ${meta.bgGrad1 || '#fffbeb'}, ${meta.bgGrad2 || '#fce7f3'})`
    } else {
      bgLayerStyle.backgroundColor = baseColor
    }
  } else {
    bgLayerStyle.backgroundColor = '#ffffff'
  }

  const pat = !lineArt && !hideBgLayer && meta.bgPattern && meta.bgPattern !== 'none' ? BG_PATTERNS[meta.bgPattern] : null

  const allRects = [
    ...canvasItems.map((c) => ({ id: c.id, x: c.x, y: c.y, w: c.w, h: c.h })),
    ...(freeform ? blocks.filter((b) => b.box).map((b) => ({ id: b.id, x: b.box.x, y: b.box.y, w: b.box.w, h: b.box.h })) : []),
  ]

  const activeSelections = selectedItems.length > 0 ? selectedItems : (selected ? [selected] : [])
  const isTargetSelected = (targetType, id, subId) =>
    activeSelections.some(
      (s) => s.pageId === page.id && (s.targetType || s.kind) === targetType && s.id === id && (subId === undefined || s.subId === subId),
    )
  const isItemSelected = (id, kind) => isTargetSelected(kind, id)
  const selectedBlockIds = new Set(
    activeSelections
      .filter((s) => s.pageId === page.id && (s.targetType || s.kind) === 'block')
      .map((s) => s.id),
  )

  const selectTarget = (e, target) => {
    e?.stopPropagation?.()
    blurActiveIfNotEditing(e)
    onActivate?.()
    const additive = Boolean(e?.shiftKey || e?.ctrlKey || e?.metaKey)
    onSelect({ pageId: page.id, kind: target.kind || target.targetType, ...target }, { additive })
  }

  const enrichedCtx = {
    ...ctx,
    show: !!ctx.show,
    lineArt,
    lineStyle: meta.lineStyle || 'dotted',
    fontPt: meta.fontPt || 15,
    zoom,
    moveMode,
    selectedId: selected?.pageId === page.id ? selected?.id : null,
    selectedIds: selectedBlockIds,
    isTargetSelected,
    selectTarget,
    onSelect: (id, kind, opts) => { onActivate?.(); onSelect(id ? { id, kind, targetType: kind, pageId: page.id } : null, opts) },
  }

  const headerRef = useRef(null)
  const startHeaderResize = (dir) => (e) => {
    e.stopPropagation(); e.preventDefault()
    const el = headerRef.current
    const parentW = frame.current?.clientWidth || sheetW
    if (!el) return
    const sx = e.clientX, sy = e.clientY
    const origW = el.getBoundingClientRect().width / zoom
    const origScale = Number(meta.headerScale) || 1
    const isCorner = dir.length === 2
    let moved = false
    const onMove = (ev) => {
      if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 2) moved = true
      const dx = (ev.clientX - sx) / zoom
      const dy = (ev.clientY - sy) / zoom
      const deltaW = dir.includes('w') ? -dx : dir.includes('e') ? dx : 0
      const nextW = Math.max(parentW * 0.55, Math.min(parentW, origW + deltaW))
      const widthPct = Math.round((nextW / parentW) * 100)
      const patch = { headerWidth: Math.max(55, Math.min(100, widthPct)) }
      if (isCorner) {
        const scaleFactor = Math.max(0.5, (origW + deltaW + (dir.includes('n') ? -dy : dy) * 0.5) / Math.max(120, origW))
        const minScale = 8 / (meta.fontPt || 15)
        const maxScale = 36 / (meta.fontPt || 15)
        patch.headerScale = +Math.max(minScale, Math.min(maxScale, origScale * scaleFactor)).toFixed(2)
      } else if (nextW < origW * 0.72) {
        const ratio = nextW / (origW * 0.72)
        const minScale = 8 / (meta.fontPt || 15)
        patch.headerScale = +Math.max(minScale, Math.min(origScale, origScale * ratio)).toFixed(2)
      }
      setMeta(patch, 'hdr_resize')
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

  const hPos = meta.headerPos || {}
  const setHPos = (k, pos) => setMeta({ headerPos: { ...hPos, [k]: pos } }, `hp_${k}`)

  let exCounter = 0
  const exerciseNos = blocks.map((b) => {
    if (isEvalBlock(b.type) || b.hidden || b.hiddenParts?.badge) return null
    if (blockNumberMap && blockNumberMap[b.id] != null) return blockNumberMap[b.id]
    return ++exCounter
  })

  return (
    <div className={`page-wrapper mb-8 flex flex-col items-center ${printHidden ? 'print-skip print:hidden' : ''} ${isLastPrintPage ? 'print-last' : ''}`}>
      {/* Thanh điều khiển trang kiểu Studio gọn nhẹ (ẩn khi in & chụp ảnh) */}
      <div
        data-html2canvas-ignore="true"
        className={`no-print print:hidden mb-2.5 flex items-center justify-between gap-2 rounded-xl border px-3 py-1.5 text-xs backdrop-blur-sm transition-colors ${isActive ? 'border-orange-300/80 bg-white/95 shadow-xs' : 'border-slate-200/90 bg-white/75'}`}
        style={{ width: land ? '297mm' : '210mm', fontSize: '12px' }}
        onMouseDown={onActivate}
      >
        <div className="flex items-center gap-2 font-bold text-slate-700">
          <span className={`rounded-md px-2 py-0.5 text-[11px] font-extrabold ${isActive ? 'bg-orange-500 text-white' : 'bg-slate-700 text-white'}`}>
            Trang {pageIndex + 1}/{totalPages}
          </span>
          <Editable value={page.label} onCommit={(t) => onRenamePage?.(page.id, t)} className="font-semibold text-slate-800" />
          {(page.forceAnswer || page.isAnswerSheet) && (
            <span className="rounded-full border border-rose-200 bg-rose-50 px-2 py-0.5 text-[10px] font-bold text-rose-700">
              Đáp án GV · Đồng bộ
            </span>
          )}
        </div>
        <div className="flex items-center gap-1.5">
          {/* Bộ chuyển đổi hướng giấy A4 [Dọc | Ngang] trực quan */}
          <div role="group" aria-label="Hướng giấy A4" className="inline-flex h-7 items-center rounded-lg border border-slate-300 bg-slate-100 p-0.5">
            <button
              type="button"
              onClick={() => setOrientation?.('portrait')}
              title="Khổ A4 Dọc (210 × 297 mm)"
              className={`inline-flex h-full cursor-pointer items-center gap-1 rounded-md px-2 text-[11px] font-extrabold ${!land ? 'bg-white text-amber-800 shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
            >
              <span className="inline-block h-3 w-2 rounded-[2px] border-[1.5px] border-current" /> Dọc
            </button>
            <button
              type="button"
              onClick={() => setOrientation?.('landscape')}
              title="Khổ A4 Ngang (297 × 210 mm – tự chia 2 cột bài tập)"
              className={`inline-flex h-full cursor-pointer items-center gap-1 rounded-md px-2 text-[11px] font-extrabold ${land ? 'bg-white text-amber-800 shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
            >
              <span className="inline-block h-2 w-3 rounded-[2px] border-[1.5px] border-current" /> Ngang
            </button>
          </div>
          <button type="button" onClick={() => onTogglePageHeader?.(page.id)} title="Bật/tắt phần đầu phiếu (Trường, Lớp, Tiêu đề) ở trang này"
            className={`cursor-pointer rounded-lg border px-2 py-1 text-[11px] font-bold ${page.showHeader ? 'border-amber-300 bg-amber-50 text-amber-900' : 'border-slate-200 bg-white text-slate-600'}`}>
            {page.showHeader ? 'Có đầu phiếu' : 'Ẩn đầu phiếu'}
          </button>
          <button type="button" disabled={pageIndex === 0} onClick={() => onMovePage?.(page.id, -1)} title="Đưa trang lên trên" aria-label="Đưa trang lên trên" className="tbtn"><ArrowUp size={14} /></button>
          <button type="button" disabled={pageIndex === totalPages - 1} onClick={() => onMovePage?.(page.id, 1)} title="Đưa trang xuống dưới" aria-label="Đưa trang xuống dưới" className="tbtn"><ArrowDown size={14} /></button>
          <button type="button" onClick={() => onDuplicatePage?.(page.id)} title="Nhân bản trang này" aria-label="Nhân bản trang" className="tbtn"><Copy size={14} /></button>
          {totalPages > 1 && (
            <button type="button" onClick={() => onDeletePage?.(page.id)} title="Xóa trang này" aria-label="Xóa trang" className="tbtn !text-rose-600"><Trash2 size={14} /></button>
          )}
        </div>
      </div>

      <SheetCtx.Provider value={enrichedCtx}>
        <div className={`paper-shell ${isActive ? 'is-active-paper' : ''}`}>
        <div
          ref={bindRef}
          data-page-id={page.id}
          onMouseDown={(e) => {
            if (isJustDragged()) return
            onActivate?.()
            if (e.target === e.currentTarget && hasVisibleBg) {
              selectTarget(e, { targetType: 'bgLayer', id: 'bgLayer', label: 'Nền / Họa tiết trang A4' })
              return
            }
            onSelect(null)
          }}
          className={`sheet font-body ${printPreview ? 'export-clean' : ''} ${meta.bw ? 'bw' : ''} ${photocopy ? 'is-photocopy' : ''} ${lineArt ? 'is-lineart' : ''} ${freeform ? 'sheet-freeform' : ''} ${meta.printKeepBg === false ? 'print-no-bg' : ''} ${meta.printEco ? 'print-eco' : ''} ${!printPreview && isTargetSelected('bgLayer', 'bgLayer') ? 'ring-2 ring-blue-600' : ''}`}
          style={{
            width: land ? '297mm' : '210mm',
            minHeight: land ? '210mm' : '297mm',
            height: freeform ? (land ? '210mm' : '297mm') : 'auto',
            padding: `${meta.margin}mm`,
            fontSize: `${meta.fontPt}pt`,
            background: '#ffffff',
            '--accent': photocopy ? '#000000' : th.accent,
            '--soft': lineArt ? '#ffffff' : th.soft,
            '--band': lineArt ? '#ffffff' : th.band,
          }}
        >
          {/* Lớp 0: Màu nền / Chuyển sắc / Ảnh nền */}
          <div className="bg-layer-color pointer-events-none absolute inset-0 z-0" style={bgLayerStyle} />
          {/* Lớp 1: Họa tiết nền lặp lại */}
          {pat && (
            <div className="bg-layer-pattern pointer-events-none absolute inset-0 z-0" style={{ ...pat.css, opacity: meta.patternOpacity ?? 0.55 }} />
          )}

          <div
            ref={frame}
            onMouseDown={(e) => {
              if (isJustDragged()) return
              if (e.target !== e.currentTarget) return
              if (!hideFrameBorder && cssBorderStyle !== 'none') {
                const r = e.currentTarget.getBoundingClientRect()
                const edge = 16
                const nearEdge = (e.clientX - r.left <= edge) || (r.right - e.clientX <= edge) || (e.clientY - r.top <= edge) || (r.bottom - e.clientY <= edge)
                if (nearEdge) {
                  selectTarget(e, { targetType: 'frameBorder', id: 'frameBorder', label: 'Khung viền trang A4' })
                  return
                }
              }
              onActivate?.()
              onSelect(null)
            }}
            className={`frame relative z-10 ${isTargetSelected('frameBorder', 'frameBorder') ? 'ring-2 ring-blue-600 ring-offset-2' : ''}`}
            style={{
              borderColor: frameBorderColor,
              borderStyle: cssBorderStyle,
              borderWidth: `${frameBorderWidth}px`,
              background: 'transparent',
              minHeight: `calc(${land ? '210mm' : '297mm'} - ${meta.margin * 2}mm)`,
              ...frameExtraStyle,
            }}
          >
            {borderSpec?.innerLine && (
              <div
                className="pointer-events-none absolute inset-[5px] z-0 rounded-[inherit] border"
                style={{ borderColor: frameBorderColor, opacity: 0.7 }}
              />
            )}
            {borderTile && (
              <>
                <div
                  onMouseDown={(e) => selectTarget(e, { targetType: 'frameBorder', id: 'frameBorder', label: 'Khung viền trang A4' })}
                  title="Bấm chọn khung viền (Delete để xóa)"
                  className="absolute left-6 right-6 top-0.5 z-0 cursor-pointer opacity-90"
                  style={{ height: `${borderTile.h}px`, backgroundImage: borderTile.img, backgroundRepeat: 'repeat-x', backgroundPosition: 'center', filter: photocopy ? 'grayscale(1) contrast(1.8)' : undefined }}
                />
                <div
                  onMouseDown={(e) => selectTarget(e, { targetType: 'frameBorder', id: 'frameBorder', label: 'Khung viền trang A4' })}
                  title="Bấm chọn khung viền (Delete để xóa)"
                  className="absolute bottom-0.5 left-6 right-6 z-0 cursor-pointer opacity-90"
                  style={{ height: `${borderTile.h}px`, backgroundImage: borderTile.img, backgroundRepeat: 'repeat-x', backgroundPosition: 'center', filter: photocopy ? 'grayscale(1) contrast(1.8)' : undefined }}
                />
              </>
            )}
            {borderCornerImg && !meta.showDeco && CORNERS.map((pos, i) => !hiddenParts[`corner_${i}`] && (
              <span
                key={`bc-${i}`}
                data-corner-index={i}
                onMouseDown={(e) => selectTarget(e, { targetType: 'corner', id: String(i), label: CORNER_LABELS[i] })}
                title={`${CORNER_LABELS[i]} (Bấm chọn rồi Delete để xóa)`}
                className={`sel-item absolute z-15 cursor-pointer ${isTargetSelected('corner', String(i)) ? 'is-sel' : ''}`}
                style={pos}
              >
                <img
                  src={borderCornerImg}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none h-8 w-8 border-0 bg-transparent p-0 shadow-none"
                  style={{
                    filter: photocopy
                      ? 'grayscale(1) contrast(1.8) drop-shadow(0 1px 1px rgba(255, 255, 255, 0.9))'
                      : 'drop-shadow(0 1px 1px rgba(255, 255, 255, 0.85))',
                  }}
                />
              </span>
            ))}

            {meta.showDeco && CORNERS.map((pos, i) => !hiddenParts[`corner_${i}`] && (
              <span
                key={i}
                data-corner-index={i}
                onMouseDown={(e) => selectTarget(e, { targetType: 'corner', id: String(i), label: CORNER_LABELS[i] })}
                title={`${CORNER_LABELS[i]} (Bấm chọn rồi Delete để xóa)`}
                className={`deco sel-item cursor-pointer ${isTargetSelected('corner', String(i)) ? 'is-sel' : ''}`}
                style={pos}
              >
                <IconSlot name={safeDeco[i]} onChange={(v) => setDeco(i, v)} size="2.4em" lineArt={lineArt} />
              </span>
            ))}

            {page.showHeader && (
              <header
                ref={headerRef}
                data-header-block="true"
                onMouseDown={(e) => selectTarget(e, { targetType: 'header', id: 'header', label: 'Khối đầu phiếu' })}
                className={`sel-item relative z-10 mx-auto mb-3 ${borderTile ? 'mt-3' : ''} ${isTargetSelected('header', 'header') ? 'is-sel' : ''}`}
                style={{
                  width: meta.headerWidth && meta.headerWidth < 100 ? `${meta.headerWidth}%` : '100%',
                  fontSize: meta.headerScale && meta.headerScale !== 1 ? `${meta.headerScale}em` : undefined,
                }}
              >
                {isTargetSelected('header', 'header') && (
                  <div data-html2canvas-ignore="true" className="no-print print:hidden pointer-events-none absolute inset-0">
                    {[
                      { id: 'nw', cls: '-left-1.5 -top-1.5 cursor-nwse-resize' },
                      { id: 'ne', cls: '-right-1.5 -top-1.5 cursor-nesw-resize' },
                      { id: 'se', cls: '-right-1.5 -bottom-1.5 cursor-nwse-resize' },
                      { id: 'sw', cls: '-left-1.5 -bottom-1.5 cursor-nesw-resize' },
                      { id: 'e', cls: '-right-1.5 top-1/2 -translate-y-1/2 cursor-ew-resize' },
                      { id: 'w', cls: '-left-1.5 top-1/2 -translate-y-1/2 cursor-ew-resize' },
                    ].map((h) => (
                      <span
                        key={h.id}
                        data-handle={h.id}
                        onMouseDown={(e) => e.stopPropagation()}
                        onClick={(e) => e.stopPropagation()}
                        onPointerDown={startHeaderResize(h.id)}
                        className={`pointer-events-auto absolute z-40 h-2.5 w-2.5 rounded-full border-[1.5px] border-blue-600 bg-white shadow-sm transition-transform hover:scale-125 ${h.cls}`}
                      />
                    ))}
                  </div>
                )}
                {(!hiddenParts.header_school || !hiddenParts.header_date) && (
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 font-semibold">
                    {!hiddenParts.header_school && (
                      <Movable pos={hPos.school} onMove={(p) => setHPos('school', p)} zoom={zoom} moveMode={moveMode}>
                        <span
                          data-header-part="school"
                          onMouseDown={(e) => selectTarget(e, { targetType: 'headerPart', id: 'school', label: 'Dòng Trường' })}
                          className={`sel-item inline-block px-0.5 ${isTargetSelected('headerPart', 'school') ? 'is-sel' : ''}`}
                        >
                          Trường: <Editable value={meta.school} onCommit={(v) => setMeta({ school: v })} placeholder="………………………………" />
                        </span>
                      </Movable>
                    )}
                    {!hiddenParts.header_date && (
                      <Movable pos={hPos.date} onMove={(p) => setHPos('date', p)} zoom={zoom} moveMode={moveMode}>
                        <span
                          data-header-part="date"
                          onMouseDown={(e) => selectTarget(e, { targetType: 'headerPart', id: 'date', label: 'Dòng Ngày tháng' })}
                          className={`sel-item inline-block px-0.5 ${isTargetSelected('headerPart', 'date') ? 'is-sel' : ''}`}
                        >
                          <Editable value={meta.date} onCommit={(v) => setMeta({ date: v })} placeholder="Thứ ……, ngày ….. tháng ….. năm ………" />
                        </span>
                      </Movable>
                    )}
                  </div>
                )}
                {(!hiddenParts.header_className || !hiddenParts.header_studentName) && (
                  <div className="flex flex-wrap items-baseline gap-x-6 font-semibold">
                    {!hiddenParts.header_className && (
                      <Movable pos={hPos.className} onMove={(p) => setHPos('className', p)} zoom={zoom} moveMode={moveMode}>
                        <span
                          data-header-part="className"
                          onMouseDown={(e) => selectTarget(e, { targetType: 'headerPart', id: 'className', label: 'Dòng Lớp' })}
                          className={`sel-item inline-block px-0.5 ${isTargetSelected('headerPart', 'className') ? 'is-sel' : ''}`}
                        >
                          Lớp: <Editable value={meta.className} onCommit={(v) => setMeta({ className: v })} placeholder="…………" />
                        </span>
                      </Movable>
                    )}
                    {!hiddenParts.header_studentName && (
                      <Movable pos={hPos.studentName} onMove={(p) => setHPos('studentName', p)} zoom={zoom} moveMode={moveMode} className="min-w-0 flex-1">
                        <span
                          data-header-part="studentName"
                          onMouseDown={(e) => selectTarget(e, { targetType: 'headerPart', id: 'studentName', label: 'Dòng Họ và tên' })}
                          className={`sel-item inline-block px-0.5 ${isTargetSelected('headerPart', 'studentName') ? 'is-sel' : ''}`}
                        >
                          Họ và tên: <Editable value={meta.studentName} onCommit={(v) => setMeta({ studentName: v })} placeholder="………………………………………………" />
                        </span>
                      </Movable>
                    )}
                  </div>
                )}
                {!hiddenParts.header_titleBand && (!hiddenParts.header_title || !hiddenParts.header_subtitle) && (
                  <Movable pos={hPos.titleBand} onMove={(p) => setHPos('titleBand', p)} zoom={zoom} moveMode={moveMode}>
                    <div
                      data-header-part="titleBand"
                      onMouseDown={(e) => selectTarget(e, { targetType: 'headerPart', id: 'titleBand', label: 'Khung tiêu đề phiếu' })}
                      className={`title-band sel-item ${isTargetSelected('headerPart', 'titleBand') ? 'is-sel' : ''}`}
                    >
                      {!hiddenParts.header_title && (
                        <div
                          data-header-part="title"
                          onMouseDown={(e) => selectTarget(e, { targetType: 'headerPart', id: 'title', label: 'Tiêu đề phiếu' })}
                          className={`sel-item inline-block px-1 font-head text-[1.42em] font-extrabold leading-tight ${isTargetSelected('headerPart', 'title') ? 'is-sel' : ''}`}
                          style={{ color: 'var(--accent)' }}
                        >
                          <Editable value={meta.title} onCommit={(v) => setMeta({ title: v })} />
                        </div>
                      )}
                      {!hiddenParts.header_subtitle && (
                        <div
                          data-header-part="subtitle"
                          onMouseDown={(e) => selectTarget(e, { targetType: 'headerPart', id: 'subtitle', label: 'Tên bài học / Chủ đề' })}
                          className={`sel-item block font-semibold text-slate-700 ${isTargetSelected('headerPart', 'subtitle') ? 'is-sel' : ''}`}
                        >
                          <Editable value={subtitle} onCommit={(v) => setMeta({ subtitle: v })} />
                        </div>
                      )}
                    </div>
                  </Movable>
                )}
              </header>
            )}

            {/* Chế độ Tự động xếp gọn: A4 Dọc xếp 1 cột dọc; A4 Ngang tự chia 2 cột grid-cols-2 (khung Đánh giá trải ngang toàn trang) */}
            {!freeform ? (
              <div className={`relative z-10 flex flex-1 flex-col gap-3 ${borderTile ? 'pb-4' : ''}`}>
                <div className={land ? 'grid grid-cols-2 items-start gap-4' : 'flex flex-col gap-3'}>
                  {blocks.map((b, i) => {
                    const spanFull = land && isEvalBlock(b.type)
                    return (
                      <div key={b.id} className={spanFull ? 'col-span-2' : 'min-w-0'}>
                        <BlockShell b={b} index={i} exerciseNo={exerciseNos[i]} total={blocks.length} />
                      </div>
                    )
                  })}
                </div>
                <AddBlock onAdd={(t) => onAdd(t, page.id)} />
              </div>
            ) : (
              <div className="relative z-10 flex-1">
                <div data-export-ignore="true" data-html2canvas-ignore="true" className="no-print print:hidden absolute right-2 top-0 rounded-full bg-blue-100 px-2.5 py-0.5 text-[11px] font-bold text-blue-700">
                  Chế độ Thiết kế tự do: kéo, đổi cỡ 8 điểm, khóa vị trí &amp; căn lề thông minh
                </div>
              </div>
            )}
          </div>

          {/* Đường kẻ mảnh đánh dấu ranh giới khổ giấy A4 (không đè chữ hay mê cung) */}
          {!freeform && !printPreview && isOver && (
            <div data-export-ignore="true" data-html2canvas-ignore="true" className="no-print print:hidden pointer-events-none absolute left-0 right-0 z-30 border-t-2 border-dashed border-rose-500/80" style={{ top: `${sheetH}px` }} />
          )}

          {/* Lớp Freeform: khối bài tập */}
          {freeform && blocks.map((b, i) => {
            const safeMaxY = Math.max(120, sheetH - 180)
            const box = b.box || { x: 56, y: Math.min(safeMaxY, 190 + i * 170), w: sheetW - 112, h: 150, rotate: 0, z: 12 + i, locked: false }
            return (
              <CanvasBox
                key={b.id}
                item={{ ...box, id: b.id, style: b.style, autoHeight: true }}
                selected={!printPreview && isItemSelected(b.id, 'block')}
                zoom={zoom}
                sheetW={sheetW}
                sheetH={sheetH}
                baseFontPt={meta.fontPt || 15}
                otherRects={allRects.filter((r) => r.id !== b.id)}
                onSelect={(opts) => { if (printPreview) return; onActivate?.(); onSelect({ id: b.id, kind: 'block', targetType: 'block', pageId: page.id }, opts) }}
                onChange={(patch, k) => onUpdateBlockBox(page.id, b.id, patch, k)}
                onGuides={setGuides}
                onLayer={(d) => onLayerTarget?.({ id: b.id, kind: 'block', pageId: page.id }, d)}
                onHide={() => ctx.ub(b.id, (x) => ({ ...x, hidden: true }))}
                onToggleLock={() => onUpdateBlockBox(page.id, b.id, { locked: !box.locked })}
                onDuplicate={() => onDuplicateTarget?.({ id: b.id, kind: 'block', pageId: page.id })}
                onDelete={() => onDeleteTarget?.({ id: b.id, kind: 'block', targetType: 'block', pageId: page.id })}
              >
                <BlockShell b={b} index={i} exerciseNo={exerciseNos[i]} total={blocks.length} freeform />
              </CanvasBox>
            )
          })}

          {/* Lớp Freeform: Sticker SVG, Văn bản, Hình khối, Ảnh tải lên */}
          {canvasItems.filter((item) => !item.hidden).map((item) => {
            const isSel = !printPreview && isItemSelected(item.id, 'canvas')
            const updateItem = (patch, historyKey) => onUpdateCanvasItem(page.id, item.id, (c) => ({ ...c, ...patch }), historyKey)
            return (
              <CanvasBox
                key={item.id}
                item={item}
                selected={isSel}
                zoom={zoom}
                sheetW={sheetW}
                sheetH={sheetH}
                baseFontPt={meta.fontPt || 15}
                otherRects={allRects.filter((r) => r.id !== item.id)}
                onSelect={(opts) => { if (printPreview) return; onActivate?.(); onSelect({ id: item.id, kind: 'canvas', targetType: 'canvas', pageId: page.id }, opts) }}
                onChange={(patch, k) => {
                  const { _scaledFontSize, ...geom } = patch || {}
                  onUpdateCanvasItem(
                    page.id,
                    item.id,
                    (c) => ({
                      ...c,
                      ...geom,
                      ...(_scaledFontSize != null ? { style: { ...(c.style || {}), fontSize: _scaledFontSize } } : {}),
                    }),
                    k,
                  )
                }}
                onGuides={setGuides}
                onLayer={(d) => onLayerTarget?.({ id: item.id, kind: 'canvas', pageId: page.id }, d)}
                onHide={() => { onUpdateCanvasItem(page.id, item.id, (c) => ({ ...c, hidden: true })); onSelect(null) }}
                onToggleLock={() => onUpdateCanvasItem(page.id, item.id, (c) => ({ ...c, locked: !c.locked }))}
                onDuplicate={() => onDuplicateTarget?.({ id: item.id, kind: 'canvas', pageId: page.id })}
                onDelete={() => onDeleteTarget?.({ id: item.id, kind: 'canvas', targetType: 'canvas', pageId: page.id })}
                toolbarExtra={
                  item.kind === 'mathviz' ? (
                    <MathParamTrigger
                      item={item}
                      selected={isSel}
                      zoom={zoom}
                      onUpdate={updateItem}
                    />
                  ) : null
                }
              >
                <CanvasItemContent
                  item={item}
                  lineArt={lineArt}
                  show={enrichedCtx.show}
                  onUpdate={updateItem}
                />
              </CanvasBox>
            )
          })}

          {/* Thanh khôi phục các thành phần tự do đang bị ẩn (ẩn khi in) */}
          {canvasItems.some((item) => item.hidden) && (
            <div data-export-ignore="true" data-html2canvas-ignore="true" className="no-print print:hidden absolute bottom-2 left-3 z-40 flex flex-wrap items-center gap-1.5 rounded-full border border-slate-200 bg-white/95 px-3 py-1 text-[11px] font-bold text-slate-600 shadow-md backdrop-blur-sm">
              <span>Đang ẩn {canvasItems.filter((c) => c.hidden).length} thành phần</span>
              <button
                type="button"
                onMouseDown={(e) => e.stopPropagation()}
                onClick={() => canvasItems.filter((c) => c.hidden).forEach((c) => onUpdateCanvasItem(page.id, c.id, (x) => ({ ...x, hidden: false })))}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-orange-200 bg-orange-50 px-2 py-0.5 text-orange-800 hover:bg-orange-100"
              >
                <Eye size={12} /> Hiện lại tất cả
              </button>
            </div>
          )}

          <AlignmentGuides guides={guides} />
        </div>
        </div>

        {/* Thanh cảnh báo tràn trang A4 đặt NGOÀI mép dưới tờ giấy (tuyệt đối không đè lên mê cung / nội dung bài) */}
        {!freeform && !printPreview && isOver && (
          <div
            data-export-ignore="true"
            data-html2canvas-ignore="true"
            className="no-print print:hidden mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rose-200 bg-rose-50/95 px-3.5 py-2 text-xs shadow-sm"
            style={{ width: land ? '297mm' : '210mm', fontSize: '12px' }}
          >
            <span className="font-extrabold text-rose-700">Nội dung trang {pageIndex + 1} đang vượt khổ in A4</span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={onFitOnePage}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-amber-500 px-3 py-1 font-extrabold text-white transition-colors hover:bg-amber-600"
              >
                <Ruler size={12} /> Co vừa 1 trang A4
              </button>
              <button
                type="button"
                onClick={handlePushOverflow}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-blue-600 px-3 py-1 font-extrabold text-white transition-colors hover:bg-blue-700"
              >
                Đẩy bài dư sang Trang {pageIndex + 2} <ArrowRight size={12} />
              </button>
            </div>
          </div>
        )}
      </SheetCtx.Provider>
    </div>
  )
}
