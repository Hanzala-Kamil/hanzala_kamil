import { ArchitectureDiagram } from '@/components/architecture-diagram'
import { processSteps, profile } from '@/lib/portfolio-data'

const aboutParagraphs = [
  'I am a Full-Stack Software Engineer with practical experience developing modern web applications, SaaS products, backend systems, and connected-device solutions.',
  'My work involves understanding business requirements, designing application architecture, developing APIs, implementing frontend interfaces, integrating external services, and improving application performance.',
  'I enjoy working on challenging problems where frontend development, backend engineering, databases, and third-party integrations come together.',
]

export function AboutSection() {
  return (
    <section id="about" className="reveal-on-scroll border-t border-outline-variant bg-surface-container-low">
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-7">
            <div className="flex flex-col gap-2">
              <span className="font-code text-label-md uppercase text-electric-violet-light">About Me</span>
              <h2 className="font-display text-display-md-mobile text-on-surface text-balance sm:text-display-md">
                Engineering Ideas Into Reliable Software.
              </h2>
            </div>

            <div className="flex max-w-prose flex-col gap-4">
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="font-body text-body-md text-pretty text-on-surface-variant">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-2 rounded-lg border border-outline-variant bg-surface-container p-5">
              <div className="mb-4 flex items-center justify-between gap-4">
                <span className="font-code text-code-sm text-on-surface-variant">SYSTEM ARCHITECTURE BLUEPRINT</span>
                <span className="font-code text-code-sm text-electric-violet-light">Full-Stack Lifecycle</span>
              </div>
              <ArchitectureDiagram />
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <figure className="flex flex-col gap-3">
              <div className="overflow-hidden rounded-xl border border-outline-variant bg-surface-container">
                <img
                  src={profile.portraitUrl}
                  alt={`Portrait of ${profile.name}`}
                  width={460}
                  height={460}
                  loading="lazy"
                  decoding="async"
                  className="aspect-square w-full object-cover"
                />
              </div>
              <figcaption className="font-body text-label-md text-on-surface-variant">
                {profile.name} · Full-Stack Engineer · {profile.location}
              </figcaption>
            </figure>

            <div className="flex flex-col gap-5 rounded-xl border border-outline-variant bg-surface-container p-6">
              <div className="flex flex-col gap-1">
                <span className="font-code text-label-sm uppercase text-electric-violet-light">Engineering Process</span>
                <h3 className="font-display text-headline-md text-on-surface">Development Approach</h3>
              </div>

              <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {processSteps.map((step, index) => (
                  <li
                    key={step}
                    className="flex items-center gap-3.5 rounded-md border border-outline-variant bg-surface-container-low p-3.5"
                  >
                    <span className="font-code text-code-md text-electric-violet-light tabular-nums">
                      {String(index + 1).padStart(2, '0')}.
                    </span>
                    <span className="font-body text-title-md text-on-surface">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
