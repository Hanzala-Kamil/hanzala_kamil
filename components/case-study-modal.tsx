'use client'

import { ArrowUpRight, X } from 'lucide-react'
import { useEffect, useId, useRef } from 'react'
import { chipClass, primaryButtonClass } from '@/lib/button-classes'
import type { Project } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'

type CaseStudyModalProps = {
  project: Project | null
  onClose: () => void
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (project && !dialog.open) {
      dialog.showModal()
    } else if (!project && dialog.open) {
      dialog.close()
    }
  }, [project])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      className="m-0 h-full max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-on-surface/40 backdrop:backdrop-blur-sm"
    >
      {project && (
        <div
          className="flex min-h-full items-start justify-center p-4 sm:p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) dialogRef.current?.close()
          }}
        >
          <div className="my-8 flex w-full max-w-2xl flex-col gap-5 rounded-xl border border-outline-variant bg-surface-container p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-code text-label-sm uppercase text-electric-violet-light">{project.category}</span>
                <h3 id={titleId} className="font-display text-headline-lg text-on-surface">
                  {project.name}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close case study"
                onClick={() => dialogRef.current?.close()}
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-outline-variant bg-surface-container-high text-on-surface-variant transition-colors hover:text-on-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-violet"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>

            <p className="font-body text-body-md text-on-surface-variant">{project.description}</p>

            <div className="flex flex-col gap-2">
              <h4 className="font-body text-title-md text-on-surface">Engineering Contributions</h4>
              <ul className="flex flex-col gap-1.5 font-body text-body-sm text-on-surface-variant">
                {project.contributions.map((item) => (
                  <li key={item}>{`• ${item}`}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-2">
              <h4 className="font-body text-title-md text-on-surface">Technology Stack</h4>
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li key={tech} className={chipClass}>
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-outline-variant pt-4">
              <span className="font-code text-code-sm text-on-surface-variant">{project.scope}</span>
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(primaryButtonClass, 'px-4 py-2')}
                >
                  <span>Visit Public Website</span>
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}
