import { GraduationCap } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { education, experience } from '@/lib/portfolio-data'

export function ExperienceSection() {
  return (
    <section id="experience" className="reveal-on-scroll mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:py-24">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="flex flex-col gap-8 lg:col-span-8">
          <SectionHeading eyebrow="Career" title="Professional Experience" />

          <ol className="relative flex flex-col gap-8 border-l border-outline-variant pl-6">
            {experience.map((entry) => (
              <li
                key={entry.company}
                className="relative rounded-lg border border-outline-variant bg-surface-container p-6"
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-7 -left-[31px] size-3 rounded-full border-2 border-surface ${entry.dotClass}`}
                />
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-headline-md text-on-surface uppercase">{entry.company}</h3>
                  <span className="rounded-full border border-outline-variant bg-surface-container-high px-2.5 py-0.5 font-code text-code-sm text-on-surface-variant">
                    {entry.period}
                  </span>
                </div>
                <p className={`mb-3 font-body text-title-md ${entry.roleClass}`}>{entry.role}</p>
                <p className="font-body text-body-md text-pretty text-on-surface-variant">{entry.description}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-col gap-8 lg:col-span-4">
          <SectionHeading eyebrow="Academic" title="Education" />

          <div className="flex flex-col gap-4 rounded-xl border border-outline-variant bg-surface-container p-6">
            <div className="flex size-11 items-center justify-center rounded-md bg-primary-container text-on-primary-container">
              <GraduationCap aria-hidden="true" className="size-5.5" />
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="font-body text-title-md text-on-surface">{education.institution}</h3>
              <p className="font-body text-title-md text-electric-violet-light">{education.program}</p>
            </div>
            <p className="font-body text-body-md text-on-surface-variant">{education.status}</p>
            <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-outline-variant bg-surface-container-high px-3 py-1 font-code text-code-sm text-on-surface-variant">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-electric-violet-light" />
              {education.badge}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
