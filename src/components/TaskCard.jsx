import { useState } from 'react'

const CATS = {
  habito:   { bg: '#FDE8F1', mid: '#F4A7C3', dark: '#C4607E', label: 'hábito' },
  trabajo:  { bg: '#E8F5E8', mid: '#A8D8A8', dark: '#4A8A4A', label: 'trabajo' },
  personal: { bg: '#FFF8E1', mid: '#FFD97D', dark: '#A07830', label: 'personal' },
  proyecto: { bg: '#E8F2FF', mid: '#7BB8F5', dark: '#2A6AAD', label: 'proyecto' },
}

function CheckCircle({ done, onToggle, color }) {
  return (
    <button
      onClick={e => { e.stopPropagation(); onToggle() }}
      style={{
        width: 28, height: 28,
        borderRadius: '50%',
        border: `2px solid ${done ? 'transparent' : 'rgba(0,0,0,0.2)'}`,
        background: done ? 'rgba(0,0,0,0.18)' : 'rgba(255,255,255,0.55)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
        cursor: 'pointer',
        transition: 'all 0.2s',
        animation: done ? 'checkPop 0.3s ease' : undefined,
      }}
    >
      {done && (
        <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
          <polyline points="1.5,6.5 5,10 11.5,2.5" stroke="rgba(0,0,0,0.6)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )}
    </button>
  )
}

function SubItem({ sub, onToggle }) {
  return (
    <div
      onClick={e => { e.stopPropagation(); onToggle(sub.id) }}
      style={{
        display: 'flex', alignItems: 'center', gap: 10,
        cursor: 'pointer', padding: '4px 0',
      }}
    >
      <div style={{
        width: 18, height: 18,
        borderRadius: '50%',
        border: `1.5px solid ${sub.done ? 'transparent' : 'rgba(0,0,0,0.22)'}`,
        background: sub.done ? 'rgba(0,0,0,0.18)' : 'transparent',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
        transition: 'all 0.15s',
      }}>
        {sub.done && (
          <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
            <polyline points="1,4.5 3.5,7 8,1.5" stroke="rgba(0,0,0,0.55)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </div>
      <span style={{
        fontSize: 13, fontWeight: 600,
        color: 'rgba(0,0,0,0.5)',
        textDecoration: sub.done ? 'line-through' : 'none',
        opacity: sub.done ? 0.5 : 1,
        transition: 'opacity 0.2s',
        flex: 1,
      }}>
        {sub.text}
      </span>
    </div>
  )
}

export default function TaskCard({ task, onToggle, onToggleSub, onAddSub, onDelete }) {
  const [expanded, setExpanded] = useState(false)
  const [newSub, setNewSub] = useState('')
  const [showSubInput, setShowSubInput] = useState(false)
  const cat = CATS[task.category] || CATS.personal
  const hasSubs = task.subtasks && task.subtasks.length > 0
  const doneSubs = hasSubs ? task.subtasks.filter(s => s.done).length : 0
  const totalSubs = hasSubs ? task.subtasks.length : 0
  const inProgress = hasSubs && doneSubs > 0 && doneSubs < totalSubs

  const handleAddSub = () => {
    if (newSub.trim()) {
      onAddSub(task.id, newSub.trim())
      setNewSub('')
    }
  }

  return (
    <div
      style={{
        background: cat.bg,
        borderRadius: 'var(--radius-lg)',
        padding: '14px 16px',
        opacity: task.done ? 0.42 : 1,
        transition: 'opacity 0.3s, transform 0.15s',
        animation: 'fadeUp 0.3s ease',
        position: 'relative',
        cursor: 'pointer',
      }}
      onClick={() => hasSubs && setExpanded(e => !e)}
    >
      {/* In-progress badge */}
      {inProgress && !task.done && (
        <div style={{
          position: 'absolute', top: 10, right: 12,
          fontSize: 9, fontWeight: 800, letterSpacing: '0.06em',
          textTransform: 'uppercase', color: cat.dark, opacity: 0.6,
        }}>
          en marcha
        </div>
      )}

      {/* Main row */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        <CheckCircle done={task.done} onToggle={() => onToggle(task.id)} />
        <div style={{ flex: 1, minWidth: 0, paddingTop: 2 }}>
          <div style={{
            fontSize: 15, fontWeight: 700, color: 'var(--text)',
            textDecoration: task.done ? 'line-through' : 'none',
            lineHeight: 1.3,
          }}>
            {task.title}
          </div>
          <div style={{
            fontSize: 11, fontWeight: 600, marginTop: 3,
            color: 'rgba(0,0,0,0.4)',
            display: 'flex', alignItems: 'center', gap: 6,
          }}>
            <span>{cat.label}</span>
            {hasSubs && (
              <>
                <span style={{ opacity: 0.4 }}>·</span>
                <span>{doneSubs}/{totalSubs} pasos</span>
              </>
            )}
          </div>
        </div>
        {/* Expand / project icon */}
        {(task.category === 'proyecto' || hasSubs) && (
          <div style={{
            fontSize: 13, color: 'rgba(0,0,0,0.3)',
            transition: 'transform 0.2s',
            transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
            marginTop: 4,
          }}>
            ↓
          </div>
        )}
      </div>

      {/* Sub-progress dots */}
      {hasSubs && (
        <div style={{ display: 'flex', gap: 3, marginTop: 10, marginLeft: 40 }}>
          {task.subtasks.map(s => (
            <div key={s.id} style={{
              height: 3, flex: 1, borderRadius: 2,
              background: s.done ? 'rgba(0,0,0,0.28)' : 'rgba(0,0,0,0.1)',
              transition: 'background 0.3s',
            }} />
          ))}
        </div>
      )}

      {/* Expanded subtasks */}
      {expanded && hasSubs && (
        <div style={{
          marginTop: 12, paddingTop: 12,
          borderTop: '1px solid rgba(0,0,0,0.08)',
          marginLeft: 0,
          animation: 'fadeIn 0.2s ease',
        }}>
          {task.subtasks.map(s => (
            <SubItem key={s.id} sub={s} onToggle={(sid) => onToggleSub(task.id, sid)} />
          ))}
        </div>
      )}

      {/* Add subpaso button + input */}
      {expanded && (
        <div style={{
          marginTop: 10, marginLeft: 0,
          animation: 'fadeIn 0.2s ease',
        }}>
          {showSubInput ? (
            <div style={{ display: 'flex', gap: 6, marginTop: 6 }} onClick={e => e.stopPropagation()}>
              <input
                autoFocus
                value={newSub}
                onChange={e => setNewSub(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') handleAddSub()
                  if (e.key === 'Escape') setShowSubInput(false)
                }}
                placeholder="nuevo subpaso..."
                style={{
                  flex: 1, border: '1.5px solid rgba(0,0,0,0.15)',
                  borderRadius: 10, padding: '7px 11px',
                  fontSize: 13, fontWeight: 600,
                  background: 'rgba(255,255,255,0.6)',
                  color: 'var(--text)', outline: 'none',
                  fontFamily: 'var(--font-sans)',
                }}
              />
              <button
                onClick={e => { e.stopPropagation(); handleAddSub() }}
                style={{
                  background: 'rgba(0,0,0,0.15)', border: 'none',
                  borderRadius: 10, padding: '7px 12px',
                  fontSize: 16, cursor: 'pointer', fontWeight: 700,
                }}
              >+</button>
            </div>
          ) : (
            <button
              onClick={e => { e.stopPropagation(); setShowSubInput(true) }}
              style={{
                marginTop: 8, fontSize: 12, fontWeight: 700,
                color: cat.dark, background: 'rgba(0,0,0,0.07)',
                border: 'none', borderRadius: 8,
                padding: '5px 10px', cursor: 'pointer',
                opacity: 0.8,
              }}
            >
              + subpaso
            </button>
          )}
        </div>
      )}

      {/* Long press delete hint — shown on expand */}
      {expanded && (
        <div
          onClick={e => {
            e.stopPropagation()
            if (window.confirm(`¿Eliminar "${task.title}"?`)) onDelete(task.id)
          }}
          style={{
            marginTop: 10, fontSize: 11, color: 'rgba(0,0,0,0.25)',
            textAlign: 'right', cursor: 'pointer', fontWeight: 600,
          }}
        >
          eliminar tarea
        </div>
      )}
    </div>
  )
}
