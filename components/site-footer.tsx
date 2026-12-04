import { ArrowUp } from 'lucide-react'
import { profile } from '@/lib/portfolio-data'

const footerLinkClass =
  'font-body text-label-md text-on-surface-variant transition-colors hover:text-on-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-violet'

export function SiteFooter() {
  return (
    <footer className="border-t border-outline-variant bg-surface-dim">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
        <div className="flex items-center gap-3">
          <span className="font-display text-title-lg text-on-surface">
            HK<span className="text-electric-violet">.</span>
          </span>
          <span className="font-body text-body-sm text-on-surface-variant">
            © 2026 {profile.name}. All rights reserved.
          </span>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-5">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className={footerLinkClass}>
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={footerLinkClass}>
            LinkedIn
          </a>
          <a href={profile.credly} target="_blank" rel="noopener noreferrer" className={footerLinkClass}>
            Credly
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-1 font-body text-label-md text-electric-violet-light transition-colors hover:text-on-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-violet"
          >
            <span>Back to Top</span>
            <ArrowUp aria-hidden="true" className="size-4" />
          </a>
        </nav>
      </div>
    </footer>
  )
}
