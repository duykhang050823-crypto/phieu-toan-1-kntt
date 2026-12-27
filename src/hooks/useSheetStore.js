import { useCallback, useEffect, useReducer, useRef, useState } from 'react'
import { blocksFingerprint, createPage, defaultMeta, generateSheet, GENERATOR_VERSION, refreshMathVizItems, uid } from '../lib/generate'
import { THEMES } from '../lib/themes'
import { deleteTemplateDb, listTemplates, migrateLegacyTemplates, putTemplate } from '../lib/templateDb'

const LIMIT = 100
const KEY_DRAFTS = 'toan1_drafts'
const KEY_LAST = 'toan1_last'

const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* quota */ } }

function ensureShape(sheet) {
  try {
    if (!sheet || typeof sheet !== 'object') return generateSheet(1, 'lt')
    const baseMeta = defaultMeta()
    const rawMeta = sheet.meta && typeof sheet.meta === 'object' ? sheet.meta : {}
    const themeKey = THEMES[rawMeta.theme] ? rawMeta.theme : baseMeta.theme
    const deco = Array.isArray(rawMeta.deco) && rawMeta.deco.length === 4 ? rawMeta.deco : [...THEMES[themeKey].deco]
    const meta = {
      ...baseMeta,
      ...rawMeta,
      theme: themeKey,
      deco,
      lessonNo: Number.isFinite(Number(rawMeta.lessonNo)) && Number(rawMeta.lessonNo) >= 0 && Number(rawMeta.lessonNo) <= 41 ? Number(rawMeta.lessonNo) : 1,
      goal: ['kp', 'hd', 'lt'].includes(rawMeta.goal) ? rawMeta.goal : 'lt',
      fontPt: Number.isFinite(Number(rawMeta.fontPt)) ? Math.max(12, Math.min(24, Number(rawMeta.fontPt))) : baseMeta.fontPt,
      margin: Number.isFinite(Number(rawMeta.margin)) ? Math.max(4, Math.min(25, Number(rawMeta.margin))) : baseMeta.margin,
    }
    const cleanBlocks = (arr) =>
      (Array.isArray(arr) ? arr : [])
        .filter((b) => b && typeof b === 'object' && typeof b.type === 'string')
        .map((b) => ({ id: b.id || uid(), style: {}, ...b }))
    const cleanCanvas = (arr) =>
      (Array.isArray(arr) ? arr : [])
        .filter((c) => c && typeof c === 'object' && typeof c.kind === 'string')
        .map((c) => ({ id: c.id || uid(), x: Number(c.x) || 60, y: Number(c.y) || 200, w: Number(c.w) || 120, h: Number(c.h) || 80, rotate: Number(c.rotate) || 0, z: Number(c.z) || 20, style: {}, ...c }))

    // Tự động nâng cấp bản nháp 1 trang cũ sang cấu trúc Đa trang
    const pages = Array.isArray(sheet.pages) && sheet.pages.length
      ? sheet.pages
          .filter((p) => p && typeof p === 'object')
          .map((p, i) => ({
            id: p.id || uid(),
            label: typeof p.label === 'string' && p.label ? p.label : `Trang ${i + 1}`,
            showHeader: p.showHeader ?? (i === 0),
            forceAnswer: !!p.forceAnswer,
            isAnswerSheet: !!p.isAnswerSheet,
            ...(p.isIndependentSheet !== undefined ? { isIndependentSheet: !!p.isIndependentSheet } : {}),
            hiddenParts: p.hiddenParts && typeof p.hiddenParts === 'object' ? { ...p.hiddenParts } : {},
            blocks: cleanBlocks(p.blocks),
            canvasItems: cleanCanvas(p.canvasItems),
          }))
      : [createPage('Trang 1 – Phiếu bài tập', cleanBlocks(sheet.blocks), { showHeader: true, canvasItems: cleanCanvas(sheet.canvasItems) })]

    return { meta, pages: pages.length ? pages : [createPage('Trang 1 – Phiếu bài tập', [], { showHeader: true })] }
  } catch {
    return generateSheet(1, 'lt')
  }
}

function reducer(s, a) {
  switch (a.type) {
    case 'reset': return { past: [], present: ensureShape(a.sheet), future: [], lastKey: null, lastT: 0 }
    case 'commit': {
      const next = a.fn(s.present)
      if (next === s.present) return s
      const coalesce = a.key && a.key === s.lastKey && a.t - s.lastT < 900
      return {
        past: coalesce ? s.past : [...s.past, s.present].slice(-LIMIT),
        present: next, future: [], lastKey: a.key || null, lastT: a.t,
      }
    }
    case 'undo': return s.past.length ? { past: s.past.slice(0, -1), present: s.past[s.past.length - 1], future: [s.present, ...s.future], lastKey: null, lastT: 0 } : s
    case 'redo': return s.future.length ? { past: [...s.past, s.present], present: s.future[0], future: s.future.slice(1), lastKey: null, lastT: 0 } : s
    default: return s
  }
}

function initial() {
  try {
    const last = read(KEY_LAST, { no: 1, goal: 'lt' }) || { no: 1, goal: 'lt' }
    const no = Number.isFinite(Number(last.no)) && Number(last.no) >= 0 && Number(last.no) <= 41 ? Number(last.no) : 1
    const goal = ['kp', 'hd', 'lt'].includes(last.goal) ? last.goal : 'lt'
    const drafts = read(KEY_DRAFTS, {}) || {}
    const cached = drafts[`${no}-${goal}`]
    const sheet = cached?.meta?.genVersion === GENERATOR_VERSION ? ensureShape(cached) : generateSheet(no, goal)
    return { past: [], present: sheet, future: [], lastKey: null, lastT: 0 }
  } catch {
    return { past: [], present: generateSheet(1, 'lt'), future: [], lastKey: null, lastT: 0 }
  }
}

export function useSheetStore() {
  const [state, dispatch] = useReducer(reducer, undefined, initial)
  const [templates, setTemplates] = useState([])
  const sheet = state.present
  const timer = useRef(null)

  // Migrate mẫu cũ từ localStorage sang IndexedDB (không giới hạn dung lượng) và nạp danh sách
  useEffect(() => {
    let alive = true
    ;(async () => {
      await migrateLegacyTemplates()
      const all = await listTemplates()
      if (alive) setTemplates(all)
    })()
    return () => { alive = false }
  }, [])

  useEffect(() => {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      const drafts = read(KEY_DRAFTS, {})
      drafts[`${sheet.meta.lessonNo}-${sheet.meta.goal}`] = sheet
      write(KEY_DRAFTS, drafts)
      write(KEY_LAST, { no: sheet.meta.lessonNo, goal: sheet.meta.goal })
    }, 400)
    return () => clearTimeout(timer.current)
  }, [sheet])

  const commit = useCallback((fn, key) => dispatch({ type: 'commit', fn, key, t: Date.now() }), [])
  const setMeta = useCallback((patch, key) => commit((s) => ({ ...s, meta: { ...s.meta, ...patch } }), key), [commit])

  const updatePage = useCallback((pageId, fn, key) => {
    commit((s) => ({ ...s, pages: s.pages.map((p) => (p.id === pageId ? fn(p) : p)) }), key)
  }, [commit])

  const updateBlock = useCallback((pageId, blockId, fn, key) => {
    commit((s) => ({
      ...s,
      pages: s.pages.map((p) => (p.id === pageId ? { ...p, blocks: p.blocks.map((b) => (b.id === blockId ? fn(b) : b)) } : p)),
    }), key)
  }, [commit])

  const updateCanvasItem = useCallback((pageId, itemId, fn, key) => {
    commit((s) => ({
      ...s,
      pages: s.pages.map((p) => (p.id === pageId ? { ...p, canvasItems: (p.canvasItems || []).map((c) => (c.id === itemId ? fn(c) : c)) } : p)),
    }), key)
  }, [commit])

  const addPage = useCallback((mode = 'blank') => {
    commit((s) => {
      const n = s.pages.length + 1
      if (mode === 'answers') {
        // Trang Đáp án GV không lưu bản sao tĩnh; dữ liệu được tổng hợp động từ toàn bộ các trang phiếu học sinh
        return {
          ...s,
          pages: [...s.pages, createPage(`Trang ${n} – Đáp án giáo viên`, [], { showHeader: false, forceAnswer: true, isAnswerSheet: true })],
        }
      }
      return {
        ...s,
        pages: [...s.pages, createPage(`Trang ${n} – Bài tập mở rộng`, [], { showHeader: false, forceAnswer: false, isAnswerSheet: false })],
      }
    })
  }, [commit])

  const duplicatePage = useCallback((pageId) => {
    commit((s) => {
      const idx = s.pages.findIndex((p) => p.id === pageId)
      if (idx < 0) return s
      const orig = s.pages[idx]
      const copy = {
        ...JSON.parse(JSON.stringify(orig)),
        id: uid(),
        label: `${orig.label} (bản sao)`,
        blocks: (orig.blocks || []).map((b) => ({ ...JSON.parse(JSON.stringify(b)), id: uid() })),
        canvasItems: (orig.canvasItems || []).map((c) => ({ ...JSON.parse(JSON.stringify(c)), id: uid() })),
      }
      return { ...s, pages: [...s.pages.slice(0, idx + 1), copy, ...s.pages.slice(idx + 1)] }
    })
  }, [commit])

  const deletePage = useCallback((pageId) => {
    commit((s) => (s.pages.length <= 1 ? s : { ...s, pages: s.pages.filter((p) => p.id !== pageId) }))
  }, [commit])

  const movePage = useCallback((pageId, delta) => {
    commit((s) => {
      const i = s.pages.findIndex((p) => p.id === pageId)
      const j = i + delta
      if (i < 0 || j < 0 || j >= s.pages.length) return s
      const next = [...s.pages]
      const [item] = next.splice(i, 1)
      next.splice(j, 0, item)
      return { ...s, pages: next }
    })
  }, [commit])

  const pushBlocksToNextPage = useCallback((pageId, blockIds) => {
    if (!blockIds?.length) return
    commit((s) => {
      const idx = s.pages.findIndex((p) => p.id === pageId)
      if (idx < 0) return s
      const cur = s.pages[idx]
      const idSet = new Set(blockIds)
      const moved = cur.blocks.filter((b) => idSet.has(b.id))
      const stay = cur.blocks.filter((b) => !idSet.has(b.id))
      if (!moved.length || !stay.length) return s
      const nextPages = [...s.pages]
      nextPages[idx] = { ...cur, blocks: stay }
      if (idx + 1 < nextPages.length) {
        nextPages[idx + 1] = { ...nextPages[idx + 1], blocks: [...moved, ...nextPages[idx + 1].blocks] }
      } else {
        nextPages.push(createPage(`Trang ${nextPages.length + 1} – Tiếp theo`, moved, { showHeader: false }))
      }
      return { ...s, pages: nextPages }
    })
  }, [commit])

  const selectLesson = useCallback((no, goal, keepFrom) => {
    const drafts = read(KEY_DRAFTS, {})
    const carry = (m) => ({
      school: m.school, className: m.className, studentName: m.studentName, date: m.date,
      theme: m.theme, orientation: m.orientation, fontPt: m.fontPt, margin: m.margin,
      deco: m.deco, showDeco: m.showDeco, bw: m.bw, photocopy: m.photocopy, lineStyle: m.lineStyle,
      bgType: m.bgType, paperBg: m.paperBg, bgGrad1: m.bgGrad1, bgGrad2: m.bgGrad2, bgGradDir: m.bgGradDir,
      bgPattern: m.bgPattern, bgOpacity: m.bgOpacity, patternOpacity: m.patternOpacity, bgImage: m.bgImage, bgImageMode: m.bgImageMode,
      frameBorderStyle: m.frameBorderStyle, frameBorderWidth: m.frameBorderWidth, frameBorderColor: m.frameBorderColor,
      printKeepBg: m.printKeepBg, printEco: m.printEco,
    })
    const base = carry(keepFrom)
    const d = drafts[`${no}-${goal}`]
    const useDraft = d?.meta?.genVersion === GENERATOR_VERSION
    dispatch({ type: 'reset', sheet: useDraft ? { ...ensureShape(d), meta: { ...ensureShape(d).meta, ...base } } : generateSheet(no, goal, base) })
  }, [])

  const restore = useCallback(() => commit((s) => generateSheet(s.meta.lessonNo, s.meta.goal, { ...s.meta, seed: 7, praise: '', stars: 0, title: 'PHIẾU HỌC TẬP – TOÁN 1', layoutMode: 'auto' }, 7)), [commit])
  const freshSeed = useCallback(() => commit((s) => {
    const prevFp = blocksFingerprint(s.pages)
    let nextSeed = ((Number(s.meta.seed) || 7) + 17) % 9973
    if (nextSeed === 7 || nextSeed === 0) nextSeed = 23

    let generated = null
    for (let attempt = 0; attempt < 6; attempt++) {
      const trySeed = ((nextSeed + attempt * 37) % 9973) || 29
      const safeSeed = trySeed === 7 ? 31 : trySeed
      const cand = generateSheet(
        s.meta.lessonNo,
        s.meta.goal,
        {
          ...s.meta,
          layoutMode: 'auto',
          canvasItems: refreshMathVizItems(s.pages?.[0]?.canvasItems || [], safeSeed),
        },
        safeSeed,
      )
      generated = cand
      if (blocksFingerprint(cand.pages) !== prevFp) break
    }

    // Giữ lại Trang Đáp án GV (nếu giáo viên đã thêm) để tự động đồng bộ live với bộ số liệu mới
    const existingAnswerPages = (s.pages || []).filter((p) => p.forceAnswer || p.isAnswerSheet)
    if (existingAnswerPages.length > 0 && generated) {
      generated = {
        ...generated,
        pages: [...generated.pages, ...existingAnswerPages],
      }
    }
    return generated || s
  }), [commit])

  const saveTemplate = useCallback(async (name) => {
    const now = Date.now()
    const item = {
      id: `tpl_${now}_${Math.random().toString(36).slice(2, 6)}`,
      name: name || `Mẫu ${new Date(now).toLocaleString('vi-VN')}`,
      sheet: JSON.parse(JSON.stringify(sheet)),
      createdAt: now,
      updatedAt: now,
    }
    try { await putTemplate(item) } catch { /* ignore */ }
    setTemplates((prev) => [item, ...prev])
    return item
  }, [sheet])

  const renameTemplate = useCallback(async (id, newName) => {
    const clean = String(newName || '').trim()
    if (!clean) return
    let updated = null
    setTemplates((prev) => prev.map((t) => {
      if (t.id !== id) return t
      updated = { ...t, name: clean, updatedAt: Date.now() }
      return updated
    }))
    if (updated) {
      try { await putTemplate(updated) } catch { /* ignore */ }
    }
  }, [])

  const duplicateTemplate = useCallback(async (tpl) => {
    if (!tpl) return
    const now = Date.now()
    const copy = {
      id: `tpl_${now}_${Math.random().toString(36).slice(2, 6)}`,
      name: `${tpl.name} (bản sao)`,
      sheet: JSON.parse(JSON.stringify(tpl.sheet)),
      createdAt: now,
      updatedAt: now,
    }
    try { await putTemplate(copy) } catch { /* ignore */ }
    setTemplates((prev) => [copy, ...prev])
  }, [])

  const deleteTemplate = useCallback(async (id) => {
    try { await deleteTemplateDb(id) } catch { /* ignore */ }
    setTemplates((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const loadTemplate = useCallback((t) => commit(() => ensureShape(t.sheet)), [commit])
  const importSheet = useCallback((raw) => {
    const candidate = raw?.sheet && typeof raw.sheet === 'object' ? raw.sheet : raw
    if (!candidate || typeof candidate !== 'object' || (!Array.isArray(candidate.pages) && !Array.isArray(candidate.blocks))) {
      throw new Error('File JSON không đúng định dạng phiếu học tập Toán 1.')
    }
    commit(() => ensureShape(candidate))
  }, [commit])

  return {
    sheet, commit, setMeta, updatePage, updateBlock, updateCanvasItem,
    addPage, duplicatePage, deletePage, movePage, pushBlocksToNextPage,
    selectLesson, restore, freshSeed, importSheet,
    undo: () => dispatch({ type: 'undo' }), redo: () => dispatch({ type: 'redo' }),
    canUndo: state.past.length > 0, canRedo: state.future.length > 0,
    templates, saveTemplate, renameTemplate, duplicateTemplate, deleteTemplate, loadTemplate,
  }
}
