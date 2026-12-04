import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { secondaryButtonClass } from '@/lib/button-classes'
import { certifications, profile } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'

export function CertificationsSection() {
  return (
    <section id="certifications" className="reveal-on-scroll border-t border-outline-variant bg-surface-container-low">
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:py-24">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading eyebrow="Verified Credentials" title="Certifications & Achievements" />
          <a
            href={profile.credly}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(secondaryButtonClass, 'px-4 py-2')}
          >
            <span>View on Credly</span>
            <ArrowUpRight aria-hidden="true" className="size-4" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>

        <ul className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((certification, index) => {
            const isPrimaryTone = index % 2 === 0
            return (
              <li
                key={certification.title}
                className="flex h-full flex-col justify-between gap-4 rounded-lg border border-outline-variant bg-surface-container p-5 transition-colors hover:border-electric-violet/40"
              >
                <div className="flex items-start justify-between gap-3">
                  <CredentialBadge
                    outlineClass={isPrimaryTone ? 'stroke-electric-violet' : 'stroke-subtle-blue'}
                    markClass={isPrimaryTone ? 'stroke-subtle-blue-light' : 'stroke-electric-violet-light'}
                  />
                  <span className="font-code text-code-sm text-on-surface-variant">Google Cloud</span>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-body text-title-md text-on-surface">{certification.title}</h3>
                  <p className="font-code text-code-sm tabular-nums text-electric-violet-light">
                    Issued {certification.issued}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

type CredentialBadgeProps = {
  outlineClass: string
  markClass: string
}

function CredentialBadge({ outlineClass, markClass }: CredentialBadgeProps) {
  return (
    <svg viewBox="0 0 48 48" className="size-11 shrink-0" aria-hidden="true">
      <polygon points="24,3 43,14 43,34 24,45 5,34 5,14" className={`fill-surface-container-low ${outlineClass}`} strokeWidth="2" />
      <path d="M19 30h11a5 5 0 0 0 .8-9.9A7 7 0 0 0 17 22a4 4 0 0 0 2 8Z" fill="none" className={markClass} strokeWidth="2" />
    </svg>
  )
}
