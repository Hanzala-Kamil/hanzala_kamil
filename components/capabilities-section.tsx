import { SectionHeading } from '@/components/section-heading'
import { capabilities } from '@/lib/portfolio-data'

const toneClass = {
  primary: 'bg-primary-container text-on-primary-container',
  secondary: 'bg-secondary-container text-on-secondary-container',
} as const

export function CapabilitiesSection() {
  return (
    <section className="reveal-on-scroll mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:py-24">
      <SectionHeading eyebrow="Core Capabilities" title="End-to-End Engineering Focus" className="mb-10" />

      <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-4">
        {capabilities.map(({ title, description, icon: Icon, tone }) => (
          <article
            key={title}
            className="flex h-full flex-col justify-between gap-6 rounded-lg border border-outline-variant bg-surface-container p-6 transition-colors duration-state-change hover:border-electric-violet/50"
          >
            <div className={`flex size-11 items-center justify-center rounded-md ${toneClass[tone]}`}>
              <Icon aria-hidden="true" className="size-5.5" />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-body text-title-md text-on-surface">{title}</h3>
              <p className="font-body text-body-md text-on-surface-variant">{description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
