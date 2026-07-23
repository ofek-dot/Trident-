import { useEffect, useRef, useState } from 'react'
import './App.css'

type Status = 'empty' | 'active' | 'done'

interface FocusState {
  text: string
  done: boolean
  /** ISO date (YYYY-MM-DD) the focus was set for. */
  day: string
}

const STORAGE_KEY = 'trident.focus.v1'

function today(): string {
  return new Date().toISOString().slice(0, 10)
}

function load(): FocusState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as FocusState
    // A focus only counts for the day it was set. New day → fresh start.
    if (parsed.day !== today()) return null
    return parsed
  } catch {
    return null
  }
}

export default function App() {
  const [focus, setFocus] = useState<FocusState | null>(() => load())
  const [draft, setDraft] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  const status: Status = !focus ? 'empty' : focus.done ? 'done' : 'active'

  useEffect(() => {
    if (focus) localStorage.setItem(STORAGE_KEY, JSON.stringify(focus))
    else localStorage.removeItem(STORAGE_KEY)
  }, [focus])

  useEffect(() => {
    if (status === 'empty') inputRef.current?.focus()
  }, [status])

  function commit() {
    const text = draft.trim()
    if (!text) return
    setFocus({ text, done: false, day: today() })
    setDraft('')
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <svg className="brand__mark" viewBox="0 0 32 32" width={28} height={28} aria-hidden="true">
            <rect width="32" height="32" rx="7" fill="var(--brand)" />
            <g fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 26V10" />
              <path d="M8 13V8l3 4M24 13V8l-3 4" />
              <path d="M16 10l-4-3M16 10l4-3" />
              <path d="M13 26h6" />
            </g>
          </svg>
          <span className="brand__name">Trident</span>
        </div>
        <span className="brand__tag">Today’s one thing</span>
      </header>

      <main className="stage">
        <section className="card" aria-live="polite">
          {status === 'empty' && (
            <div className="panel">
              <h1 className="headline">What’s the one thing you’ll finish today?</h1>
              <p className="sub">Pick a single focus. Everything else can wait.</p>
              <div className="inputrow">
                <input
                  ref={inputRef}
                  className="field"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && commit()}
                  placeholder="e.g. Ship the landing page"
                  aria-label="Your one focus for today"
                  maxLength={120}
                />
                <button className="btn btn--primary" onClick={commit} disabled={!draft.trim()}>
                  Set my focus
                </button>
              </div>
            </div>
          )}

          {status === 'active' && focus && (
            <div className="panel">
              <p className="eyebrow">Today, you’re focused on</p>
              <h1 className="focus-text">{focus.text}</h1>
              <div className="actions">
                <button
                  className="btn btn--primary btn--lg"
                  onClick={() => setFocus({ ...focus, done: true })}
                >
                  ✓ Mark it done
                </button>
                <button className="btn btn--ghost" onClick={() => setFocus(null)}>
                  Change
                </button>
              </div>
            </div>
          )}

          {status === 'done' && focus && (
            <div className="panel panel--center">
              <div className="celebrate" aria-hidden="true">✓</div>
              <h1 className="headline">Done.</h1>
              <p className="done-text">{focus.text}</p>
              <button className="btn btn--primary" onClick={() => setFocus(null)}>
                Set another
              </button>
            </div>
          )}
        </section>

        <ol className="steps" aria-label="How Trident works">
          <li className={status !== 'empty' ? 'steps__item is-past' : 'steps__item is-now'}>
            <span className="steps__dot" /> Capture one thing
          </li>
          <li className={status === 'active' ? 'steps__item is-now' : status === 'done' ? 'steps__item is-past' : 'steps__item'}>
            <span className="steps__dot" /> Stay focused
          </li>
          <li className={status === 'done' ? 'steps__item is-now' : 'steps__item'}>
            <span className="steps__dot" /> Finish it
          </li>
        </ol>
      </main>
    </div>
  )
}
