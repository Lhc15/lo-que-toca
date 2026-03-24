import { useState } from 'react'

const styles = {
  wrap: {
    minHeight: '100dvh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2rem 1.5rem',
    background: 'var(--bg)',
    animation: 'fadeIn 0.4s ease',
  },
  logo: {
    fontFamily: 'var(--font-display)',
    fontSize: '42px',
    fontWeight: 300,
    fontStyle: 'italic',
    color: 'var(--text)',
    marginBottom: '6px',
    letterSpacing: '-0.02em',
  },
  sub: {
    fontSize: '13px',
    color: 'var(--text-muted)',
    fontWeight: 500,
    marginBottom: '3rem',
    letterSpacing: '0.02em',
  },
  card: {
    background: 'var(--white)',
    borderRadius: 'var(--radius-xl)',
    padding: '2rem 1.5rem',
    width: '100%',
    maxWidth: '340px',
    border: '1px solid var(--border)',
  },
  label: {
    fontSize: '11px',
    fontWeight: 700,
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    color: 'var(--text-muted)',
    marginBottom: '8px',
    display: 'block',
  },
  input: {
    width: '100%',
    border: '1.5px solid var(--border)',
    borderRadius: 'var(--radius-md)',
    padding: '14px 16px',
    fontSize: '18px',
    color: 'var(--text)',
    background: 'var(--bg)',
    outline: 'none',
    letterSpacing: '0.2em',
    textAlign: 'center',
    transition: 'border-color 0.2s',
  },
  btn: {
    marginTop: '1.25rem',
    width: '100%',
    background: 'var(--text)',
    color: 'var(--white)',
    border: 'none',
    borderRadius: 'var(--radius-md)',
    padding: '15px',
    fontSize: '15px',
    fontWeight: 700,
    cursor: 'pointer',
    transition: 'opacity 0.15s, transform 0.15s',
    fontFamily: 'var(--font-sans)',
  },
  error: {
    marginTop: '12px',
    fontSize: '13px',
    color: 'var(--pink-dark)',
    textAlign: 'center',
    fontWeight: 600,
  },
  hint: {
    marginTop: '1.5rem',
    fontSize: '12px',
    color: 'var(--text-faint)',
    textAlign: 'center',
    lineHeight: 1.5,
  },
}

export default function LoginPage({ onLogin }) {
  const [pw, setPw] = useState('')
  const [error, setError] = useState(false)
  const [shaking, setShaking] = useState(false)

  const check = () => {
    const correct = import.meta.env.VITE_APP_PASSWORD
    if (pw === correct) {
      onLogin()
    } else {
      setError(true)
      setShaking(true)
      setTimeout(() => setShaking(false), 400)
      setTimeout(() => setError(false), 2000)
    }
  }

  const handleKey = (e) => {
    if (e.key === 'Enter') check()
  }

  return (
    <div style={styles.wrap}>
      <div style={styles.logo}>lo que toca.</div>
      <div style={styles.sub}>tu lista, con cabeza</div>

      <div style={{
        ...styles.card,
        transform: shaking ? 'translateX(0)' : undefined,
        animation: shaking ? 'shake 0.4s ease' : undefined,
      }}>
        <style>{`
          @keyframes shake {
            0%,100%{transform:translateX(0)}
            20%{transform:translateX(-8px)}
            40%{transform:translateX(8px)}
            60%{transform:translateX(-5px)}
            80%{transform:translateX(5px)}
          }
          .pw-input:focus { border-color: var(--pink-mid) !important; }
          .login-btn:active { opacity: 0.7; transform: scale(0.98); }
        `}</style>
        <label style={styles.label}>contraseña</label>
        <input
          className="pw-input"
          style={styles.input}
          type="password"
          value={pw}
          onChange={e => setPw(e.target.value)}
          onKeyDown={handleKey}
          autoFocus
          placeholder="••••••"
        />
        <button
          className="login-btn"
          style={styles.btn}
          onClick={check}
        >
          entrar
        </button>
        {error && <div style={styles.error}>contraseña incorrecta</div>}
      </div>

      <div style={styles.hint}>
        acceso desde cualquier dispositivo<br />con la misma contraseña
      </div>
    </div>
  )
}
