import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'

// Nhấp đúp để sửa trực tiếp tại chỗ (contentEditable, không làm lệch bố cục).
export default function Editable({ value, onCommit, placeholder = '', className = '', multiline = false, editable = true, as: Tag = 'span' }) {
  const [editing, setEditing] = useState(false)
  const ref = useRef(null)

  useLayoutEffect(() => {
    if (!editing && ref.current) ref.current.textContent = value || placeholder
  }, [value, placeholder, editing])

  useEffect(() => {
    if (!editing || !ref.current) return
    ref.current.focus()
    const r = document.createRange()
    r.selectNodeContents(ref.current)
    const s = window.getSelection()
    s.removeAllRanges(); s.addRange(r)
  }, [editing])

  const finish = () => {
    let t = (ref.current?.innerText ?? '').replace(/\u00a0/g, ' ')
    t = multiline ? t.trim() : t.replace(/\n+/g, ' ').trim()
    setEditing(false)
    if (t === placeholder && !value) return
    if (t !== value) onCommit(t)
  }

  return (
    <Tag
      ref={ref}
      contentEditable={editing}
      suppressContentEditableWarning
      spellCheck={false}
      onDoubleClick={() => editable && !editing && setEditing(true)}
      onBlur={editing ? finish : undefined}
      onKeyDown={(e) => {
        if (!editing) return
        if (e.key === 'Escape') {
          e.preventDefault()
          e.stopPropagation()
          if (ref.current) {
            ref.current.textContent = value || placeholder
            ref.current.blur()
          }
          setEditing(false)
        } else if (e.key === 'Enter' && !(multiline && e.shiftKey)) {
          e.preventDefault()
          ref.current?.blur()
        }
      }}
      title={editable ? 'Nhấp đúp để sửa' : undefined}
      className={`editable ${editing ? 'is-editing' : ''} ${multiline ? 'whitespace-pre-wrap' : ''} ${className}`}
    />
  )
}
