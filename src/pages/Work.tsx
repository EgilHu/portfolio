import { Link } from 'react-router'
import { MediaBlock } from '@/components/MediaBlock'
import { positions, profile, statusMeta, works, type WorkItem } from '@/data/content'

/** Projects that link to a published case study page or an external site */
const caseStudyLinks: Record<string, string> = {
  sap: '/work/sap',
  'just-dance-party': 'https://jdm.qq.com/',
  // Case study pages temporarily replaced by PDF decks (backup tag: backup-full-casestudy)
  'stellar-synthesizer': `${import.meta.env.BASE_URL}pdf/stellar-synthesizer.pdf`,
  'the-last-play': `${import.meta.env.BASE_URL}pdf/the-last-play.pdf`,
  moodtips: `${import.meta.env.BASE_URL}pdf/moodtips.pdf`,
  'the-hive-sanctuary': `${import.meta.env.BASE_URL}pdf/the-hive-sanctuary.pdf`,
}

function WorkCard({ item }: { item: WorkItem }) {
  const status = statusMeta[item.status]
  const href = caseStudyLinks[item.id]

  const card = (
    <article className="group">
      {item.cover ? (
        <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl transition-transform duration-300 ease-out group-hover:-translate-y-1">
          <img
            src={item.cover}
            alt={`${item.title} cover`}
            loading="lazy"
            className="size-full object-cover"
          />
        </div>
      ) : (
        <MediaBlock
          tone={item.tone}
          label={item.title.charAt(0)}
          className="aspect-[16/9] w-full rounded-2xl transition-transform duration-300 ease-out group-hover:-translate-y-1"
        />
      )}
      {/* Meta row: Status | Category | Type */}
      <div className="mt-3.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-xs text-muted-foreground">
        <span>{status.label}</span>
        {item.category && (
          <>
            <span aria-hidden>|</span>
            <span>{item.category}</span>
          </>
        )}
        <span aria-hidden>|</span>
        <span>{item.type}</span>
      </div>
      {/* Title */}
      <h2 className="mt-1.5 font-display text-lg font-medium leading-snug transition-colors duration-200 group-hover:text-accent">
        {item.title}
      </h2>
      {/* Summary */}
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
    </article>
  )

  if (!href) return card

  // Only case study routes use client-side routing; external sites and PDF
  // decks open in a new tab
  if (!href.startsWith('/work/')) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="block cursor-pointer"
        aria-label={`${item.title} — opens in a new tab`}
      >
        {card}
      </a>
    )
  }

  return (
    <Link to={href} className="block cursor-pointer" aria-label={`${item.title} case study`}>
      {card}
    </Link>
  )
}

export default function Work() {
  return (
    <div className="mx-auto max-w-[88rem] px-5 md:px-10">
      <div className="pb-24 pt-36 md:pt-44 lg:flex lg:gap-14 xl:gap-16">
        {/* Left column — intro, sticky on desktop */}
        <aside className="mb-16 shrink-0 lg:mb-0 lg:w-64 xl:w-72">
          <div className="lg:sticky lg:top-36">
            <h1
              id="hero-tagline"
              className="text-balance font-display text-3xl leading-[1.3] tracking-tight md:text-4xl"
            >
              {profile.tagline}
            </h1>

            <dl className="mt-10 space-y-2.5 text-sm">
              <div className="flex items-baseline gap-2.5">
                <dt className="shrink-0 text-xs uppercase tracking-[0.15em] text-accent">
                  Current
                </dt>
                <dd className="text-foreground">
                  {positions.current.role} <span className="text-muted-foreground">@</span>{' '}
                  {positions.current.org}
                </dd>
              </div>
              <span className="block h-px w-10 bg-border" aria-hidden />
              <div className="flex items-baseline gap-2.5">
                <dt className="shrink-0 text-xs uppercase tracking-[0.15em] text-muted-foreground">
                  Prev
                </dt>
                <dd className="text-muted-foreground">
                  {positions.previous.role} <span>@</span> {positions.previous.org}
                </dd>
              </div>
            </dl>
          </div>
        </aside>

        {/* Right column — even two-column gallery, all thumbnails 16:9 */}
        <section
          id="gallery"
          className="grid flex-1 scroll-mt-24 grid-cols-1 gap-x-5 gap-y-9 sm:grid-cols-2"
        >
          {works.filter((item) => !item.hidden).map((item) => (
            <WorkCard key={item.id} item={item} />
          ))}
        </section>
      </div>
    </div>
  )
}
