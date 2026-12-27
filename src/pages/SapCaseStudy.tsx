import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel'
import {
  type CaseStudy,
  type CaseStudyBlock,
  type CaseStudyImage,
} from '@/data/content'

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-')

interface NavEntry {
  id: string
  label: string
  children: { id: string; label: string }[]
}

/** Two-level nav: sections + their subheadings */
function buildNav(cs: CaseStudy): NavEntry[] {
  return cs.sections.map((s) => ({
    id: slugify(s.heading),
    label: s.heading,
    children: s.blocks
      .filter((b): b is Extract<CaseStudyBlock, { type: 'subheading' }> => b.type === 'subheading')
      .map((b) => ({ id: `${slugify(s.heading)}-${slugify(b.text)}`, label: b.text })),
  }))
}

function jumpTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

/** Left rail navigator — tracks scroll position, jumps to sections */
function SideNav({ navItems }: { navItems: NavEntry[] }) {
  const [active, setActive] = useState<string>(navItems[0]?.id ?? '')
  const allNavIds = navItems.flatMap((s) => [s.id, ...s.children.map((c) => c.id)])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-20% 0px -70% 0px' },
    )
    for (const id of allNavIds) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  const isSectionActive = (entry: NavEntry) =>
    active === entry.id || entry.children.some((c) => c.id === active)

  return (
    <nav aria-label="Case study sections" className="hidden w-48 shrink-0 lg:block">
      <div className="sticky top-0 flex h-screen items-center">
        <ul className="space-y-3">
          {navItems.map((item) => {
            const sectionActive = isSectionActive(item)
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => jumpTo(item.id)}
                  aria-current={active === item.id ? 'true' : undefined}
                  className={`flex cursor-pointer items-center gap-2.5 text-left text-xs transition-colors duration-200 ${
                    sectionActive ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <span
                    className={`h-px shrink-0 transition-all duration-200 ${
                      sectionActive ? 'w-5 bg-accent' : 'w-2.5 bg-border'
                    }`}
                    aria-hidden
                  />
                  {item.label}
                </button>
                {item.children.length > 0 && (
                  <ul
                    className={`ml-[1.35rem] mt-2 space-y-2 overflow-hidden border-l border-border pl-3 transition-all duration-300 ${
                      sectionActive ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    {item.children.map((child) => (
                      <li key={child.id}>
                        <button
                          type="button"
                          onClick={() => jumpTo(child.id)}
                          aria-current={active === child.id ? 'true' : undefined}
                          className={`cursor-pointer text-left text-xs transition-colors duration-200 ${
                            active === child.id
                              ? 'text-accent'
                              : 'text-muted-foreground hover:text-foreground'
                          }`}
                        >
                          {child.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}

/** Swipeable image carousel with arrows + dot indicators; supports N images per slide */
function ImageCarousel({
  images,
  perSlide = 1,
}: {
  images: CaseStudyImage[]
  perSlide?: number
}) {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)

  const slides: CaseStudyImage[][] = []
  for (let i = 0; i < images.length; i += perSlide) {
    slides.push(images.slice(i, i + perSlide))
  }

  useEffect(() => {
    if (!api) return
    const onSelect = () => setCurrent(api.selectedScrollSnap())
    api.on('select', onSelect)
    onSelect()
    return () => {
      api.off('select', onSelect)
    }
  }, [api])

  return (
    <div>
      <Carousel setApi={setApi} opts={{ loop: true }}>
        <CarouselContent>
          {slides.map((group) => (
            <CarouselItem key={group[0].src}>
              <div
                className={`grid gap-4 ${
                  perSlide > 2 ? 'grid-cols-3' : perSlide > 1 ? 'grid-cols-2' : 'grid-cols-1'
                }`}
              >
                {group.map((img) => (
                  <img
                    key={img.src}
                    src={img.src}
                    alt={img.alt}
                    className="w-full rounded-lg"
                    loading="lazy"
                    draggable={false}
                  />
                ))}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-3 size-10 border-none bg-background/85 shadow-md backdrop-blur transition-colors hover:bg-background hover:text-accent" />
        <CarouselNext className="right-3 size-10 border-none bg-background/85 shadow-md backdrop-blur transition-colors hover:bg-background hover:text-accent" />
      </Carousel>
      <div className="mt-4 flex items-center justify-center gap-2">
        {slides.map((group, i) => (
          <button
            key={group[0].src}
            type="button"
            onClick={() => api?.scrollTo(i)}
            aria-label={`Go to slide ${i + 1} of ${slides.length}`}
            aria-current={i === current ? 'true' : undefined}
            className={`size-1.5 cursor-pointer rounded-full transition-all duration-200 ${
              i === current ? 'w-5 bg-accent' : 'bg-border hover:bg-muted-foreground'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

/** Images span the full content width */
function ImageBlock({ block }: { block: Extract<CaseStudyBlock, { type: 'images' }> }) {
  return (
    <figure className="w-full">
      {block.label && (
        <figcaption className="mb-3 text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
          {block.label}
        </figcaption>
      )}
      {block.carousel ? (
        <ImageCarousel images={block.items} perSlide={block.perSlide} />
      ) : (
        <div
          className={`grid grid-cols-1 gap-4 ${block.items.length > 1 ? 'sm:grid-cols-2' : ''}`}
        >
          {block.items.map((img) => (
            <img
              key={img.src}
              src={img.src}
              alt={img.alt}
              className="w-full rounded-lg"
              loading="lazy"
            />
          ))}
        </div>
      )}
    </figure>
  )
}

/** Interactive persona picker — list on the left, detail panel on the right */
function PersonaSwitcher({ block }: { block: Extract<CaseStudyBlock, { type: 'personas' }> }) {
  const firstAvailable = block.items.find((p) => !p.upcoming) ?? block.items[0]
  const [activeId, setActiveId] = useState(firstAvailable.id)
  const active = block.items.find((p) => p.id === activeId) ?? firstAvailable

  return (
    <div>
      {block.description && (
        <p className="mb-5 leading-relaxed text-muted-foreground">{block.description}</p>
      )}
      <div className="flex flex-col gap-4 md:flex-row md:items-start">
        {/* Persona list */}
        <div
          className="flex shrink-0 gap-3 overflow-x-auto md:w-64 md:flex-col md:overflow-visible"
          role="tablist"
          aria-label="Personas"
        >
          {block.items.map((p) => {
            const isActive = p.id === active.id
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                disabled={p.upcoming}
                onClick={() => setActiveId(p.id)}
                className={`flex min-w-52 items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-200 ${
                  isActive
                    ? 'border-accent bg-card shadow-sm'
                    : p.upcoming
                      ? 'cursor-not-allowed border-border bg-secondary/50'
                      : 'cursor-pointer border-border bg-card shadow-sm hover:border-accent/50'
                }`}
              >
                <img
                  src={p.avatar}
                  alt=""
                  className={`size-14 shrink-0 rounded-full object-cover ${
                    p.upcoming ? 'opacity-50 grayscale' : ''
                  }`}
                  loading="lazy"
                />
                <span className="min-w-0">
                  <span
                    className={`block truncate text-sm font-semibold ${
                      p.upcoming ? 'text-muted-foreground' : 'text-foreground'
                    }`}
                  >
                    {p.name}
                  </span>
                  <span className="block truncate text-xs text-muted-foreground">{p.role}</span>
                  {p.upcoming && (
                    <span className="mt-1.5 inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-medium text-amber-700">
                      Upcoming
                    </span>
                  )}
                </span>
              </button>
            )
          })}
        </div>

        {/* Detail panel — remounts on switch for the transition */}
        <div
          key={active.id}
          className="persona-panel min-w-0 flex-1 rounded-xl border border-border bg-card p-5 md:p-7"
        >
          <div className="flex items-center gap-4">
            <img
              src={active.avatar}
              alt={`Portrait of ${active.name}`}
              className="size-16 rounded-full object-cover"
            />
            <div>
              <p className="font-display text-xl font-semibold tracking-tight">{active.name}</p>
              <p className="text-sm font-medium text-accent">{active.role}</p>
            </div>
          </div>

          {active.tagline && (
            <p className="mt-5 font-medium text-foreground">{active.tagline}</p>
          )}
          {active.quote && (
            <p className="mt-3 leading-relaxed text-muted-foreground">{active.quote}</p>
          )}

          {(active.age || active.techComfort) && (
            <dl className="mt-6 grid grid-cols-1 gap-5 border-t border-border pt-5 sm:grid-cols-2">
              {active.age && (
                <div>
                  <dt className="text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
                    Age
                  </dt>
                  <dd className="mt-1 text-sm text-foreground">{active.age}</dd>
                </div>
              )}
              {active.techComfort && (
                <div>
                  <dt className="text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
                    Tech comfort
                  </dt>
                  <dd className="mt-1 text-sm text-foreground">{active.techComfort}</dd>
                </div>
              )}
            </dl>
          )}

          {(active.painPoints || active.needs) && (
            <div className="mt-6 grid grid-cols-1 gap-6 border-t border-border pt-5 sm:grid-cols-2">
              {active.painPoints && (
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
                    Pain points
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {active.painPoints.map((pt) => (
                      <li key={pt} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
                        <span className="mt-[0.6em] size-1 shrink-0 rounded-full bg-accent" aria-hidden />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {active.needs && (
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
                    Needs from Store AI
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {active.needs.map((n) => (
                      <li key={n} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
                        <span className="mt-[0.6em] size-1 shrink-0 rounded-full bg-accent" aria-hidden />
                        {n}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {active.successMetric && (
            <div className="mt-6 rounded-lg bg-secondary/60 p-4">
              <p className="text-xs font-medium uppercase tracking-[0.15em] text-accent">
                Success metric
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground">{active.successMetric}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function Block({
  block,
  sectionId,
}: {
  block: CaseStudyBlock
  sectionId: string
}) {
  switch (block.type) {
    case 'subheading':
      return (
        <h3
          id={`${sectionId}-${slugify(block.text)}`}
          className="scroll-mt-28 text-lg font-semibold tracking-tight text-foreground"
        >
          {block.text}
        </h3>
      )

    case 'paragraphs':
      return (
        <div className="space-y-4 leading-relaxed text-muted-foreground">
          {block.items.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      )

    case 'bullets':
      return block.plain ? (
        <div className="space-y-5">
          {block.items.map((item) => (
            <div key={item.lead ?? item.text.slice(0, 24)}>
              {item.lead && <p className="font-semibold text-foreground">{item.lead}</p>}
              <p className="mt-1 leading-relaxed text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </div>
      ) : (
        <ul className="space-y-3">
          {block.items.map((item) => (
            <li
              key={(item.lead ?? '') + item.text.slice(0, 16)}
              className="flex gap-3 leading-relaxed text-muted-foreground"
            >
              <span className="mt-[0.65em] size-1 shrink-0 rounded-full bg-accent" aria-hidden />
              <span>
                {item.lead && <span className="font-medium text-foreground">{item.lead} </span>}
                {item.text}
              </span>
            </li>
          ))}
        </ul>
      )

    case 'cards':
      return (
        <div
          className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${
            block.items.length % 2 !== 0 ? 'lg:grid-cols-3' : ''
          }`}
        >
          {block.items.map((item) => (
            <div
              key={item.lead}
              className="rounded-xl border border-border bg-card p-5 transition-colors duration-200 hover:border-accent/50"
            >
              <p className="font-medium text-foreground">{item.lead}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </div>
      )

    case 'flow':
      return (
        <ol className="flex flex-col gap-2 md:flex-row md:items-stretch md:gap-0">
          {block.steps.map((step, i) => (
            <li key={step} className="flex flex-col gap-2 md:flex-1 md:flex-row md:items-center">
              <div className="flex-1 rounded-xl border border-border bg-card p-4 transition-colors duration-200 hover:border-accent/50">
                <p className="text-xs font-medium text-accent">{String(i + 1).padStart(2, '0')}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground">{step}</p>
              </div>
              {i < block.steps.length - 1 && (
                <>
                  <ArrowRight className="mx-1 hidden size-4 shrink-0 text-accent md:block" aria-hidden />
                  <ArrowDown className="ml-5 size-4 shrink-0 text-accent md:hidden" aria-hidden />
                </>
              )}
            </li>
          ))}
        </ol>
      )

    case 'stepper':
      return (
        <div className="grid gap-8 md:grid-cols-2 md:gap-10">
          <div className="space-y-4 leading-relaxed text-muted-foreground">
            {block.intro.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <ol className="relative space-y-5 before:absolute before:bottom-4 before:left-[15px] before:top-4 before:w-px before:bg-border">
            {block.items.map((item, i) => (
              <li key={item.lead} className="relative flex items-start gap-4">
                <span
                  className="z-10 flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-background text-sm font-medium text-foreground"
                  aria-hidden
                >
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1 rounded-xl border border-border bg-card p-4 transition-colors duration-200 hover:border-accent/50">
                  <p className="font-medium text-foreground">{item.lead}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {item.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      )

    case 'images':
      return <ImageBlock block={block} />

    case 'scenarios':
      return (
        <ul className="-mx-5 flex gap-3 overflow-x-auto px-5 pb-1 md:mx-0 md:grid md:grid-cols-5 md:overflow-visible md:px-0">
          {block.items.map((s) => (
            <li key={s.label} className="w-36 shrink-0 md:w-auto">
              <img
                src={s.image.src}
                alt={s.image.alt}
                className="aspect-square w-full rounded-lg object-cover"
                loading="lazy"
              />
              <p className="mt-2 text-xs font-medium text-foreground">{s.label}</p>
            </li>
          ))}
        </ul>
      )

    case 'personas':
      return <PersonaSwitcher block={block} />

    case 'table':
      return (
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/50">
                {block.header.map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {block.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) => (
                    <td
                      key={i}
                      className={`px-4 py-3 align-top leading-relaxed ${
                        i === 0 ? 'font-medium text-foreground' : 'text-muted-foreground'
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )

    case 'video':
      return (
        <div className="aspect-video w-full overflow-hidden rounded-lg bg-secondary">
          <iframe
            src={block.embedUrl}
            title={block.title ?? 'Video'}
            className="size-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      )

    case 'note':
      return <p className="text-sm text-muted-foreground/80">{block.text}</p>
  }
}

export default function CaseStudyPage({ cs }: { cs: CaseStudy }) {
  const navItems = buildNav(cs)
  return (
    <div className="mx-auto max-w-[88rem] px-5 md:px-10">
      <div className="lg:flex lg:gap-10">
        <SideNav navItems={navItems} />

        <div className="min-w-0 flex-1">
          {/* Back navigation */}
          <div className="pt-28 md:pt-32">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-accent"
            >
              <ArrowLeft className="size-4" aria-hidden />
              Work
            </Link>
          </div>

          {/* Hero */}
          <section className="pb-14 pt-10 md:pb-20">
            <h1 className="max-w-4xl text-balance font-display text-4xl font-medium leading-[1.1] tracking-tight md:text-6xl">
              {cs.title}
            </h1>

            {/* Status + domain tags, right under the title */}
            <p className="mt-6 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-600/40 bg-emerald-600/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700">
                <span className="size-1.5 rounded-full bg-emerald-600" aria-hidden />
                {cs.status}
              </span>
              {cs.tags?.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center rounded-full border border-blue-600/40 bg-blue-600/10 px-3.5 py-1.5 text-xs font-medium text-blue-700"
                >
                  {t}
                </span>
              ))}
            </p>

            <p className="mt-6 leading-relaxed text-muted-foreground">{cs.intro}</p>

            {/* Hero image — between intro and meta */}
            <img
              src={cs.heroImage.src}
              alt={cs.heroImage.alt}
              className="mt-10 block w-full rounded-lg"
              loading="eager"
            />

            <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-border pt-8 sm:grid-cols-4">
              {cs.meta.map((m) => (
                <div key={m.label}>
                  <dt className="text-xs uppercase tracking-[0.15em] text-accent">{m.label}</dt>
                  <dd className="mt-1.5 text-sm text-foreground">{m.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Sections — accent label top-left, blocks full width */}
          {cs.sections.map((s, i) => (
            <section
              key={s.heading}
              id={slugify(s.heading)}
              className={`scroll-mt-28 py-10 md:py-12 ${i > 0 ? 'border-t border-border' : ''}`}
            >
              <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
                {s.heading}
              </h2>
              <div className="mt-6 space-y-5">
                {s.blocks.map((block, j) => (
                  <Block key={j} block={block} sectionId={slugify(s.heading)} />
                ))}
              </div>
            </section>
          ))}

          {/* Footer nav — back to Work */}
          <div className="pb-24 pt-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-accent"
            >
              <ArrowLeft className="size-4" aria-hidden />
              Back to Work
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
