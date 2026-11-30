import { useEffect, useRef, useState } from 'react'
import './avatar.css'
import portrait from '../assets/Images/portrait.svg'
import photo from '../assets/Images/harshal.jpg'

const LINES = [
  'Namaskar! 🙏',
  'I build full-stack web apps.',
  'Now building Axiom Sales CRM.',
  'Take a look at my work!',
]

const clamp = (v, min, max) => Math.min(max, Math.max(min, v))

// Eye geometry in the portrait's own coordinate space (377 x 318),
// measured from the CV photo.
const EYES = [
  { id: 'L', cx: 165.6, cy: 118.9 },
  { id: 'R', cx: 218.7, cy: 119.9 },
]
const LENSES = [
  { id: 'L', cx: 165.4, cy: 125.4, r: 17.6 },
  { id: 'R', cx: 218.9, cy: 125.6, r: 17.8 },
]

/*
  Animated character made from the CV photo: the photo was traced into a vector
  portrait (portrait.svg); the eyes, blink, glasses glint and mouth are live SVG
  layers drawn on top of it.
  - the head turns toward the cursor (3D tilt) and the eyes look at it
  - blinks, gentle breathing, glint sweeping across the glasses
  - click to make it talk; "see the real me" swaps in the original photo
*/
export default function Avatar() {
  const root = useRef(null)
  const timer = useRef(null)
  const [line, setLine] = useState(0)
  const [bubble, setBubble] = useState(false)
  const [talking, setTalking] = useState(false)
  const [real, setReal] = useState(false)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const move = (e) => {
      const r = el.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height * 0.35
      const nx = clamp((e.clientX - cx) / (window.innerWidth / 2), -1, 1)
      const ny = clamp((e.clientY - cy) / (window.innerHeight / 2), -1, 1)
      el.style.setProperty('--nx', nx.toFixed(3))
      el.style.setProperty('--ny', ny.toFixed(3))
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  useEffect(() => () => clearTimeout(timer.current), [])

  const talk = () => {
    setLine(bubble ? (line + 1) % LINES.length : 0)
    setBubble(true)
    setTalking(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setTalking(false), 1800)
  }

  return (
    <div className="avatar" ref={root}>
      <div className="av-halo" aria-hidden="true" />

      <button
        type="button"
        className="avatar-hit"
        onClick={talk}
        aria-label="Talk to the animated avatar of Harshal"
      >
        <div className={`av-bob${real ? ' is-hidden' : ''}`}>
          <div className="av-rig">
            <img className="av-img" src={portrait} alt="Animated portrait of Harshal Mohadikar" draggable="false" />

            <svg className="av-overlay" viewBox="0 0 377 318" aria-hidden="true">
              <defs>
                <linearGradient id="av-lidshade" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#2a160f" stopOpacity=".55" />
                  <stop offset=".55" stopColor="#2a160f" stopOpacity="0" />
                </linearGradient>
                {EYES.map((e) => (
                  <clipPath key={e.id} id={`av-eye${e.id}`}>
                    <ellipse cx={e.cx} cy={e.cy} rx="7.7" ry="4.4" />
                  </clipPath>
                ))}
                {LENSES.map((l) => (
                  <clipPath key={l.id} id={`av-lens${l.id}`}>
                    <circle cx={l.cx} cy={l.cy} r={l.r} />
                  </clipPath>
                ))}
              </defs>

              {EYES.map((e) => (
                <g key={e.id}>
                  <ellipse cx={e.cx} cy={e.cy} rx="8.3" ry="4.9" fill="#8a5f4e" />
                  <ellipse cx={e.cx} cy={e.cy} rx="7.7" ry="4.4" fill="#D6C6BB" />
                  <g clipPath={`url(#av-eye${e.id})`}>
                    <g className="av-pupil">
                      <circle cx={e.cx} cy={e.cy} r="3.9" fill="#4B2F20" />
                      <circle cx={e.cx} cy={e.cy} r="2.1" fill="#120A07" />
                      <circle cx={e.cx + 1.3} cy={e.cy - 1.3} r=".95" fill="#fff" opacity=".95" />
                    </g>
                    <rect x={e.cx - 9} y={e.cy - 5} width="18" height="6" fill="url(#av-lidshade)" />
                  </g>
                  <path
                    d={`M${e.cx - 8.3} ${e.cy + 0.6} Q${e.cx} ${e.cy - 7} ${e.cx + 8.3} ${e.cy + 0.6}`}
                    stroke="#25130d" strokeWidth="1.25" fill="none" strokeLinecap="round"
                  />
                  <ellipse className="av-lid" cx={e.cx} cy={e.cy - 0.6} rx="9.1" ry="5.8" fill="#B87C62" />
                  <path className="av-closed" d={`M${e.cx - 7.6} ${e.cy + 0.4} Q${e.cx} ${e.cy + 2.8} ${e.cx + 7.6} ${e.cy + 0.4}`} stroke="#3a2118" strokeWidth="1" fill="none" strokeLinecap="round" />
                </g>
              ))}

              {LENSES.map((l, i) => (
                <g key={l.id} clipPath={`url(#av-lens${l.id})`}>
                  <rect className={`av-glint${i ? ' av-glint-r' : ''}`} x={l.cx - 24} y={l.cy - 22} width="6" height="44" fill="#fff" opacity=".5" />
                </g>
              ))}

              <g className={`av-mouth${talking ? ' is-talking' : ''}`}>
                <ellipse cx="189.6" cy="171.8" rx="9.2" ry="5.6" fill="#3a1212" />
                <path d="M181.6 169.6 Q189.6 167.4 197.6 169.6 L197 171.4 Q189.6 169.8 182.2 171.4 Z" fill="#f2ece6" />
                <ellipse cx="189.6" cy="174.4" rx="5" ry="2.1" fill="#b3524e" />
              </g>
            </svg>
          </div>
        </div>

        <img
          className={`av-photo${real ? ' is-shown' : ''}`}
          src={photo}
          alt="Photo of Harshal Mohadikar in a black blazer and glasses"
          width="377"
          height="377"
        />
      </button>

      <p className={`av-bubble${bubble ? ' is-open' : ''}`} aria-live="polite">
        {bubble ? LINES[line] : ''}
      </p>

      <button
        type="button"
        className="av-toggle"
        onClick={() => setReal((v) => !v)}
        aria-pressed={real}
      >
        {real ? 'back to character' : 'see the real me'}
      </button>
    </div>
  )
}
