import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Icon, ICON_NAMES, ICON_LABELS } from './icons'
import { ImageOff, X } from 'lucide-react'

const POP_W = 286
const POP_MAX_H = 320
const GAP = 8
const PAD = 12

// Nhấp vào hình để đổi sang hình khác trong thư viện SVG hoặc ẩn đi.
// Render qua createPortal(..., document.body) + position: fixed để không bao giờ bị cắt bởi overflow: hidden ở 4 góc tờ A4.
export default function IconSlot({ name, onChange, size = '2.4em', ghost = true, className = '', lineArt = false }) {
  const [open, setOpen] = useState(false)
  const [pos, setPos] = useState({ top: 0, left: 0 })
  const triggerRef = useRef(null)
  const popRef = useRef(null)

  const updatePos = useCallback(() => {
    const el = triggerRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const vw = window.innerWidth
    const vh = window.innerHeight
    const popH = Math.min(POP_MAX_H, popRef.current?.offsetHeight || POP_MAX_H)
    const popW = popRef.current?.offsetWidth || POP_W

    // Tự động mở lên trên nếu ở mép dưới màn hình
    const spaceBelow = vh - r.bottom - PAD
    const spaceAbove = r.top - PAD
    let top = r.bottom + GAP
    if (spaceBelow < popH + GAP && spaceAbove > spaceBelow) {
      top = Math.max(PAD, r.top - GAP - popH)
    } else {
      top = Math.max(PAD, Math.min(vh - popH - PAD, top))
    }

    // Tự động căn lệch sang trái nếu ở mép phải màn hình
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
  }, [open, updatePos])

  useEffect(() => {
    if (!open) return
    const onDown = (e) => {
      if (triggerRef.current?.contains(e.target) || popRef.current?.contains(e.target)) return
      setOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        setOpen(false)
      }
    }
    const onRelayout = () => updatePos()
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onRelayout)
    window.addEventListener('scroll', onRelayout, true)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onRelayout)
      window.removeEventListener('scroll', onRelayout, true)
    }
  }, [open, updatePos])

  if (!name && !ghost) return null
  return (
    <span ref={triggerRef} className={`relative inline-flex align-middle ${className}`} style={{ fontSize: 'inherit' }}>
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); setOpen((o) => !o) }}
        aria-label="Đổi hình minh họa"
        className={`icon-slot ${name ? '' : 'no-print icon-ghost'}`}
        style={{ width: size, height: size }}
      >
        {name ? <Icon name={name} size="100%" lineArt={lineArt} /> : <span className="text-[10px] leading-none text-slate-400">+ hình</span>}
      </button>
      {open && typeof document !== 'undefined' && createPortal(
        <div
          ref={popRef}
          data-html2canvas-ignore="true"
          onMouseDown={(e) => e.stopPropagation()}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => e.stopPropagation()}
          style={{ position: 'fixed', top: `${pos.top}px`, left: `${pos.left}px`, width: `${POP_W}px`, zIndex: 9999 }}
          className="no-print print:hidden rounded-2xl border border-slate-200 bg-white p-2.5 shadow-[0_16px_40px_-8px_rgba(15,23,42,0.28)]"
        >
          <div className="mb-1.5 flex items-center justify-between px-1">
            <span className="text-xs font-extrabold text-slate-700">Chọn sticker thay thế</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Đóng bảng chọn sticker"
              className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X size={14} />
            </button>
          </div>
          <div className="thin-scroll grid max-h-[228px] grid-cols-5 gap-1 overflow-y-auto pr-0.5">
            {ICON_NAMES.map((n) => (
              <button
                key={n}
                type="button"
                title={ICON_LABELS[n]}
                aria-label={ICON_LABELS[n]}
                onClick={() => { onChange(n); setOpen(false) }}
                className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl transition-colors hover:bg-teal-50 focus-visible:ring-2 focus-visible:ring-teal-500 ${
                  n === name ? 'bg-teal-50 ring-2 ring-teal-500' : ''
                }`}
              >
                <Icon name={n} size="30px" />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => { onChange(null); setOpen(false) }}
            className="mt-2 flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 py-1.5 text-xs font-bold text-slate-600 transition-colors hover:bg-rose-50 hover:text-rose-700"
          >
            <ImageOff size={14} /> Ẩn hình này
          </button>
        </div>,
        document.body,
      )}
    </span>
  )
}
