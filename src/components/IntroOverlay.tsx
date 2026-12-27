import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { profile } from '@/data/content'

const TYPE_MS = 55 // per character
const HOLD_MS = 3500 // pause after the line is fully typed
const MOVE_MS = 1100 // flight to the Work page sidebar
const FADE_MS = 450
const ZOOM = 1.12 // how much larger the intro line starts vs. its final size (70% of the original 1.6)

/**
 * Opening sequence for the Work page: the tagline types itself out
 * centre-stage, holds, then flies into its place in the sidebar.
 * Plays once per session; skipped with reduced-motion or on other routes.
 */
export function IntroOverlay() {
  const text = profile.tagline
  const [gone, setGone] = useState(
    () =>
      typeof window === 'undefined' ||
      sessionStorage.getItem('intro-played') === '1' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  /** Initial box: font size + width chosen so wrapping matches the final h1 exactly */
  const [box, setBox] = useState<{ fontSize: number; width: number } | null>(null)
  const [typed, setTyped] = useState(0)
  const [moveStyle, setMoveStyle] = useState<CSSProperties>({})
  const [showCaret, setShowCaret] = useState(true)
  const [fading, setFading] = useState(false)
  const textRef = useRef<HTMLDivElement>(null)

  // Mark as played + lock scroll while the overlay is up
  useEffect(() => {
    if (gone) return
    sessionStorage.setItem('intro-played', '1')
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [gone])

  // Measure the real hero line once fonts are ready, then start typing
  useEffect(() => {
    if (gone) return
    let cancelled = false
    document.fonts.ready.then(() => {
      if (cancelled) return
      const target = document.getElementById('hero-tagline')
      if (!target) {
        setGone(true)
        return
      }
      const rect = target.getBoundingClientRect()
      const finalSize = parseFloat(getComputedStyle(target).fontSize) || 36
      const maxZoom = (window.innerWidth - 48) / rect.width // keep the big line on-screen
      const zoom = Math.max(1, Math.min(ZOOM, maxZoom))
      setBox({ fontSize: finalSize * zoom, width: rect.width * zoom })
    })
    return () => {
      cancelled = true
    }
  }, [gone])

  // Typewriter, then hold, then fly to the sidebar
  useEffect(() => {
    if (gone || !box) return
    if (typed < text.length) {
      const t = window.setTimeout(() => setTyped((v) => v + 1), TYPE_MS)
      return () => window.clearTimeout(t)
    }
    const t = window.setTimeout(startMove, HOLD_MS)
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [typed, box, gone])

  function startMove() {
    const el = textRef.current
    const target = document.getElementById('hero-tagline')
    if (!el || !target || !box) {
      finish()
      return
    }
    const from = el.getBoundingClientRect()
    const to = target.getBoundingClientRect()
    const finalSize = parseFloat(getComputedStyle(target).fontSize) || 36
    setShowCaret(false)
    setMoveStyle({
      width: to.width,
      fontSize: finalSize,
      transform: `translate(${to.left - from.left}px, ${to.top - from.top}px)`,
      transition: `transform ${MOVE_MS}ms cubic-bezier(0.65, 0, 0.35, 1), font-size ${MOVE_MS}ms cubic-bezier(0.65, 0, 0.35, 1), width ${MOVE_MS}ms cubic-bezier(0.65, 0, 0.35, 1)`,
    })
    window.setTimeout(finish, MOVE_MS + 80)
  }

  function finish() {
    setFading(true)
    window.setTimeout(() => setGone(true), FADE_MS)
  }

  if (gone) return null

  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-[60] bg-background transition-opacity ease-out ${
        fading ? 'opacity-0' : 'opacity-100'
      }`}
      style={{ transitionDuration: `${FADE_MS}ms` }}
    >
      <div className="flex size-full items-center justify-center px-6">
        <div
          ref={textRef}
          className="font-display leading-[1.3] tracking-tight"
          style={{
            fontSize: box?.fontSize,
            width: box?.width,
            visibility: box ? 'visible' : 'hidden',
            ...moveStyle,
          }}
        >
          {text.slice(0, typed)}
          {showCaret && box && (
            <span className="intro-caret" aria-hidden>
              |
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
