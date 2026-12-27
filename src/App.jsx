import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  Check, ChevronDown, ChevronLeft, ChevronRight, Contrast, Download, Eye, EyeOff, FileCheck2, FileImage,
  FilePlus2, Layers, LayoutList, Loader2, Maximize2, Move,
  Printer, Redo2, RotateCcw, Ruler, Shuffle, Undo2, X, ZoomIn, ZoomOut,
} from 'lucide-react'
import { useSheetStore } from './hooks/useSheetStore'
import ControlPanel from './components/ControlPanel'
import SheetPreview from './components/SheetPreview'
import CanvaToolbar from './components/CanvaToolbar'
import ErrorBoundary from './components/ErrorBoundary'
import { isJustDragged } from './components/CanvasLayer'
import { cloneItemBumped, computeBlockNumberMap, newBlockOfType, uid } from './lib/generate'
import { lessonByNo, lessonLabel } from './data/curriculum'
import { buildABVariants, buildThreeLevelDifferentiation } from './lib/variants'

const move = (arr, from, to) => { const a = [...arr]; const [x] = a.splice(from, 1); a.splice(to, 0, x); return a }
function isEditableElement(el) {
  if (!el || el.nodeType !== 1) return false
  const tag = el.tagName
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true
  if (el.isContentEditable) return true
  const ce = el.getAttribute?.('contenteditable')
  if (ce === '' || ce === 'true' || ce === 'plaintext-only') return true
  return Boolean(el.closest?.('[contenteditable="true"], [contenteditable=""], [contenteditable="plaintext-only"], input, textarea, select'))
}
function hasOpenModal() {
  return Boolean(document.querySelector('[role="dialog"], [aria-modal="true"], dialog[open]'))
}
const DRAWER_KEY = 'toan1_drawer'
const DRAWER_MIN = 280
const DRAWER_MAX = 440
const DRAWER_DEFAULT = 320
const clampDrawerW = (w) => Math.max(DRAWER_MIN, Math.min(DRAWER_MAX, Math.round(Number(w) || DRAWER_DEFAULT)))
function loadDrawerPref() {
  try {
    const raw = JSON.parse(localStorage.getItem(DRAWER_KEY) || 'null')
    if (raw && typeof raw === 'object') {
      return { open: raw.open !== false, width: clampDrawerW(raw.width) }
    }
  } catch {
    // Bỏ qua lỗi đọc localStorage
  }
  return { open: true, width: DRAWER_DEFAULT }
}
function saveDrawerPref(open, width) {
  try { localStorage.setItem(DRAWER_KEY, JSON.stringify({ open: !!open, width: clampDrawerW(width) })) } catch {}
}

const Btn = ({ icon: I, children, primary, active, violet, dark, emerald, ...p }) => (
  <button
    type="button"
    {...p}
    className={`inline-flex h-8 xl:h-9 flex-none cursor-pointer items-center gap-1 xl:gap-1.5 rounded-xl border px-2 xl:px-2.5 text-xs font-bold transition-all duration-150 disabled:cursor-default disabled:opacity-40 ${
      primary ? 'border-orange-500 bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-sm shadow-orange-500/25 hover:from-orange-600 hover:to-amber-600'
      : dark ? 'border-slate-900 bg-slate-900 text-white shadow-xs hover:bg-slate-800'
      : emerald ? 'border-emerald-600 bg-emerald-600 text-white shadow-xs hover:bg-emerald-700'
      : violet ? 'border-rose-200 bg-rose-50 text-rose-900 hover:bg-rose-100'
      : active ? 'border-orange-500 bg-orange-50 text-orange-800 shadow-xs'
      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900'
    }`}
  >
    {I && <I size={14} className="flex-none" />}{children}
  </button>
)

export default function App() {
  const st = useSheetStore()
  const { sheet, commit, setMeta, updatePage, updateBlock, updateCanvasItem } = st
  const pages = sheet.pages || []

  const [activePageId, setActivePageId] = useState(() => pages[0]?.id)
  const [showTeacherAnswers, setShowTeacherAnswers] = useState(false)
  const [printPreview, setPrintPreview] = useState(false)
  const [zoom, setZoom] = useState(0.8)
  const [overflowMap, setOverflowMap] = useState({})
  const [fitting, setFitting] = useState(false)
  const [notice, setNotice] = useState(null)
  const [selectedItems, setSelectedItems] = useState([]) // [{ pageId, targetType, kind, id, subId?, label? }]
  const selected = selectedItems.length > 0 ? selectedItems[selectedItems.length - 1] : null
  const setSelected = useCallback((item, opts = {}) => {
    if (!item) {
      setSelectedItems([])
      return
    }
    const norm = {
      ...item,
      targetType: item.targetType || item.kind || 'block',
      kind: item.kind || item.targetType || 'block',
    }
    if (opts?.additive) {
      setSelectedItems((prev) => {
        const same = (x) =>
          x.pageId === norm.pageId &&
          (x.targetType || x.kind) === norm.targetType &&
          x.id === norm.id &&
          x.subId === norm.subId
        if (prev.some(same)) return prev.filter((x) => !same(x))
        return [...prev, norm]
      })
      return
    }
    setSelectedItems([norm])
  }, [])
  const [exportOpen, setExportOpen] = useState(false)
  const [variantOpen, setVariantOpen] = useState(false)
  const [exporting, setExporting] = useState(false)
  const [exportPageIds, setExportPageIds] = useState(null) // null = Tất cả các trang
  const [drawerOpen, setDrawerOpen] = useState(() => loadDrawerPref().open)
  const [drawerWidth, setDrawerWidth] = useState(() => loadDrawerPref().width)
  const [isResizingDrawer, setIsResizingDrawer] = useState(false)

  const drawerWidthRef = useRef(drawerWidth)
  drawerWidthRef.current = drawerWidth
  const drawerOpenRef = useRef(drawerOpen)
  drawerOpenRef.current = drawerOpen

  const toggleDrawer = useCallback(() => {
    setDrawerOpen((prev) => {
      const next = !prev
      saveDrawerPref(next, drawerWidthRef.current)
      return next
    })
  }, [])

  const openDrawer = useCallback(() => {
    setDrawerOpen(true)
    saveDrawerPref(true, drawerWidthRef.current)
  }, [])

  const startResizeDrawer = useCallback((e) => {
    if (!drawerOpenRef.current) return
    e.preventDefault()
    const startX = e.clientX
    const startW = drawerWidthRef.current
    setIsResizingDrawer(true)
    document.body.style.userSelect = 'none'
    document.body.style.cursor = 'col-resize'

    const onMove = (ev) => {
      const nextW = clampDrawerW(startW + (ev.clientX - startX))
      drawerWidthRef.current = nextW
      setDrawerWidth(nextW)
    }
    const onUp = () => {
      setIsResizingDrawer(false)
      document.body.style.userSelect = ''
      document.body.style.cursor = ''
      saveDrawerPref(drawerOpenRef.current, drawerWidthRef.current)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
  }, [])

  // Phím tắt Ctrl + \ (hoặc Cmd + \) bật/tắt bảng điều khiển bên trái
  useEffect(() => {
    const onToggleKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && (e.code === 'Backslash' || e.key === '\\')) {
        e.preventDefault()
        toggleDrawer()
      }
    }
    window.addEventListener('keydown', onToggleKey)
    return () => window.removeEventListener('keydown', onToggleKey)
  }, [toggleDrawer])

  const overRef = useRef(false)
  const dragId = useRef(null)
  const scroller = useRef(null)
  const zoomWrapRef = useRef(null)
  const zoomRef = useRef(zoom)
  zoomRef.current = zoom
  const pageRefs = useRef({})
  const exportRef = useRef(null)
  const variantRef = useRef(null)

  useEffect(() => {
    if (!variantOpen) return
    const h = (e) => { if (variantRef.current && !variantRef.current.contains(e.target)) setVariantOpen(false) }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [variantOpen])

  const activePage = pages.find((p) => p.id === activePageId) || pages[0]
  const land = sheet.meta.orientation === 'landscape'
  const freeform = sheet.meta.layoutMode === 'freeform'
  const photocopy = !!sheet.meta.photocopy

  useEffect(() => {
    if (!pages.some((p) => p.id === activePageId) && pages[0]) setActivePageId(pages[0].id)
  }, [pages, activePageId])

  useEffect(() => {
    if (!exportOpen) return
    const h = (e) => { if (exportRef.current && !exportRef.current.contains(e.target)) setExportOpen(false) }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [exportOpen])

  const toast = useCallback((text, type = 'info', action = null) => setNotice({ text, type, action }), [])
  useEffect(() => {
    if (!notice) return
    const ms = notice.action ? 5000 : 3000
    const t = setTimeout(() => setNotice(null), ms)
    return () => clearTimeout(t)
  }, [notice])

  const registerPageRef = useCallback((pid, el) => {
    if (el) pageRefs.current[pid] = el
    else delete pageRefs.current[pid]
  }, [])

  const onOverflow = useCallback((pid, val) => {
    setOverflowMap((prev) => {
      if (prev[pid] === val) return prev
      const next = { ...prev, [pid]: val }
      overRef.current = Object.values(next).some(Boolean)
      return next
    })
  }, [])

  const anyOverflow = useMemo(() => Object.values(overflowMap).some(Boolean), [overflowMap])
  useEffect(() => { overRef.current = anyOverflow }, [anyOverflow])

  const fitWidth = useCallback(() => {
    const w = scroller.current?.clientWidth || 900
    setZoom(Math.max(0.5, Math.min(1.25, +((w - 64) / (land ? 1123 : 794)).toFixed(2))))
  }, [land])
  useEffect(() => { fitWidth() }, [fitWidth])

  // Tự động co gọn vừa 1 trang A4 (trong ngưỡng đọc được ≥ 13pt)
  useEffect(() => {
    if (!fitting) return
    const t = setTimeout(() => {
      if (!overRef.current) { setFitting(false); toast('Đã tự động co gọn vừa khít 1 trang A4.', 'ok'); return }
      if (sheet.meta.margin > 5) setMeta({ margin: sheet.meta.margin - 1 }, 'fit')
      else if (sheet.meta.fontPt > 13) setMeta({ fontPt: +(sheet.meta.fontPt - 0.5).toFixed(1) }, 'fit')
      else { setFitting(false); toast('Đã đạt ngưỡng chữ tối thiểu 13pt. Hãy bấm “Đẩy bài dư sang Trang 2” hoặc bớt câu.', 'info') }
    }, 65)
    return () => clearTimeout(t)
  }, [fitting, sheet.meta.margin, sheet.meta.fontPt, setMeta, toast])

  // Chuyển hướng trang A4 Dọc <-> Ngang và tự động kẹp tọa độ (clamp) trong sự kiện onClick (không chạy trong useEffect)
  const setOrientation = useCallback((nextOri) => {
    if (nextOri === sheet.meta.orientation) return
    const newW = nextOri === 'landscape' ? 1123 : 794
    const newH = nextOri === 'landscape' ? 794 : 1123
    const pad = 28
    const safeBottom = 52
    const clampBox = (box) => {
      if (!box) return box
      const w = Math.min(box.w || 200, newW - pad * 2)
      const h = Math.min(box.h || 120, newH - pad - safeBottom)
      const x = Math.max(pad, Math.min(box.x || pad, newW - w - pad))
      const y = Math.max(pad, Math.min(box.y || pad, newH - h - safeBottom))
      return { ...box, x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(h) }
    }
    commit((s) => ({
      ...s,
      meta: { ...s.meta, orientation: nextOri },
      pages: s.pages.map((pg) => ({
        ...pg,
        blocks: pg.blocks.map((b) => (b.box ? { ...b, box: clampBox(b.box) } : b)),
        canvasItems: (pg.canvasItems || []).map((c) => clampBox(c)),
      })),
    }))
  }, [sheet.meta.orientation, commit])

  // Chuyển đổi Auto-Flow <-> Thiết kế tự do (đo tọa độ DOM từng trang + vùng an toàn đáy trang tránh chạm viền lá)
  const toggleLayoutMode = () => {
    if (!freeform) {
      const sheetW = land ? 1123 : 794
      const sheetH = land ? 794 : 1123
      const safeBottom = 52
      commit((s) => ({
        ...s,
        meta: { ...s.meta, layoutMode: 'freeform' },
        pages: s.pages.map((pg) => {
          const sheetEl = pageRefs.current[pg.id]
          const sRect = sheetEl?.getBoundingClientRect()
          return {
            ...pg,
            blocks: pg.blocks.map((b, i) => {
              if (b.box) return b
              const el = sheetEl?.querySelector(`[data-block-id="${b.id}"]`)
              if (el && sRect) {
                const r = el.getBoundingClientRect()
                const h = Math.round(r.height / zoom)
                const rawY = Math.round((r.top - sRect.top) / zoom)
                const maxY = Math.max(64, sheetH - safeBottom - h)
                return {
                  ...b,
                  box: {
                    x: Math.max(24, Math.round((r.left - sRect.left) / zoom)),
                    y: Math.max(40, Math.min(rawY, maxY)),
                    w: Math.min(sheetW - 48, Math.round(r.width / zoom)),
                    h,
                    rotate: 0, z: 12 + i, locked: false,
                  },
                }
              }
              const estH = 150
              const maxY = Math.max(64, sheetH - safeBottom - estH)
              return { ...b, box: { x: 56, y: Math.min(maxY, 185 + i * 168), w: sheetW - 112, h: estH, rotate: 0, z: 12 + i, locked: false } }
            }),
          }
        }),
      }))
      toast('Đã bật chế độ Thiết kế tự do: kéo, đổi cỡ 8 điểm, khóa vị trí & căn lề thông minh.', 'ok')
    } else {
      setMeta({ layoutMode: 'auto' })
      toast('Đã chuyển về chế độ Tự động xếp gọn (không đè chữ).', 'info')
    }
  }

  const onAdd = useCallback((type, targetPid) => {
    const pid = targetPid || activePage?.id
    if (!pid) return
    const nb = newBlockOfType(type, sheet.meta)
    nb.source = 'elements'
    if (sheet.meta.layoutMode === 'freeform') {
      nb.box = { x: 64, y: 220, w: (land ? 1123 : 794) - 128, h: 165, rotate: 0, z: 30, locked: false }
    }
    updatePage(pid, (p) => ({ ...p, blocks: [...p.blocks, nb] }))
    setSelected({ id: nb.id, kind: 'block', targetType: 'block', pageId: pid })
  }, [activePage?.id, sheet.meta, land, updatePage, setSelected])

  const onAddCanvas = useCallback((spec) => {
    const pid = activePage?.id
    if (!pid) return
    const item = {
      id: uid(),
      source: 'elements',
      x: Math.round((land ? 1123 : 794) / 2 - (spec.w || 120) / 2),
      y: 260,
      w: spec.w || 120,
      h: spec.h || 80,
      rotate: 0,
      z: 30 + (activePage?.canvasItems?.length || 0),
      locked: false,
      style: spec.style || {},
      ...spec,
    }
    updatePage(pid, (p) => ({ ...p, canvasItems: [...(p.canvasItems || []), item] }))
    setSelected({ id: item.id, kind: 'canvas', targetType: 'canvas', pageId: pid })
  }, [activePage, land, updatePage, setSelected])

  const onUpdateBlockBox = useCallback((pid, id, patch, key) => {
    const { _scaledFontSize, ...boxPatch } = patch || {}
    updateBlock(
      pid,
      id,
      (b) => ({
        ...b,
        box: { ...(b.box || { x: 56, y: 200, w: 680, h: 160, rotate: 0, z: 12 }), ...boxPatch },
        ...(_scaledFontSize != null ? { style: { ...(b.style || {}), fontSize: _scaledFontSize } } : {}),
      }),
      key,
    )
  }, [updateBlock])

  // Tổng hợp dữ liệu động cho "Trang Đáp án GV" trực tiếp từ toàn bộ các trang phiếu học sinh (không bao giờ lệch dữ liệu)
  const resolvedPages = useMemo(() => {
    const studentPages = pages.filter((p) => !p.forceAnswer && !p.isAnswerSheet)
    const derivedBlocks = studentPages.flatMap((sp) =>
      (sp.blocks || [])
        .filter((b) => !['selfeval', 'praise', 'footer'].includes(b.type) && !b.hidden)
        .map((b) => ({
          ...b,
          id: `ans_${sp.id}_${b.id}`,
          _srcPageId: sp.id,
          _srcBlockId: b.id,
        })),
    )
    return pages.map((pg) =>
      pg.forceAnswer || pg.isAnswerSheet
        ? { ...pg, isAnswerSheet: true, blocks: derivedBlocks }
        : pg,
    )
  }, [pages])

  // Bản đồ đánh số thứ tự bài tập xuyên trang (Trang 1 → Trang 2 nối tiếp; Phiếu độc lập reset về 1; Đáp án GV đồng bộ 100%)
  const blockNumberMap = useMemo(() => computeBlockNumberMap(resolvedPages), [resolvedPages])

  const selectedObj = useMemo(() => {
    if (!selected) return null
    const tt = selected.targetType || selected.kind
    const pg = resolvedPages.find((p) => p.id === selected.pageId)
    if (!pg) return null
    if (tt === 'block') {
      const b = pg.blocks.find((x) => x.id === selected.id)
      return b ? { id: b.id, kind: 'block', targetType: 'block', style: b.style || {}, locked: !!b.box?.locked, raw: b, pageId: pg.id } : null
    }
    if (tt === 'canvas') {
      const c = (pg.canvasItems || []).find((x) => x.id === selected.id)
      return c ? { id: c.id, kind: c.kind, targetType: 'canvas', shape: c.shape, style: c.style || {}, locked: !!c.locked, raw: c, pageId: pg.id } : null
    }
    return {
      id: selected.id,
      subId: selected.subId,
      kind: tt,
      targetType: tt,
      label: selected.label || 'Chi tiết phiếu',
      style: {},
      locked: false,
      pageId: pg.id,
    }
  }, [selected, resolvedPages])

  const handleToolbarStyle = (patch) => {
    if (!selectedObj) return
    if (selected.kind === 'block') {
      updateBlock(selected.pageId, selected.id, (b) => ({ ...b, style: { ...(b.style || {}), ...patch } }), 'style')
    } else {
      updateCanvasItem(selected.pageId, selected.id, (c) => ({ ...c, style: { ...(c.style || {}), ...patch } }), 'style')
    }
  }

  const handleLayerTarget = useCallback((target, delta) => {
    if (!target) return
    if (target.kind === 'block') {
      const pg = pages.find((p) => p.id === target.pageId)
      const b = pg?.blocks.find((x) => x.id === target.id)
      onUpdateBlockBox(target.pageId, target.id, { z: Math.max(1, (b?.box?.z ?? 20) + delta) })
    } else {
      updateCanvasItem(target.pageId, target.id, (c) => ({ ...c, z: Math.max(20, (c.z ?? 30) + delta) }))
    }
  }, [pages, onUpdateBlockBox, updateCanvasItem])

  const handleDuplicateTarget = useCallback((target) => {
    if (!target) return
    const pg = pages.find((p) => p.id === target.pageId)
    if (!pg) return
    if (target.kind === 'block') {
      const idx = pg.blocks.findIndex((b) => b.id === target.id)
      if (idx < 0) return
      const copy = JSON.parse(JSON.stringify(pg.blocks[idx]))
      copy.id = uid()
      if (copy.box) { copy.box.x += 20; copy.box.y += 20; copy.box.z = (copy.box.z || 20) + 1 }
      updatePage(pg.id, (p) => ({ ...p, blocks: [...p.blocks.slice(0, idx + 1), copy, ...p.blocks.slice(idx + 1)] }))
      setSelected({ id: copy.id, kind: 'block', targetType: 'block', pageId: pg.id })
    } else {
      const orig = (pg.canvasItems || []).find((c) => c.id === target.id)
      if (!orig) return
      const copy = { ...JSON.parse(JSON.stringify(orig)), id: uid(), x: orig.x + 20, y: orig.y + 20, z: Math.max(20, (orig.z || 30) + 1) }
      updatePage(pg.id, (p) => ({ ...p, canvasItems: [...(p.canvasItems || []), copy] }))
      setSelected({ id: copy.id, kind: 'canvas', targetType: 'canvas', pageId: pg.id })
    }
  }, [pages, updatePage, setSelected])

  const handleToolbarLayer = (delta) => {
    if (!selectedObj) return
    handleLayerTarget(selected, delta)
  }

  const handleDuplicateSelected = useCallback(() => {
    if (!selected) return
    handleDuplicateTarget(selected)
  }, [selected, handleDuplicateTarget])

  const unlockTargets = useCallback((items) => {
    if (!items?.length) return
    commit((s) => ({
      ...s,
      pages: s.pages.map((p) => {
        const bIds = new Set(items.filter((x) => x.kind === 'block' && x.pageId === p.id).map((x) => x.id))
        const cIds = new Set(items.filter((x) => x.kind === 'canvas' && x.pageId === p.id).map((x) => x.id))
        if (!bIds.size && !cIds.size) return p
        return {
          ...p,
          blocks: bIds.size ? p.blocks.map((b) => (bIds.has(b.id) ? { ...b, box: { ...(b.box || {}), locked: false } } : b)) : p.blocks,
          canvasItems: cIds.size ? (p.canvasItems || []).map((c) => (cIds.has(c.id) ? { ...c, locked: false } : c)) : p.canvasItems,
        }
      }),
    }))
    setNotice(null)
  }, [commit])

  // Hàm xóa chuẩn dùng chung cho MỌI chi tiết trên tờ A4 (nút thùng rác + phím Delete/Backspace + multi-select)
  const deleteTargets = useCallback((targets) => {
    if (!targets?.length) return
    const deletableBlocks = new Map() // pageId -> Set<blockId>
    const deletableCanvas = new Map() // pageId -> Set<canvasId>
    const pageHideHeader = new Set() // pageId
    const pageHiddenParts = new Map() // pageId -> Set<partKey>
    const blockHiddenParts = new Map() // `${pageId}::${blockId}` -> Set<partKey>
    const blockSubItems = new Map() // `${pageId}::${blockId}` -> Set<number>
    const lockedItems = []
    let deleteCount = 0

    const addMapSet = (map, key, val) => {
      if (!map.has(key)) map.set(key, new Set())
      map.get(key).add(val)
    }

    targets.forEach((item) => {
      const pg = resolvedPages.find((p) => p.id === item.pageId)
      if (!pg) return
      const tt = item.targetType || item.kind

      if (tt === 'block') {
        const b = (pg.blocks || []).find((x) => x.id === item.id)
        if (!b) return
        const targetPid = b._srcPageId || pg.id
        const targetBid = b._srcBlockId || b.id
        if (b.box?.locked) { lockedItems.push({ kind: 'block', pageId: targetPid, id: targetBid }); return }
        addMapSet(deletableBlocks, targetPid, targetBid)
        deleteCount += 1
      } else if (tt === 'canvas') {
        const c = (pg.canvasItems || []).find((x) => x.id === item.id)
        if (!c) return
        if (c.locked) { lockedItems.push({ kind: 'canvas', pageId: pg.id, id: c.id }); return }
        addMapSet(deletableCanvas, pg.id, c.id)
        deleteCount += 1
      } else if (tt === 'header') {
        pageHideHeader.add(pg.id)
        deleteCount += 1
      } else if (tt === 'headerPart') {
        addMapSet(pageHiddenParts, pg.id, `header_${item.id}`)
        deleteCount += 1
      } else if (tt === 'corner') {
        addMapSet(pageHiddenParts, pg.id, `corner_${item.id}`)
        deleteCount += 1
      } else if (tt === 'frameBorder') {
        addMapSet(pageHiddenParts, pg.id, 'frameBorder')
        deleteCount += 1
      } else if (tt === 'bgLayer') {
        addMapSet(pageHiddenParts, pg.id, 'bgLayer')
        deleteCount += 1
      } else if (tt === 'blockPart') {
        const b = (pg.blocks || []).find((x) => x.id === item.id)
        if (!b) return
        const targetPid = b._srcPageId || pg.id
        const targetBid = b._srcBlockId || b.id
        if (b.box?.locked) { lockedItems.push({ kind: 'block', pageId: targetPid, id: targetBid }); return }
        addMapSet(blockHiddenParts, `${targetPid}::${targetBid}`, String(item.subId))
        deleteCount += 1
      } else if (tt === 'subItem') {
        const b = (pg.blocks || []).find((x) => x.id === item.id)
        if (!b) return
        const targetPid = b._srcPageId || pg.id
        const targetBid = b._srcBlockId || b.id
        if (b.box?.locked) { lockedItems.push({ kind: 'block', pageId: targetPid, id: targetBid }); return }
        addMapSet(blockSubItems, `${targetPid}::${targetBid}`, Number(item.subId))
        deleteCount += 1
      }
    })

    const notifyLocked = () => {
      if (lockedItems.length > 0) {
        toast('Thành phần đang bị khóa, hãy mở khóa trước khi xóa', 'info', {
          label: 'Mở khóa ngay',
          onClick: () => unlockTargets(lockedItems),
        })
      }
    }

    if (deleteCount === 0) {
      notifyLocked()
      return
    }

    commit((s) => ({
      ...s,
      pages: s.pages.map((p) => {
        const delB = deletableBlocks.get(p.id)
        const delC = deletableCanvas.get(p.id)
        const hideHdr = pageHideHeader.has(p.id)
        const pParts = pageHiddenParts.get(p.id)

        let nextBlocks = delB ? p.blocks.filter((b) => !delB.has(b.id)) : p.blocks
        let blocksChanged = Boolean(delB)

        // Cập nhật xóa từng chi tiết con / ý lẻ bên trong khối bài tập
        nextBlocks = nextBlocks.reduce((acc, b) => {
          const key = `${p.id}::${b.id}`
          const bParts = blockHiddenParts.get(key)
          const subIdxSet = blockSubItems.get(key)
          if (!bParts && !subIdxSet) {
            acc.push(b)
            return acc
          }
          blocksChanged = true
          let nb = { ...b }

          if (bParts) {
            const hp = { ...(nb.hiddenParts || {}) }
            let showEval = nb.showEval !== false
            let showPraise = nb.showPraise !== false
            bParts.forEach((pk) => {
              if (nb.type === 'footer' && pk === 'evalCard') showEval = false
              else if (nb.type === 'footer' && pk === 'praiseCard') showPraise = false
              else hp[pk] = true
            })
            if (nb.type === 'footer') {
              if (!showEval && !showPraise) return acc // Đã xóa cả 2 khung chân trang -> xóa luôn khối footer
              nb = { ...nb, showEval, showPraise, hiddenParts: hp }
            } else {
              nb = { ...nb, hiddenParts: hp }
            }
          }

          if (subIdxSet && subIdxSet.size > 0) {
            if (nb.type === 'match') {
              const oldLeft = nb.left || []
              const oldRight = nb.right || []
              const nextLeft = oldLeft.filter((_, i) => !subIdxSet.has(i))
              const nextRight = oldRight.filter((_, i) => !subIdxSet.has(i))
              if (nextLeft.length === 0 || nextRight.length === 0) return acc
              const indexRemap = new Map()
              let nr = 0
              oldRight.forEach((_, i) => { if (!subIdxSet.has(i)) indexRemap.set(i, nr++) })
              const nextMap = []
              oldLeft.forEach((_, i) => {
                if (subIdxSet.has(i)) return
                const oldTarget = nb.map?.[i] ?? i
                nextMap.push(indexRemap.has(oldTarget) ? indexRemap.get(oldTarget) : Math.min(nextMap.length, nextRight.length - 1))
              })
              nb = { ...nb, left: nextLeft, right: nextRight, map: nextMap }
            } else if (nb.type === 'chain') {
              const nextSteps = (nb.steps || []).filter((_, i) => !subIdxSet.has(i))
              nb = { ...nb, steps: nextSteps }
            } else if (nb.type === 'mcq') {
              const oldOpts = nb.options || []
              const nextOpts = oldOpts.filter((_, i) => !subIdxSet.has(i))
              if (nextOpts.length === 0) return acc
              let nextCorrect = nb.correct ?? 0
              if (subIdxSet.has(nextCorrect)) nextCorrect = 0
              else {
                let shift = 0
                subIdxSet.forEach((idx) => { if (idx < nextCorrect) shift += 1 })
                nextCorrect = Math.max(0, Math.min(nextOpts.length - 1, nextCorrect - shift))
              }
              nb = { ...nb, options: nextOpts, correct: nextCorrect }
            } else if (nb.type === 'maze') {
              const nextCells = (nb.cells || []).map((val, i) => (subIdxSet.has(i) ? '' : val))
              const nextPath = (nb.path || []).filter((i) => !subIdxSet.has(i))
              nb = { ...nb, cells: nextCells, path: nextPath }
            } else if (nb.type === 'mathHouse' && Array.isArray(nb.houses)) {
              const next = nb.houses.filter((_, i) => !subIdxSet.has(i))
              if (next.length === 0) return acc
              nb = { ...nb, houses: next }
            } else if (nb.type === 'mathFlower' && Array.isArray(nb.petals)) {
              const next = nb.petals.filter((_, i) => !subIdxSet.has(i))
              if (next.length === 0) return acc
              nb = { ...nb, petals: next }
            } else if (nb.type === 'addPyramid' && Array.isArray(nb.pyramids)) {
              const next = nb.pyramids.filter((_, i) => !subIdxSet.has(i))
              if (next.length === 0) return acc
              nb = { ...nb, pyramids: next }
            } else if (nb.type === 'pictoChart' && Array.isArray(nb.cols)) {
              const next = nb.cols.filter((_, i) => !subIdxSet.has(i))
              if (next.length === 0) return acc
              nb = { ...nb, cols: next }
            } else if (nb.type === 'probabilityBox' && Array.isArray(nb.statements)) {
              const next = nb.statements.filter((_, i) => !subIdxSet.has(i))
              if (next.length === 0) return acc
              nb = { ...nb, statements: next }
            } else if (Array.isArray(nb.items)) {
              const nextItems = nb.items.filter((_, i) => !subIdxSet.has(i))
              if (nextItems.length === 0) return acc
              nb = { ...nb, items: nextItems }
            }
          }

          acc.push(nb)
          return acc
        }, [])

        if (!blocksChanged && !delC && !hideHdr && !pParts) return p

        const nextHiddenParts = pParts
          ? { ...(p.hiddenParts || {}), ...Object.fromEntries([...pParts].map((k) => [k, true])) }
          : p.hiddenParts

        return {
          ...p,
          showHeader: hideHdr ? false : p.showHeader,
          hiddenParts: nextHiddenParts,
          blocks: delC ? nextBlocks.filter((b) => !delC.has(b.id)) : nextBlocks,
          canvasItems: (delC || delB)
            ? (p.canvasItems || []).filter((c) => !(delC?.has(c.id) || delB?.has(c.id)))
            : p.canvasItems,
        }
      }),
    }))
    setSelectedItems([])
    notifyLocked()
  }, [resolvedPages, commit, toast, unlockTargets])

  const handleDeleteSelected = useCallback(() => {
    deleteTargets(selectedItems)
  }, [deleteTargets, selectedItems])

  const handleToggleLock = () => {
    if (!selectedObj) return
    if (selected.kind === 'block') onUpdateBlockBox(selected.pageId, selected.id, { locked: !selectedObj.locked })
    else updateCanvasItem(selected.pageId, selected.id, (c) => ({ ...c, locked: !c.locked }))
  }

  const handlePrintPdf = useCallback(() => {
    setExportOpen(false)
    setSelected(null)
    const sheets = Array.from(document.querySelectorAll('.sheet'))
    sheets.forEach((el) => el.classList.add('export-clean'))
    const cleanup = () => {
      sheets.forEach((el) => el.classList.remove('export-clean'))
      window.removeEventListener('afterprint', cleanup)
    }
    window.addEventListener('afterprint', cleanup)
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        window.print()
        setTimeout(cleanup, 1500)
      })
    })
  }, [setSelected])

  // Phím tắt Canva (Undo/Redo, Ctrl+P in PDF, Nhân bản, Xóa bằng Delete/Backspace, Esc, Di chuyển mũi tên)
  useEffect(() => {
    const h = (e) => {
      const typing = isEditableElement(e.target) || isEditableElement(document.activeElement)
      if (e.key === 'Escape') {
        if (typing) {
          if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
          return
        }
        setPrintPreview(false)
        setSelectedItems([])
        setExportOpen(false)
        setVariantOpen(false)
        return
      }
      const mod = e.ctrlKey || e.metaKey
      if (mod && e.key.toLowerCase() === 'p') { e.preventDefault(); handlePrintPdf(); return }
      if (typing || hasOpenModal()) return

      if (mod && e.key.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? st.redo() : st.undo(); return }
      if (mod && e.key.toLowerCase() === 'y') { e.preventDefault(); st.redo(); return }
      if (mod && e.key.toLowerCase() === 'd' && selected) { e.preventDefault(); handleDuplicateSelected(); return }
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedItems.length > 0) {
        e.preventDefault()
        handleDeleteSelected()
        return
      }
      if (selected && ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        if (selected.kind === 'block' && !freeform) return
        if (selectedObj?.locked) return
        e.preventDefault()
        const step = e.shiftKey ? 10 : 1
        const dx = e.key === 'ArrowLeft' ? -step : e.key === 'ArrowRight' ? step : 0
        const dy = e.key === 'ArrowUp' ? -step : e.key === 'ArrowDown' ? step : 0
        if (selected.kind === 'canvas') {
          updateCanvasItem(selected.pageId, selected.id, (c) => ({ ...c, x: c.x + dx, y: c.y + dy }), 'nudge')
        } else if (selectedObj?.raw) {
          onUpdateBlockBox(selected.pageId, selected.id, { x: (selectedObj.raw.box?.x || 56) + dx, y: (selectedObj.raw.box?.y || 200) + dy }, 'nudge')
        }
      }
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [st, selected, selectedItems, selectedObj, freeform, handlePrintPdf, handleDuplicateSelected, handleDeleteSelected, updateCanvasItem, onUpdateBlockBox])

  /* ---------- Chọn trang & Xuất file đa định dạng (PDF / Word .docx / PNG Zalo) ---------- */
  const selectedExportPages = useMemo(() => {
    if (!exportPageIds) return resolvedPages
    const valid = resolvedPages.filter((p) => exportPageIds.includes(p.id))
    return valid.length > 0 ? valid : resolvedPages
  }, [exportPageIds, resolvedPages])

  const selectedExportIdSet = useMemo(
    () => new Set(selectedExportPages.map((p) => p.id)),
    [selectedExportPages],
  )
  const isAllExportSelected = selectedExportPages.length === resolvedPages.length
  const lastPrintPageId = selectedExportPages[selectedExportPages.length - 1]?.id

  const toggleExportPage = useCallback((pid) => {
    setExportPageIds((prev) => {
      const currentIds = prev ? resolvedPages.filter((p) => prev.includes(p.id)).map((p) => p.id) : resolvedPages.map((p) => p.id)
      const exists = currentIds.includes(pid)
      if (exists) {
        if (currentIds.length <= 1) return currentIds // Luôn giữ ít nhất 1 trang được chọn
        return currentIds.filter((id) => id !== pid)
      }
      const next = resolvedPages.filter((p) => currentIds.includes(p.id) || p.id === pid).map((p) => p.id)
      return next.length === resolvedPages.length ? null : next
    })
  }, [resolvedPages])

  // Tự động bật chế độ xuất sạch khi in (kể cả khi người dùng bấm Ctrl+P trực tiếp)
  useEffect(() => {
    const onBeforePrint = () => {
      setSelected(null)
      document.querySelectorAll('.sheet').forEach((el) => el.classList.add('export-clean'))
    }
    const onAfterPrint = () => {
      document.querySelectorAll('.sheet').forEach((el) => el.classList.remove('export-clean'))
    }
    window.addEventListener('beforeprint', onBeforePrint)
    window.addEventListener('afterprint', onAfterPrint)
    return () => {
      window.removeEventListener('beforeprint', onBeforePrint)
      window.removeEventListener('afterprint', onAfterPrint)
    }
  }, [setSelected])

  const handleExportJson = useCallback(() => {
    try {
      const payload = {
        app: 'phieu-toan-1-kntt',
        version: 3,
        exportedAt: new Date().toISOString(),
        sheet,
      }
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `phieu-toan-1-bai-${sheet.meta.lessonNo}-${sheet.meta.goal || 'lt'}.json`
      a.click()
      setTimeout(() => URL.revokeObjectURL(url), 1000)
      toast('Đã xuất file dự án .json thành công!', 'ok')
    } catch (err) {
      toast(`Không thể xuất file .json: ${err.message}`, 'error')
    }
  }, [sheet, toast])

  const handleImportJson = useCallback((file) => {
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''))
        st.importSheet(parsed)
        setSelected(null)
        toast(`Đã mở file dự án "${file.name}" thành công!`, 'ok')
      } catch (err) {
        toast(`File .json không hợp lệ: ${err.message}`, 'error')
      }
    }
    reader.readAsText(file, 'utf-8')
  }, [st, setSelected, toast])

  const handleExportPng = async () => {
    setExportOpen(false)
    setSelected(null)
    setExporting(true)
    try {
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      const { exportPagesToPng } = await import('./lib/exportEngine')
      const items = selectedExportPages
        .map((p) => ({
          el: pageRefs.current[p.id],
          pageNo: resolvedPages.findIndex((x) => x.id === p.id) + 1,
        }))
        .filter((item) => Boolean(item.el))
      await exportPagesToPng(items, sheet.meta.lessonNo)
      toast(`Đã xuất ${items.length} ảnh PNG siêu nét (3x) cho các trang đã chọn!`, 'ok')
    } catch (err) {
      toast(`Lỗi xuất ảnh PNG: ${err.message}`, 'error')
    } finally {
      setExporting(false)
    }
  }

  const makePageCtx = (pg) => {
    const pid = pg.id
    const resolveTarget = (bid) => {
      const found = (pg.blocks || []).find((b) => b.id === bid)
      if (found?._srcPageId && found?._srcBlockId) {
        return { targetPid: found._srcPageId, targetBid: found._srcBlockId }
      }
      return { targetPid: pid, targetBid: bid }
    }
    return {
      show: showTeacherAnswers || !!pg.forceAnswer || !!pg.isAnswerSheet,
      ub: (bid, fn, key) => {
        const { targetPid, targetBid } = resolveTarget(bid)
        updateBlock(targetPid, targetBid, fn, key)
      },
      dragId,
      move: (bid, d) => {
        const { targetPid, targetBid } = resolveTarget(bid)
        updatePage(targetPid, (p) => { const i = p.blocks.findIndex((b) => b.id === targetBid); const j = i + d; return j < 0 || j >= p.blocks.length ? p : { ...p, blocks: move(p.blocks, i, j) } })
      },
      reorder: (from, to) => {
        const { targetPid, targetBid: fromBid } = resolveTarget(from)
        const { targetBid: toBid } = resolveTarget(to)
        updatePage(targetPid, (p) => { const i = p.blocks.findIndex((b) => b.id === fromBid); const j = p.blocks.findIndex((b) => b.id === toBid); return i < 0 || j < 0 || i === j ? p : { ...p, blocks: move(p.blocks, i, j) } })
      },
      dup: (bid) => {
        const { targetPid, targetBid } = resolveTarget(bid)
        updatePage(targetPid, (p) => { const i = p.blocks.findIndex((b) => b.id === targetBid); if (i < 0) return p; const c = { ...JSON.parse(JSON.stringify(p.blocks[i])), id: uid() }; return { ...p, blocks: [...p.blocks.slice(0, i + 1), c, ...p.blocks.slice(i + 1)] } })
      },
      del: (bid) => {
        deleteTargets([{ id: bid, kind: 'block', pageId: pid }])
      },
      addItem: (bid) => {
        const { targetPid, targetBid } = resolveTarget(bid)
        updateBlock(targetPid, targetBid, (b) => {
          if (b.type === 'match') {
            const left = b.left || []
            const right = b.right || []
            const l = left[left.length - 1] || { icon: 'cat', label: '5 + 5' }
            const r = right[right.length - 1] || { icon: 'fish', label: '10' }
            return { ...b, left: [...left, { ...l }], right: [...right, { ...r }], map: [...(b.map || []), left.length] }
          }
          if (b.type === 'chain') return { ...b, steps: [...(b.steps || []), { op: '+ 5' }] }
          const items = Array.isArray(b.items) ? b.items : []
          return { ...b, items: [...items, cloneItemBumped(items[items.length - 1])] }
        })
      },
      removeItem: (bid) => {
        const { targetPid, targetBid } = resolveTarget(bid)
        updateBlock(targetPid, targetBid, (b) => {
          if (b.type === 'match') {
            const left = b.left || []
            const right = b.right || []
            if (left.length <= 1) return b
            const n = left.length - 1
            return { ...b, left: left.slice(0, n), right: right.slice(0, n), map: left.slice(0, n).map((_, i) => (b.map?.[i] < n ? b.map[i] : i)) }
          }
          if (b.type === 'chain') return (b.steps || []).length <= 1 ? b : { ...b, steps: b.steps.slice(0, -1) }
          const items = Array.isArray(b.items) ? b.items : []
          return items.length <= 1 ? b : { ...b, items: items.slice(0, -1) }
        })
      },
    }
  }

  const words = (activePage?.blocks || []).filter((b) => b.type === 'word')
  const globalLines = {
    value: words[0]?.lines ?? 4,
    set: (v) => commit((s) => ({ ...s, pages: s.pages.map((p) => ({ ...p, blocks: p.blocks.map((b) => (b.type === 'word' ? { ...b, lines: v } : b)) })) }), 'gl'),
  }
  const tpl = {
    list: st.templates,
    save: st.saveTemplate,
    rename: st.renameTemplate,
    duplicate: st.duplicateTemplate,
    load: st.loadTemplate,
    remove: st.deleteTemplate,
  }

  const handleMakeAB = () => {
    setVariantOpen(false)
    const abPages = buildABVariants(sheet, activePage)
    commit((s) => ({ ...s, pages: abPages }))
    setActivePageId(abPages[0].id)
    toast('Đã tạo bộ Phiếu Mã đề A & Mã đề B (2 trang liên tiếp, tự tính lại 100% đáp án)!', 'ok')
  }

  const handleMake3Levels = () => {
    setVariantOpen(false)
    const lvPages = buildThreeLevelDifferentiation(sheet, activePage)
    commit((s) => ({ ...s, pages: lvPages }))
    setActivePageId(lvPages[0].id)
    toast('Đã xuất bộ 3 trang phân hóa: Mức 1 (Hỗ trợ có gợi ý) – Mức 2 (Chuẩn SGK) – Mức 3 (Nâng cao)!', 'ok')
  }

  return (
    <div className="app-shell flex h-full flex-col lg:flex-row">
      <style>{`@page{size:A4 ${land ? 'landscape' : 'portrait'};margin:0 !important}@media print{html,body,#root,.app-shell,main,.preview-scroll,.zoom-wrap,.page-wrapper,.paper-shell,.sheet{width:${land ? '297mm' : '210mm'} !important;}}`}</style>

      {/* Cột trái kiểu Studio: Thanh icon cố định + Ngăn kéo thu gọn & kéo giãn mượt mà */}
      <aside
        data-html2canvas-ignore="true"
        className="no-print print:hidden relative z-30 flex-none border-r border-slate-200 bg-white lg:h-full"
        aria-label="Bảng công cụ Studio"
      >
        <ErrorBoundary zone="Thanh công cụ bên trái" compact>
          <ControlPanel
            sheet={sheet}
            setMeta={setMeta}
            setOrientation={setOrientation}
            selectLesson={st.selectLesson}
            onAdd={onAdd}
            onAddCanvas={onAddCanvas}
            tpl={tpl}
            globalLines={globalLines}
            onExportJson={handleExportJson}
            onImportJson={handleImportJson}
            drawerOpen={drawerOpen}
            drawerWidth={drawerWidth}
            isResizing={isResizingDrawer}
            onToggleDrawer={toggleDrawer}
            onOpenDrawer={openDrawer}
          />
        </ErrorBoundary>

        {/* Thanh kéo điều chỉnh độ rộng mép phải (280px – 440px) */}
        {drawerOpen && (
          <div
            role="separator"
            aria-orientation="vertical"
            aria-label="Kéo để chỉnh độ rộng bảng điều khiển"
            title="Kéo để thay đổi độ rộng bảng điều khiển (280px – 440px)"
            onPointerDown={startResizeDrawer}
            className={`hidden lg:block absolute right-0 top-0 bottom-0 z-30 w-1.5 cursor-col-resize transition-colors ${
              isResizingDrawer ? 'bg-orange-500/80' : 'bg-transparent hover:bg-orange-400/50'
            }`}
          />
        )}

        {/* Nút tai thỏ gạt đóng/mở nằm chính giữa mép phải */}
        <button
          type="button"
          onClick={toggleDrawer}
          aria-expanded={drawerOpen}
          aria-label={drawerOpen ? 'Thu gọn bảng điều khiển' : 'Mở bảng điều khiển'}
          title={drawerOpen ? 'Thu gọn bảng điều khiển (Ctrl+\\)' : 'Mở bảng điều khiển (Ctrl+\\)'}
          className="hidden lg:flex absolute -right-[16px] top-1/2 z-40 h-12 w-[16px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-r-lg border border-l-0 border-slate-200 bg-white text-slate-400 shadow-sm transition-colors hover:border-orange-300 hover:bg-orange-50 hover:text-orange-700"
        >
          {drawerOpen ? <ChevronLeft size={13} /> : <ChevronRight size={13} />}
        </button>
      </aside>

      <main className={`relative flex min-h-0 min-w-0 flex-1 flex-col overflow-x-clip ${land ? 'land' : ''}`}>
        {/* Thanh Header Studio tinh gọn — tối ưu không tràn ngang ở 1280px, nền kính mờ chuẩn Canva */}
        <header data-html2canvas-ignore="true" className="app-toolbar no-print print:hidden relative z-50 flex h-14 flex-none flex-nowrap items-center justify-between gap-1.5 xl:gap-2 border-b border-slate-200/90 bg-white/90 px-2.5 xl:px-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] backdrop-blur-md">
          {/* Cụm 1: Logo + Undo/Redo & Trộn đề */}
          <div className="flex min-w-0 flex-none items-center gap-1.5 xl:gap-2">
            <div className="hidden sm:flex items-center gap-1.5 pr-0.5">
              <span className="flex h-8 w-8 flex-none items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 font-head text-sm font-extrabold text-white shadow-xs" title="Toán 1 KNTT · Studio Phiếu Học Tập">
                T1
              </span>
              <div className="hidden 2xl:block leading-tight">
                <div className="text-xs font-extrabold tracking-tight text-slate-900">Toán 1 KNTT</div>
                <div className="text-[10px] font-semibold text-orange-600/85">Studio Phiếu Học Tập</div>
              </div>
            </div>
            <span className="hidden sm:block h-5 w-px bg-slate-200" />
            <div role="group" aria-label="Hoàn tác và làm lại" className="inline-flex h-8 xl:h-9 items-center rounded-xl border border-slate-200 bg-slate-50/90 p-0.5">
              <button type="button" onClick={st.undo} disabled={!st.canUndo} aria-label="Hoàn tác" title="Hoàn tác (Ctrl+Z)"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-white hover:shadow-xs disabled:cursor-default disabled:opacity-35"><Undo2 size={14} /></button>
              <button type="button" onClick={st.redo} disabled={!st.canRedo} aria-label="Làm lại" title="Làm lại (Ctrl+Y)"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-white hover:shadow-xs disabled:cursor-default disabled:opacity-35"><Redo2 size={14} /></button>
            </div>

            <div ref={variantRef} className="relative">
              <Btn
                icon={Layers}
                active={variantOpen}
                onClick={() => { setVariantOpen((o) => !o); setExportOpen(false) }}
                title="Sinh đề mới, khôi phục bản gốc SGK, trộn đề A/B hoặc phân hóa 3 mức độ"
              >
                <span className="whitespace-nowrap hidden xl:inline">Đề &amp; Trộn đề</span>
                <span className="whitespace-nowrap xl:hidden">Trộn đề</span>
                <ChevronDown size={13} />
              </Btn>
              {variantOpen && (
                <div className="absolute left-0 top-full z-50 mt-1.5 w-72 rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl">
                  <button
                    type="button"
                    onClick={() => {
                      setVariantOpen(false)
                      st.freshSeed()
                      const curLesson = lessonByNo(sheet.meta.lessonNo)
                      toast(`Đã tạo bộ số liệu mới cho ${lessonLabel(curLesson)}!`, 'ok')
                    }}
                    className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-bold text-slate-800 hover:bg-amber-50"
                  >
                    <Shuffle size={15} className="flex-none text-amber-600" />
                    <span>Sinh đề số liệu mới</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => { setVariantOpen(false); if (window.confirm('Khôi phục phiếu về bản gốc SGK? (Có thể Hoàn tác)')) st.restore() }}
                    className="mb-1.5 flex w-full cursor-pointer items-center gap-2.5 rounded-xl border-b border-slate-100 px-2.5 py-2 text-left text-xs font-bold text-slate-700 hover:bg-slate-50"
                  >
                    <RotateCcw size={15} className="flex-none text-slate-500" />
                    <span>Khôi phục bản gốc SGK</span>
                  </button>
                  <button type="button" onClick={handleMakeAB} className="flex w-full cursor-pointer items-start gap-2.5 rounded-xl p-2 text-left hover:bg-amber-50">
                    <span className="flex h-7 w-7 flex-none items-center justify-center rounded-lg bg-amber-100 font-head text-xs font-extrabold text-amber-800">A/B</span>
                    <div>
                      <div className="text-xs font-extrabold text-slate-900">Tạo Phiếu A &amp; Phiếu B</div>
                      <div className="text-[11px] font-semibold text-slate-500">Chống chép bài, tự tính lại 100% đáp án</div>
                    </div>
                  </button>
                  <button type="button" onClick={handleMake3Levels} className="flex w-full cursor-pointer items-start gap-2.5 rounded-xl p-2 text-left hover:bg-violet-50">
                    <span className="flex h-7 w-7 flex-none items-center justify-center rounded-lg bg-violet-100 font-head text-xs font-extrabold text-violet-800">3M</span>
                    <div>
                      <div className="text-xs font-extrabold text-slate-900">Phân hóa 3 mức độ (1-Click)</div>
                      <div className="text-[11px] font-semibold text-slate-500">Hỗ trợ (gợi ý mờ) · Chuẩn SGK · Nâng cao</div>
                    </div>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Cụm 2: Segmented Controls + Đáp án GV + Xem trước In + In Đen Trắng */}
          <div className="flex min-w-0 flex-none items-center gap-1.5 xl:gap-2">
            <div role="group" aria-label="Hướng giấy A4" className="hidden 2xl:inline-flex h-9 items-center rounded-xl border border-slate-200 bg-slate-100/90 p-0.5">
              <button
                type="button"
                onClick={() => setOrientation('portrait')}
                title="Khổ A4 Dọc (210 × 297 mm)"
                className={`inline-flex h-full cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg px-2 text-xs font-bold transition-all duration-150 ${!land ? 'bg-white text-orange-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
              >
                <span className="inline-block h-3 w-2 rounded-[2px] border-[1.5px] border-current" /> A4 Dọc
              </button>
              <button
                type="button"
                onClick={() => setOrientation('landscape')}
                title="Khổ A4 Ngang (297 × 210 mm)"
                className={`inline-flex h-full cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg px-2 text-xs font-bold transition-all duration-150 ${land ? 'bg-white text-orange-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
              >
                <span className="inline-block h-2 w-3 rounded-[2px] border-[1.5px] border-current" /> Ngang
              </button>
            </div>

            <div role="group" aria-label="Chế độ bố cục phiếu" className="inline-flex h-8 xl:h-9 items-center rounded-xl border border-slate-200 bg-slate-100/90 p-0.5">
              <button
                type="button"
                onClick={() => { if (freeform) toggleLayoutMode() }}
                title="Tự động xếp gọn các bài tập nối tiếp nhau, không đè chữ"
                className={`inline-flex h-full cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg px-2 xl:px-2.5 text-xs font-bold transition-all duration-150 ${!freeform ? 'bg-white text-orange-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
              >
                <LayoutList size={13} /> Xếp gọn
              </button>
              <button
                type="button"
                onClick={() => { if (!freeform) toggleLayoutMode() }}
                title="Thiết kế tự do kiểu Canva: kéo thả, xoay, đổi cỡ 8 điểm & khóa vị trí"
                className={`inline-flex h-full cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg px-2 xl:px-2.5 text-xs font-bold transition-all duration-150 ${freeform ? 'bg-orange-500 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
              >
                <Move size={13} /> Tự do
              </button>
            </div>

            <span className="h-5 w-px bg-slate-200" />

            <button
              type="button"
              onClick={() => setShowTeacherAnswers((v) => !v)}
              aria-pressed={showTeacherAnswers}
              title="Bật hoặc tắt hiển thị đáp án giáo viên đồng loạt trên tất cả các trang"
              className={`inline-flex h-8 xl:h-9 flex-none cursor-pointer items-center gap-1 xl:gap-1.5 rounded-xl border px-2 xl:px-2.5 text-xs font-bold transition-all duration-150 ${
                showTeacherAnswers
                  ? 'border-rose-300 bg-rose-50 text-rose-700 shadow-xs'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <span className={`h-2 w-2 rounded-full transition-colors ${showTeacherAnswers ? 'bg-rose-500 shadow-[0_0_0_3px_rgba(244,63,94,0.2)]' : 'bg-slate-300'}`} />
              {showTeacherAnswers ? <EyeOff size={14} /> : <Eye size={14} />}
              <span className="whitespace-nowrap">Đáp án GV</span>
            </button>

            <Btn
              icon={FileCheck2}
              emerald={printPreview}
              onClick={() => {
                setPrintPreview((v) => {
                  const next = !v
                  if (next) setSelected(null)
                  return next
                })
              }}
              aria-pressed={printPreview}
              title="Xem trước bản in thực tế A4 (ẩn tạm toàn bộ nút chỉnh sửa, khung chọn, + hình)"
            >
              <span className="whitespace-nowrap hidden xl:inline">Xem trước In</span>
              <span className="whitespace-nowrap xl:hidden">Xem In</span>
            </Btn>

            <Btn
              icon={Contrast}
              dark={photocopy}
              onClick={() => setMeta({ photocopy: !photocopy })}
              aria-pressed={photocopy}
              title="Chế độ Photocopy Đen Trắng: nền trắng tinh #FFF, chữ & viền đen đậm #000"
            >
              <span className="whitespace-nowrap hidden xl:inline">In Đen Trắng</span>
              <span className="whitespace-nowrap xl:hidden">Đen trắng</span>
            </Btn>
          </div>

          {/* Cụm Phải: Nút Xuất & Chia sẻ luôn hiện rõ trên 1280px */}
          <div className="flex flex-none items-center gap-1.5">
            <div ref={exportRef} className="relative">
              <Btn
                icon={exporting ? Loader2 : Download}
                primary
                disabled={exporting}
                onClick={() => { setExportOpen((o) => !o); setVariantOpen(false) }}
                title="Xuất phiếu sang PDF A4 (Ctrl+P) hoặc ảnh PNG 3x gửi Zalo"
              >
                <span className="whitespace-nowrap hidden xl:inline">Xuất &amp; Chia sẻ</span>
                <span className="whitespace-nowrap xl:hidden">Xuất</span>
                <ChevronDown size={13} />
              </Btn>
              {exportOpen && (
                <div className="absolute right-0 top-full z-50 mt-1.5 w-80 rounded-2xl border border-slate-200 bg-white p-2.5 shadow-2xl">
                  {/* Bộ chọn trang xuất (áp dụng đồng bộ cho PDF & PNG) */}
                  <div className="mb-2 border-b border-slate-100 pb-2.5">
                    <div className="mb-1.5 flex items-center justify-between px-0.5">
                      <span className="text-[11px] font-extrabold uppercase tracking-wide text-slate-500">Chọn trang xuất</span>
                      <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-900">
                        {selectedExportPages.length}/{pages.length} trang
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => setExportPageIds(null)}
                        aria-pressed={isAllExportSelected}
                        className={`inline-flex h-7 cursor-pointer items-center gap-1 rounded-lg border px-2.5 text-[11px] font-extrabold transition-colors ${
                          isAllExportSelected
                            ? 'border-amber-500 bg-amber-500 text-white'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-amber-300 hover:bg-amber-50'
                        }`}
                      >
                        {isAllExportSelected && <Check size={12} />} Tất cả
                      </button>
                      {pages.map((pg, idx) => {
                        const checked = selectedExportIdSet.has(pg.id)
                        const isLastRemaining = checked && selectedExportPages.length === 1
                        return (
                          <button
                            key={pg.id}
                            type="button"
                            onClick={() => toggleExportPage(pg.id)}
                            aria-pressed={checked}
                            title={isLastRemaining ? 'Cần giữ ít nhất 1 trang để xuất' : `Chọn hoặc bỏ chọn Trang ${idx + 1}`}
                            className={`inline-flex h-7 cursor-pointer items-center gap-1 rounded-lg border px-2 text-[11px] font-bold transition-colors ${
                              checked
                                ? 'border-blue-500 bg-blue-50 text-blue-800'
                                : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:bg-slate-50'
                            }`}
                          >
                            <span className={`flex h-3.5 w-3.5 items-center justify-center rounded border ${checked ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300 bg-white'}`}>
                              {checked && <Check size={10} strokeWidth={3} />}
                            </span>
                            Trang {idx + 1}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <button type="button" onClick={handlePrintPdf}
                    className="flex w-full cursor-pointer items-start gap-2.5 rounded-xl p-2 text-left hover:bg-amber-50">
                    <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-amber-100 text-amber-700"><Printer size={18} /></span>
                    <div>
                      <div className="text-xs font-extrabold text-slate-900">In / Xuất PDF chuẩn A4</div>
                      <div className="text-[11px] font-semibold text-slate-500">
                        Xuất {selectedExportPages.length} trang A4 đã chọn, giữ trọn màu sắc
                      </div>
                    </div>
                  </button>
                  <button type="button" onClick={handleExportPng}
                    className="flex w-full cursor-pointer items-start gap-2.5 rounded-xl p-2 text-left hover:bg-emerald-50">
                    <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-emerald-100 text-emerald-700"><FileImage size={18} /></span>
                    <div>
                      <div className="text-xs font-extrabold text-slate-900">Xuất ảnh PNG siêu nét (Zalo)</div>
                      <div className="text-[11px] font-semibold text-slate-500">
                        Xuất {selectedExportPages.length} ảnh PNG 3x sạch đẹp, gửi thẳng phụ huynh
                      </div>
                    </div>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Thanh công cụ ngữ cảnh 1 dòng duy nhất (ẩn khi đang Xem trước In) */}
        {!printPreview && (
          <ErrorBoundary zone="Thanh công cụ ngữ cảnh" compact onRecover={() => setSelected(null)}>
            <CanvaToolbar
              selected={selectedObj}
              selectedCount={selectedItems.length}
              onStyle={handleToolbarStyle}
              onLayer={handleToolbarLayer}
              onDuplicate={handleDuplicateSelected}
              onToggleLock={handleToggleLock}
              onDelete={handleDeleteSelected}
            />
          </ErrorBoundary>
        )}

        {/* Dải chỉ báo chế độ Xem trước In thực tế */}
        {printPreview && (
          <div data-html2canvas-ignore="true" className="no-print print:hidden flex flex-none items-center justify-between gap-2 border-b border-emerald-200 bg-emerald-50/95 px-4 py-1.5 text-xs font-bold text-emerald-900">
            <span className="flex items-center gap-1.5">
              <FileCheck2 size={14} className="text-emerald-700" />
              Đang xem trước bản in thực tế A4 — Đã ẩn toàn bộ khung chọn &amp; nút chỉnh sửa.
            </span>
            <div className="flex items-center gap-1.5">
              <button type="button" onClick={handlePrintPdf} className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-extrabold text-white transition-colors hover:bg-emerald-700">
                <Printer size={12} /> In / Xuất PDF ngay
              </button>
              <button type="button" onClick={() => setPrintPreview(false)} className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-emerald-300 bg-white px-2.5 py-1 text-[11px] font-extrabold text-emerald-900 transition-colors hover:bg-emerald-100">
                Thoát xem trước
              </button>
            </div>
          </div>
        )}

        {/* Toast thông báo nổi tự ẩn sau 3 giây kèm nút đóng × (không đẩy lệch bố cục) */}
        {notice && (
          <div
            data-html2canvas-ignore="true"
            role="status"
            className={`no-print print:hidden fixed left-1/2 top-16 z-[70] flex max-w-[92vw] -translate-x-1/2 items-center gap-2.5 rounded-2xl border px-4 py-2 text-xs font-bold shadow-[0_12px_32px_-6px_rgba(15,23,42,0.22)] backdrop-blur-md transition-all ${
              notice.type === 'error' ? 'border-rose-200 bg-rose-50/95 text-rose-900' : notice.type === 'ok' ? 'border-emerald-200 bg-emerald-50/95 text-emerald-900' : 'border-amber-200 bg-amber-50/95 text-amber-900'
            }`}
          >
            <span>{notice.text}</span>
            {notice.action && (
              <button
                type="button"
                onClick={notice.action.onClick}
                className="cursor-pointer rounded-lg border border-amber-400 bg-white px-2.5 py-0.5 text-xs font-extrabold text-amber-900 shadow-xs hover:bg-amber-50"
              >
                {notice.action.label}
              </button>
            )}
            <button
              type="button"
              onClick={() => setNotice(null)}
              aria-label="Đóng thông báo"
              title="Đóng"
              className="flex h-5 w-5 cursor-pointer items-center justify-center rounded-md text-current opacity-70 transition-opacity hover:bg-black/5 hover:opacity-100"
            >
              <X size={13} />
            </button>
          </div>
        )}

        {/* Vùng làm việc Studio Đa trang (Multi-page Document Canvas) */}
        <div ref={scroller} onMouseDown={() => { if (!isJustDragged()) setSelected(null) }} className="preview-scroll studio-canvas min-h-0 flex-1 overflow-auto p-6 xl:p-8 pb-28">
          <ErrorBoundary zone="Khung thiết kế phiếu A4" onRecover={() => setSelected(null)}>
            <div ref={zoomWrapRef} className="zoom-wrap mx-auto w-fit" style={{ '--canvas-zoom': zoom }}>
              {resolvedPages.map((pg, idx) => (
                <SheetPreview
                  key={pg.id}
                  meta={sheet.meta}
                  page={pg}
                  pageIndex={idx}
                  totalPages={resolvedPages.length}
                  blockNumberMap={blockNumberMap}
                  isActive={pg.id === activePage?.id}
                  onActivate={() => setActivePageId(pg.id)}
                  setMeta={setMeta}
                  setOrientation={setOrientation}
                  ctx={makePageCtx(pg)}
                  onOverflow={onOverflow}
                  onAdd={onAdd}
                  onFitOnePage={() => setFitting(true)}
                  onPushOverflow={(pid, ids) => { st.pushBlocksToNextPage(pid, ids); toast('Đã đẩy phần bài tập dư sang trang tiếp theo!', 'ok') }}
                  onMovePage={st.movePage}
                  onDuplicatePage={st.duplicatePage}
                  onDeletePage={st.deletePage}
                  onTogglePageHeader={(pid) => updatePage(pid, (p) => ({ ...p, showHeader: !p.showHeader }))}
                  onRenamePage={(pid, label) => updatePage(pid, (p) => ({ ...p, label }))}
                  zoom={zoom}
                  moveMode={freeform}
                  printPreview={printPreview}
                  selected={selected}
                  selectedItems={selectedItems}
                  onSelect={setSelected}
                  onDeleteTarget={(t) => deleteTargets([t])}
                  onDuplicateTarget={handleDuplicateTarget}
                  onLayerTarget={handleLayerTarget}
                  onUpdateBlockBox={onUpdateBlockBox}
                  onUpdateCanvasItem={updateCanvasItem}
                  registerPageRef={registerPageRef}
                  printHidden={!selectedExportIdSet.has(pg.id)}
                  isLastPrintPage={pg.id === lastPrintPageId}
                />
              ))}

              {/* Thanh + Thêm trang mới kiểu Canva (ẩn khi Xem trước In) */}
              {!printPreview && (
                <div data-export-ignore="true" data-html2canvas-ignore="true" className="no-print print:hidden mt-2 mb-8 flex items-center justify-center gap-2" style={{ fontSize: '13px' }}>
                  <button type="button" onClick={() => st.addPage('blank')}
                    className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-2xl border-2 border-dashed border-slate-400 bg-white/90 px-5 font-extrabold text-slate-700 shadow-xs transition-colors hover:border-amber-500 hover:bg-amber-50 hover:text-amber-900">
                    <FilePlus2 size={17} /> + Thêm trang mới (Bài tập mở rộng)
                  </button>
                  <button type="button" onClick={() => { st.addPage('answers'); setShowTeacherAnswers(true); toast('Đã thêm Trang Đáp án GV tự động đồng bộ 100% với nội dung các trang phiếu.', 'ok') }}
                    className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-2xl border-2 border-dashed border-rose-300 bg-rose-50/80 px-5 font-extrabold text-rose-800 shadow-xs transition-colors hover:border-rose-500 hover:bg-rose-100">
                    <Eye size={17} /> + Thêm Trang Đáp án GV
                  </button>
                </div>
              )}
            </div>
          </ErrorBoundary>
        </div>

        {/* Thanh Zoom nổi góc dưới phải (cách thoáng, không đè nút thêm bài) */}
        <div data-html2canvas-ignore="true" className="no-print print:hidden fixed bottom-3 right-4 z-40 flex items-center gap-1 rounded-full border border-slate-200/90 bg-white/92 px-2.5 py-1 shadow-[0_8px_24px_-4px_rgba(15,23,42,0.16)] backdrop-blur-md">
          <button type="button" aria-label="Thu nhỏ" onClick={() => setZoom((z) => Math.max(0.5, +(z - 0.1).toFixed(2)))} className="tbtn"><ZoomOut size={15} /></button>
          <input type="range" aria-label="Mức thu phóng" min={50} max={150} value={Math.round(zoom * 100)} onChange={(e) => setZoom(Number(e.target.value) / 100)} className="w-16 xl:w-20 cursor-pointer accent-amber-500" />
          <span className="w-9 text-center text-xs font-extrabold text-slate-700">{Math.round(zoom * 100)}%</span>
          <button type="button" aria-label="Phóng to" onClick={() => setZoom((z) => Math.min(1.5, +(z + 0.1).toFixed(2)))} className="tbtn"><ZoomIn size={15} /></button>
          <span className="h-4 w-px bg-slate-200" />
          <button type="button" onClick={fitWidth} title="Phóng vừa chiều ngang màn hình" className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-lg px-2 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-100">
            <Maximize2 size={13} /> Vừa màn hình
          </button>
          {!freeform && (
            <button type="button" onClick={() => setFitting(true)} disabled={fitting} title="Tự động co chữ & lề để toàn bộ phiếu gọn vừa 1 trang A4" className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-lg px-2 text-xs font-bold text-amber-800 transition-colors hover:bg-amber-50">
              <Ruler size={13} /> Co vừa 1 trang
            </button>
          )}
        </div>
      </main>
    </div>
  )
}
