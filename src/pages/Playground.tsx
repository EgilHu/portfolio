import { useState } from 'react'
import { MediaBlock } from '@/components/MediaBlock'
import { playground, type PlaygroundKind } from '@/data/content'

const filters: { id: 'all' | PlaygroundKind; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'digital', label: 'Digital' },
  { id: 'craft', label: 'Craft' },
]

export default function Playground() {
  const [filter, setFilter] = useState<'all' | PlaygroundKind>('all')
  const items = playground.filter((p) => filter === 'all' || p.kind === filter)

  return (
    <div className="mx-auto max-w-6xl px-5 md:px-8">
      <section className="pb-12 pt-36 md:pb-16 md:pt-44">
        <p className="mb-5 text-sm uppercase tracking-[0.2em] text-accent">Playground</p>
        <h1 className="max-w-3xl text-balance font-display text-5xl font-medium leading-[1.05] tracking-tight md:text-6xl">
          Small experiments, side quests & things made by hand<span className="text-accent">.</span>
        </h1>
        <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">
          A looser shelf of the studio — generative sketches, motion loops, ceramics, print and
          textile. No clients, just curiosity.
        </p>
      </section>

      {/* Filter */}
      <div className="mb-10 flex gap-2" role="group" aria-label="Filter projects">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            aria-pressed={filter === f.id}
            className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors duration-200 ${
              filter === f.id
                ? 'border-accent bg-accent text-accent-foreground'
                : 'border-border bg-card text-muted-foreground hover:border-accent hover:text-accent'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <section className="grid grid-cols-1 gap-6 pb-24 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <article
            key={item.id}
            className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-transform duration-300 ease-out hover:-translate-y-1"
          >
            <MediaBlock tone={item.tone} label={item.title.charAt(0)} className="aspect-[4/3] w-full" />
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="font-display text-lg font-medium leading-snug transition-colors duration-200 group-hover:text-accent">
                  {item.title}
                </h2>
                <span className="shrink-0 text-xs text-muted-foreground">{item.year}</span>
              </div>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {item.summary}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-secondary px-2.5 py-1 text-xs text-secondary-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
