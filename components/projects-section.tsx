'use client'

import { useState } from 'react'
import { CaseStudyModal } from '@/components/case-study-modal'
import { ProjectCard } from '@/components/project-card'
import { projects, type Project } from '@/lib/portfolio-data'

export function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<Project | null>(null)

  return (
    <section id="projects" className="reveal-on-scroll mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:py-24">
      <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="flex flex-col gap-2">
          <span className="font-code text-label-md uppercase text-electric-violet-light">Selected Work</span>
          <h2 className="font-display text-display-md-mobile text-on-surface text-balance sm:text-display-md">
            Featured Projects
          </h2>
        </div>
        <p className="max-w-md font-body text-body-md text-pretty text-on-surface-variant">
          Production web platforms, AI workflows, and IoT systems built independently and with engineering teams.
        </p>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} onOpenCaseStudy={setActiveProject} />
        ))}
      </div>

      <CaseStudyModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  )
}
