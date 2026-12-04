import { SectionHeading } from '@/components/section-heading'
import { chipClass } from '@/lib/button-classes'
import { skillGroups } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'

const toneClass = {
  primary: 'bg-primary-container text-on-primary-container',
  secondary: 'bg-secondary-container text-on-secondary-container',
} as const

export function SkillsSection() {
  return (
    <section id="skills" className="reveal-on-scroll border-t border-outline-variant bg-surface-container-low">
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:py-24">
        <SectionHeading eyebrow="Stack & Ecosystem" title="Technical Skills" className="mb-12" />

        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map(({ title, icon: Icon, tone, items }) => (
            <div
              key={title}
              className="flex h-full flex-col gap-4 rounded-lg border border-outline-variant bg-surface-container p-6"
            >
              <div className="flex items-center gap-3">
                <div className={`flex size-9 items-center justify-center rounded-md ${toneClass[tone]}`}>
                  <Icon aria-hidden="true" className="size-4.5" />
                </div>
                <h3 className="font-body text-title-lg text-on-surface">{title}</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <li
                    key={item}
                    className={cn(
                      chipClass,
                      'rounded-md px-3 py-1.5 text-on-surface transition-colors hover:border-electric-violet/50',
                    )}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
