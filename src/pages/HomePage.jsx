import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import TaskCard from '../components/TaskCard'
import AddSheet from '../components/AddSheet'

const MOMENTUM_MSGS = [
  { big: 'empieza la racha 🌱', arc: '#E8E8E2' },
  { big: '¡buen comienzo! ✨', arc: '#FFD97D' },
  { big: 'vas bien, no pares 💪', arc: '#A8D8A8' },
  { big: '¡a mitad! sigue 🔥', arc: '#7BB8F5' },
  { big: '¡casi! ya hueles el final 🏁', arc: '#F4A7C3' },
  { big: '¡todo listo! eres una máquina 🎉', arc: '#F4A7C3' },
]

const DAYS = ['domingo','lunes','martes','miércoles','jueves','viernes','sábado']
const MONTHS = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic']

function getToday() {
  const d = new Date()
  return `${DAYS[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]}`
}

function getTodayKey() {
  const d = new Date()
  return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`
}

export default function HomePage() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [showAdd, setShowAdd] = useState(false)
  const [showDone, setShowDone] = useState(false)
  const todayKey = getTodayKey()

  // Load tasks from Supabase
  const loadTasks = useCallback(async () => {
    const { data, error } = await supabase
      .from('tasks')
      .select('*, subtasks(*)')
      .eq('date_key', todayKey)
      .order('created_at', { ascending: true })
    if (!error && data) {
      // Sort subtasks by created_at
      const withSorted = data.map(t => ({
        ...t,
        subtasks: (t.subtasks || []).sort((a, b) => new Date(a.created_at) - new Date(b.created_at))
      }))
      setTasks(withSorted)
    }
    setLoading(false)
  }, [todayKey])

  useEffect(() => { loadTasks() }, [loadTasks])

  // Toggle task done
  const toggleTask = async (id) => {
    const task = tasks.find(t => t.id === id)
    if (!task) return
    const newDone = !task.done
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: newDone } : t))
    await supabase.from('tasks').update({ done: newDone }).eq('id', id)
  }

  // Toggle subtask done
  const toggleSub = async (taskId, subId) => {
    setTasks(prev => prev.map(t => {
      if (t.id !== taskId) return t
      return {
        ...t,
        subtasks: t.subtasks.map(s => s.id === subId ? { ...s, done: !s.done } : s)
      }
    }))
    const task = tasks.find(t => t.id === taskId)
    const sub = task?.subtasks?.find(s => s.id === subId)
    if (sub) await supabase.from('subtasks').update({ done: !sub.done }).eq('id', subId)
  }

  // Add subtask
  const addSub = async (taskId, text) => {
    const { data, error } = await supabase
      .from('subtasks')
      .insert({ task_id: taskId, text, done: false })
      .select()
      .single()
    if (!error && data) {
      setTasks(prev => prev.map(t =>
        t.id === taskId ? { ...t, subtasks: [...(t.subtasks || []), data] } : t
      ))
    }
  }

  // Add task
  const addTask = async ({ title, category }) => {
    const { data, error } = await supabase
      .from('tasks')
      .insert({ title, category, done: false, date_key: todayKey })
      .select()
      .single()
    if (!error && data) {
      setTasks(prev => [...prev, { ...data, subtasks: [] }])
    }
  }

  // Delete task
  const deleteTask = async (id) => {
    setTasks(prev => prev.filter(t => t.id !== id))
    await supabase.from('subtasks').delete().eq('task_id', id)
    await supabase.from('tasks').delete().eq('id', id)
  }

  // Derived
  const activeTasks = tasks.filter(t => !t.done)
  const doneTasks = tasks.filter(t => t.done)
  const total = tasks.length
  const done = doneTasks.length
  const pct = total > 0 ? Math.round((done / total) * 100) : 0

  // Ovsiankina: in-progress projects first
  const inProgress = activeTasks.filter(t =>
    t.category === 'proyecto' &&
    t.subtasks?.some(s => s.done) &&
    !t.subtasks?.every(s => s.done)
  )
  const habitos = activeTasks.filter(t => t.category === 'habito')
  const trabajo = activeTasks.filter(t => t.category === 'trabajo' || (t.category === 'proyecto' && !inProgress.includes(t)))
  const personal = activeTasks.filter(t => t.category === 'personal')

  const msgIdx = total === 0 ? 0 : done >= total ? MOMENTUM_MSGS.length - 1 : Math.min(Math.floor((done / total) * (MOMENTUM_MSGS.length - 1)), MOMENTUM_MSGS.length - 2)
  const momentum = MOMENTUM_MSGS[msgIdx]

  const circumference = 2 * Math.PI * 19
  const dashOffset = circumference - (circumference * pct / 100)

  if (loading) {
    return (
      <div style={{
        minHeight: '100dvh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexDirection: 'column', gap: 12,
      }}>
        <div style={{
          width: 32, height: 32, borderRadius: '50%',
          border: '3px solid var(--border)',
          borderTopColor: 'var(--pink-mid)',
          animation: 'spin 0.8s linear infinite',
        }} />
        <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
        <div style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600 }}>cargando...</div>
      </div>
    )
  }

  const renderSection = (label, dotColor, items) => {
    if (items.length === 0) return null
    return (
      <div>
        <div style={{
          fontSize: 10, fontWeight: 800, letterSpacing: '0.12em',
          textTransform: 'uppercase', color: 'var(--text-faint)',
          padding: '0 1.25rem', margin: '1.25rem 0 0.65rem',
          display: 'flex', alignItems: 'center', gap: 8,
        }}>
          <div style={{ width: 7, height: 7, borderRadius: '50%', background: dotColor, flexShrink: 0 }} />
          {label}
          <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 9, padding: '0 1.25rem' }}>
          {items.map(t => (
            <TaskCard
              key={t.id}
              task={t}
              onToggle={toggleTask}
              onToggleSub={toggleSub}
              onAddSub={addSub}
              onDelete={deleteTask}
            />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div style={{
      minHeight: '100dvh',
      background: 'var(--bg)',
      paddingBottom: '6rem',
    }}>
      {/* Header */}
      <div style={{ padding: '1.5rem 1.25rem 0.5rem' }}>
        <div style={{
          fontSize: 11, fontWeight: 700, color: 'var(--text-muted)',
          letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 4,
        }}>
          {getToday()}
        </div>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: 34, fontWeight: 300, fontStyle: 'italic',
          color: 'var(--text)', lineHeight: 1.1, letterSpacing: '-0.02em',
        }}>
          lo que toca.
        </div>
      </div>

      {/* Momentum bar */}
      <div style={{
        margin: '1rem 1.25rem',
        background: 'var(--white)',
        borderRadius: 'var(--radius-lg)',
        padding: '13px 16px',
        display: 'flex', alignItems: 'center', gap: 14,
        border: '1px solid var(--border)',
      }}>
        <svg width="48" height="48" viewBox="0 0 48 48" style={{ flexShrink: 0 }}>
          <circle cx="24" cy="24" r="19" fill="none" stroke="var(--border)" strokeWidth="4.5"/>
          <circle
            cx="24" cy="24" r="19" fill="none"
            stroke={momentum.arc}
            strokeWidth="4.5"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
            transform="rotate(-90 24 24)"
            style={{ transition: 'stroke-dashoffset 0.6s ease, stroke 0.4s ease' }}
          />
        </svg>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>{momentum.big}</div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2, fontWeight: 500 }}>
            {done} de {total} completadas
          </div>
        </div>
        <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--text)' }}>{pct}%</div>
      </div>

      {/* Task sections */}
      {inProgress.length > 0 && renderSection('en marcha · completa estas primero', '#7BB8F5', inProgress)}
      {renderSection('hábitos', '#F4A7C3', habitos)}
      {renderSection('trabajo', '#A8D8A8', trabajo)}
      {renderSection('personal', '#FFD97D', personal)}

      {/* Completed tasks toggle */}
      {doneTasks.length > 0 && (
        <div style={{ padding: '1.25rem 1.25rem 0' }}>
          <button
            onClick={() => setShowDone(v => !v)}
            style={{
              fontSize: 12, fontWeight: 700,
              color: 'var(--text-muted)',
              background: 'none', border: 'none',
              cursor: 'pointer', letterSpacing: '0.04em',
              display: 'flex', alignItems: 'center', gap: 6,
            }}
          >
            <span style={{ transform: showDone ? 'rotate(90deg)' : 'rotate(0deg)', display: 'inline-block', transition: 'transform 0.2s' }}>›</span>
            {doneTasks.length} completada{doneTasks.length !== 1 ? 's' : ''}
          </button>
          {showDone && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9, marginTop: 10 }}>
              {doneTasks.map(t => (
                <TaskCard
                  key={t.id}
                  task={t}
                  onToggle={toggleTask}
                  onToggleSub={toggleSub}
                  onAddSub={addSub}
                  onDelete={deleteTask}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Empty state */}
      {tasks.length === 0 && (
        <div style={{
          textAlign: 'center', padding: '3rem 2rem',
          color: 'var(--text-muted)', animation: 'fadeIn 0.4s ease',
        }}>
          <div style={{ fontSize: 36, marginBottom: 12 }}>✦</div>
          <div style={{ fontSize: 16, fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, marginBottom: 6 }}>
            hoy no toca nada
          </div>
          <div style={{ fontSize: 13, fontWeight: 500 }}>
            añade tu primera tarea abajo
          </div>
        </div>
      )}

      {/* FAB Add button */}
      <div style={{
        position: 'fixed', bottom: 32, left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 30,
      }}>
        <button
          onClick={() => setShowAdd(true)}
          style={{
            background: 'var(--text)',
            color: 'var(--white)',
            border: 'none',
            borderRadius: 100,
            padding: '14px 28px',
            fontSize: 14, fontWeight: 700,
            cursor: 'pointer',
            boxShadow: '0 4px 20px rgba(0,0,0,0.18)',
            fontFamily: 'var(--font-sans)',
            display: 'flex', alignItems: 'center', gap: 8,
            transition: 'transform 0.15s',
            whiteSpace: 'nowrap',
          }}
        >
          <span style={{ fontSize: 20, lineHeight: 1 }}>+</span>
          nueva tarea
        </button>
      </div>

      {/* Add sheet */}
      {showAdd && <AddSheet onAdd={addTask} onClose={() => setShowAdd(false)} />}
    </div>
  )
}
