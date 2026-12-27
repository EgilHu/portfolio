import { ArrowRight } from 'lucide-react'
import { socials } from '@/data/content'

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70">
      <div className="mx-auto flex max-w-[88rem] flex-col gap-3 px-5 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between md:px-10">
        <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
          Find me
          <ArrowRight className="size-3.5 text-accent" aria-hidden />
        </span>
        <nav className="flex items-center gap-5" aria-label="Social links">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              {...(s.href.startsWith('mailto:')
                ? {}
                : { target: '_blank', rel: 'noopener noreferrer' })}
              className="transition-colors duration-200 hover:text-accent"
            >
              {s.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
