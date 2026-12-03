import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Icon } from '../Icon/Icon.tsx'
import './style.css'

export function Scratchpad() {
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  const close = () => {
    setOpen(false)
    triggerRef.current?.focus()
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    // Typing and interacting here must never trigger a game's keyboard shortcuts.
    event.stopPropagation()
    if (open && event.key === 'Escape' && !event.nativeEvent.isComposing) {
      event.preventDefault()
      close()
    }
  }

  const clear = () => {
    setText('')
    inputRef.current?.focus()
  }

  return (
    <div className="scratchpad" onKeyDown={onKeyDown} onKeyUp={event => event.stopPropagation()}>
      <section
        id="scratchpad-panel"
        className="scratchpad__panel"
        aria-labelledby="scratchpad-title"
        hidden={!open}
      >
        <div className="scratchpad__heading">
          <div className="scratchpad__title">
            <Icon name="edit" size={19} />
            <h2 id="scratchpad-title">Nháp nhanh</h2>
          </div>
          <button type="button" className="scratchpad__close" aria-label="Đóng ô nháp" onClick={close}>
            <Icon name="close" size={19} />
          </button>
        </div>
        <p id="scratchpad-description" className="scratchpad__description">
          Thử nhớ rồi gõ lại từ, nghĩa hoặc một câu ngắn.
        </p>
        <textarea
          ref={inputRef}
          className="scratchpad__input"
          aria-label="Nội dung nháp"
          aria-describedby="scratchpad-description scratchpad-note"
          placeholder="Viết nháp ở đây…"
          value={text}
          onChange={event => setText(event.target.value)}
          spellCheck={false}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
        />
        <div className="scratchpad__footer">
          <span id="scratchpad-note">Không lưu khi tải lại trang.</span>
          <button type="button" className="btn" disabled={!text} onClick={clear}>
            <Icon name="refresh" size={14} />
            Xoá hết
          </button>
        </div>
      </section>
      <button
        ref={triggerRef}
        type="button"
        className={`scratchpad__trigger ${open ? 'is-active' : ''}`}
        aria-controls="scratchpad-panel"
        aria-expanded={open}
        onClick={() => open ? close() : setOpen(true)}
      >
        <Icon name="edit" size={18} />
        Nháp
      </button>
    </div>
  )
}
