import { toneClass, type Tone } from '@/data/content'

/**
 * Placeholder media block — a tonal gradient panel shown until real
 * project imagery is dropped in. Pass `label` for the big serif glyph.
 */
export function MediaBlock({
  tone,
  label,
  className = '',
}: {
  tone: Tone
  label: string
  className?: string
}) {
  return (
    <div
      aria-hidden
      className={`relative overflow-hidden bg-gradient-to-br ${toneClass[tone]} ${className}`}
    >
      <span className="absolute inset-0 flex items-center justify-center font-display text-7xl font-medium text-white/25 md:text-8xl">
        {label}
      </span>
      <span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.18),transparent_55%)]" />
    </div>
  )
}
