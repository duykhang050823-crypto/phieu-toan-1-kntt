import React from 'react'
import { Move } from 'lucide-react'

// Cho phép kéo di chuyển tự do từng phần tử nhỏ (phép tính, đáp án, dòng Bài giải, mục Đầu phiếu).
// - Khi `moveMode` BẬT: bấm giữ và kéo trực tiếp vào phần tử để di chuyển.
// - Khi `moveMode` TẮT: rê chuột vào phần tử sẽ hiện chấm nắm nhỏ ở góc để kéo bất cứ lúc nào.
export default function Movable({ pos, onMove, zoom = 1, moveMode = false, className = '', style, children }) {
  const x = pos?.x || 0
  const y = pos?.y || 0

  const startDrag = (e) => {
    if (e.button !== 0) return
    e.stopPropagation()
    e.preventDefault()
    const sx = e.clientX
    const sy = e.clientY
    const ox = x
    const oy = y
    const onPointerMove = (ev) => {
      const nx = Math.round(ox + (ev.clientX - sx) / zoom)
      const ny = Math.round(oy + (ev.clientY - sy) / zoom)
      onMove({ x: nx, y: ny })
    }
    const onPointerUp = () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
    }
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)
  }

  const handleBodyPointerDown = (e) => {
    if (!moveMode) return
    if (e.target.isContentEditable || e.target.closest('button, input, select, textarea, .is-editing')) return
    startDrag(e)
  }

  const moved = x !== 0 || y !== 0

  return (
    <div
      onPointerDown={handleBodyPointerDown}
      className={`movable-item group/mv relative ${moveMode ? 'cursor-grab active:cursor-grabbing ring-1 ring-dashed ring-sky-400/70 rounded-md' : ''} ${className}`}
      style={{
        ...style,
        transform: moved ? `translate(${x}px, ${y}px)` : style?.transform,
        zIndex: moved ? 12 : style?.zIndex,
      }}
    >
      <button
        type="button"
        onPointerDown={startDrag}
        onDoubleClick={(e) => { e.stopPropagation(); onMove({ x: 0, y: 0 }) }}
        title="Kéo để di chuyển vị trí (nhấp đúp để đặt lại vị trí gốc)"
        aria-label="Kéo để di chuyển vị trí"
        className="no-print mv-handle absolute -left-2 -top-2 z-30 hidden h-5 w-5 cursor-grab items-center justify-center rounded-full border border-sky-500 bg-white text-sky-600 shadow group-hover/mv:flex active:cursor-grabbing"
      >
        <Move size={10} />
      </button>
      {children}
    </div>
  )
}
