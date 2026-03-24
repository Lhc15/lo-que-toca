import { useState, useEffect, useRef } from 'react'

const CATS = [
  { key: 'habito',   label: 'hábito',   bg: '#FDE8F1', mid: '#F4A7C3', desc: 'rosa · el más cumplido' },
  { key: 'trabajo',  label: 'trabajo',  bg: '#E8F5E8', mid: '#A8D8A8', desc: 'verde · concentración' },
  { key: 'personal', label: 'personal', bg: '#FFF8E1', mid: '#FFD97D', desc: 'amarillo · decide rápido' },
  { key: 'proyecto', label: 'proyecto', bg: '#E8F2FF', mid: '#7BB8F5', desc: 'azul · en marcha' },
]

export default function AddSheet({ onAdd, onClose }) {
  const [title, setTitle] = useState('')
  const [cat, setCat] = useState('habito')
  const inputRef = useRef()

  useEffect(() => {
    setTimeout(() => inputRef.current?.focus(), 300)
  }, [])

  const submit = () => {
    if (!title.trim()) return
    onAdd({ title: title.trim(), category: cat })
    onClose()
  }

  const selected = CATS.find(c => c.key === cat)

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed', inset: 0,
          background: 'rgba(0,0,0,0.25)',
          zIndex: 40,
          animation: 'fadeIn 0.2s ease',
        }}
      />
      {/* Sheet */}
      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        background: 'var(--white)',
        borderRadius: '24px 24px 0 0',
        padding: '1rem 1.25rem 2.5rem',
        zIndex: 50,
        animation: 'slideUp 0.3s cubic-bezier(0.34,1.2,0.64,1)',
        maxWidth: 480, margin: '0 auto',
      }}>
        {/* Handle */}
        <div style={{
          width: 36, height: 4, borderRadius: 2,
          background: 'var(--border)', margin: '0 auto 1.25rem',
        }} />

        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: 22, fontStyle: 'italic', fontWeight: 300,
          color: 'var(--text)', marginBottom: '1rem',
        }}>
          nueva tarea
        </div>

        {/* Title input */}
        <input
          ref={inputRef}
          value={title}
          onChange={e => setTitle(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && submit()}
          placeholder="¿qué toca hacer?"
          style={{
            width: '100%',
            border: '1.5px solid var(--border)',
            borderRadius: 'var(--radius-md)',
            padding: '13px 15px',
            fontSize: 16, fontWeight: 600,
            color: 'var(--text)',
            background: 'var(--bg)',
            outline: 'none',
            fontFamily: 'var(--font-sans)',
            marginBottom: '1rem',
            transition: 'border-color 0.2s',
          }}
          onFocus={e => e.target.style.borderColor = selected.mid}
          onBlur={e => e.target.style.borderColor = 'var(--border)'}
        />

        {/* Category pills */}
        <div style={{
          fontSize: 11, fontWeight: 700, letterSpacing: '0.1em',
          textTransform: 'uppercase', color: 'var(--text-muted)',
          marginBottom: '10px',
        }}>
          categoría
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: '1.25rem' }}>
          {CATS.map(c => (
            <button
              key={c.key}
              onClick={() => setCat(c.key)}
              style={{
                background: cat === c.key ? c.bg : 'var(--bg)',
                border: `2px solid ${cat === c.key ? c.mid : 'var(--border)'}`,
                borderRadius: 'var(--radius-md)',
                padding: '10px 12px',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'all 0.15s',
              }}
            >
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)' }}>{c.label}</div>
              <div style={{ fontSize: 10, fontWeight: 600, color: 'rgba(0,0,0,0.4)', marginTop: 2 }}>{c.desc}</div>
            </button>
          ))}
        </div>

        {/* Submit */}
        <button
          onClick={submit}
          disabled={!title.trim()}
          style={{
            width: '100%',
            background: title.trim() ? 'var(--text)' : 'var(--border)',
            color: title.trim() ? 'var(--white)' : 'var(--text-muted)',
            border: 'none',
            borderRadius: 'var(--radius-md)',
            padding: '15px',
            fontSize: 15, fontWeight: 700,
            cursor: title.trim() ? 'pointer' : 'default',
            transition: 'all 0.2s',
            fontFamily: 'var(--font-sans)',
          }}
        >
          añadir tarea
        </button>
      </div>
    </>
  )
}
