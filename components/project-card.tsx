import { ArrowUpRight, FileText } from 'lucide-react'
import { ProjectMockup } from '@/components/project-mockup'
import { chipClass, primaryButtonClass, secondaryButtonClass } from '@/lib/button-classes'
import type { Project } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'

type ProjectCardProps = {
  project: Project
  onOpenCaseStudy: (project: Project) => void
}

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-violet'

export function ProjectCard({ project, onOpenCaseStudy }: ProjectCardProps) {
  const { name, category, badge, description, highlights, contributionSummary, stack, url, mockup } = project

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-outline-variant bg-surface-container transition-colors duration-state-change hover:border-electric-violet/50">
      <ProjectMockup variant={mockup} />

      <div className="flex flex-1 flex-col justify-between gap-5 p-6">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-code text-label-sm uppercase text-electric-violet-light">{category}</span>
            <span className="rounded-full border border-outline-variant bg-surface-container-high px-2.5 py-0.5 font-code text-code-sm text-on-surface-variant">
              {badge}
            </span>
          </div>

          <h3 className="font-display text-headline-md text-on-surface">{name}</h3>
          <p className="font-body text-body-md text-on-surface-variant">{description}</p>

          {highlights && (
            <div className="flex flex-col gap-1.5">
              <span className="font-body text-label-md text-on-surface">My Contributions</span>
              <ul className="grid grid-cols-1 gap-x-4 gap-y-1 font-body text-body-sm text-on-surface-variant sm:grid-cols-2">
                {highlights.map((item) => (
                  <li key={item}>{`• ${item}`}</li>
                ))}
              </ul>
            </div>
          )}

          {contributionSummary && (
            <div className="flex flex-col gap-1">
              <span className="font-body text-label-md text-on-surface">My Contributions</span>
              <p className="font-body text-body-sm text-on-surface-variant">{contributionSummary}</p>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-4 border-t border-outline-variant pt-4">
          <ul className="flex flex-wrap gap-1.5">
            {stack.map((tech) => (
              <li key={tech} className={chipClass}>
                {tech}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3">
            {url && (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(secondaryButtonClass, 'px-4 py-2', focusRing)}
              >
                <span>View Project</span>
                <ArrowUpRight aria-hidden="true" className="size-4" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
            <button
              type="button"
              onClick={() => onOpenCaseStudy(project)}
              aria-haspopup="dialog"
              className={cn(primaryButtonClass, 'px-4 py-2', focusRing)}
            >
              <span>Case Study</span>
              <FileText aria-hidden="true" className="size-4" />
              <span className="sr-only">for {name}</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
