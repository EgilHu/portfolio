import { bio, experience, socials } from '@/data/content'
import portrait from '@/assets/about-portrait.jpg'

export default function About() {
  const [email, linkedin] = socials

  return (
    <div className="mx-auto max-w-[88rem] px-5 md:px-10">
      {/* Intro — heading + bio & circular portrait side by side + contact links */}
      <section className="pb-20 pt-36 md:pt-44">
        <h1 className="font-display text-4xl font-medium tracking-tight md:text-5xl">
          About
        </h1>

        <div className="mt-12 flex flex-col items-center gap-10 md:flex-row md:items-center md:justify-between md:gap-16">
          <div className="flex-1">
            <div className="space-y-5 border-l-2 border-border pl-6 text-lg leading-relaxed text-foreground">
              {bio.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-12 flex items-center gap-3 text-sm">
              <a
                href={email.href}
                className="font-medium text-foreground transition-colors hover:text-accent"
              >
                {email.label}
              </a>
              <span className="text-border" aria-hidden>
                /
              </span>
              <a
                href={linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground transition-colors hover:text-accent"
              >
                {linkedin.label}
              </a>
            </div>
          </div>

          <img
            src={portrait}
            alt="Portrait of Qingxi"
            className="aspect-square w-[157px] shrink-0 rounded-full object-cover md:w-[202px]"
            loading="lazy"
          />
        </div>
      </section>

      {/* Experience — period / title / org only, kept simple */}
      <section className="border-t border-border py-16 md:py-20">
        <h2 className="font-display text-3xl font-medium tracking-tight md:text-4xl">
          Experience
        </h2>
        <div className="mt-10 divide-y divide-border border-y border-border">
          {experience.map((e) => (
            <div
              key={e.period + e.role}
              className="grid grid-cols-1 gap-1 py-5 md:grid-cols-12 md:items-baseline md:gap-8"
            >
              <p className="text-sm tabular-nums text-muted-foreground md:col-span-4">{e.period}</p>
              <p className="font-medium md:col-span-4">{e.role}</p>
              <p className="text-sm text-muted-foreground md:col-span-4">{e.org}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
