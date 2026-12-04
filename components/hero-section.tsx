import { ArrowDown, BadgeCheck, CircleCheck, Cpu, Globe, MapPin, Plug } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/brand-icons'
import { primaryButtonClass, secondaryButtonClass } from '@/lib/button-classes'
import { profile } from '@/lib/portfolio-data'

const socialLinkClass =
  'inline-flex items-center gap-2 font-body text-label-lg text-on-surface-variant transition-colors duration-state-change hover:text-on-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-violet'

const serviceNodes = [
  { icon: Globe, label: 'Client', detail: 'SSR / Mobile', className: 'border-outline-variant text-electric-violet-light' },
  { icon: Plug, label: 'Gateway', detail: 'REST & WS', className: 'border-electric-violet/40 text-subtle-blue-light' },
  { icon: Cpu, label: 'Devices', detail: 'AI & IoT', className: 'border-outline-variant text-success' },
]

export function HeroSection() {
  return (
    <section id="home" className="relative border-b border-outline-variant bg-grid-pattern">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-primary-container/15 via-surface/80 to-surface" />
      <div className="relative mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:py-24">
        <div className="flex flex-col gap-6 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-3">
            <span
              role="status"
              className="inline-flex items-center gap-2 rounded-full border border-outline-variant bg-surface-container px-3 py-1 text-on-surface"
            >
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-success" />
              <span className="font-body text-label-md">Open to Freelance &amp; Remote Opportunities</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant bg-surface-container-low px-3 py-1 font-code text-code-sm text-on-surface-variant">
              <MapPin aria-hidden="true" className="size-3.75 text-electric-violet-light" />
              {profile.location}
            </span>
          </div>

          <div className="flex flex-col gap-3">
            <p className="font-code text-label-md uppercase tracking-widest text-electric-violet-light">
              {"Hello, I'm Hanzala Kamil"}
            </p>
            <h1 className="font-display text-display-lg-mobile text-on-surface text-balance sm:text-display-lg">
              I Build{' '}
              <span className="bg-gradient-to-r from-electric-violet-light via-electric-violet to-subtle-blue-light bg-clip-text text-transparent">
                Digital Products
              </span>{' '}
              That Solve Real Problems.
            </h1>
          </div>

          <div className="flex max-w-prose flex-col gap-3">
            <p className="font-body text-body-lg text-pretty text-on-surface">
              Full-Stack Engineer specializing in React, Next.js, Vue.js, Node.js, NestJS, AI integrations, and IoT
              solutions.
            </p>
            <p className="font-body text-body-md text-pretty text-on-surface-variant">
              From intuitive frontend experiences to scalable backend architectures, I turn complex ideas into reliable
              software.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a href="#projects" className={primaryButtonClass}>
              <span>Explore My Work</span>
              <ArrowDown aria-hidden="true" className="size-4.5" />
            </a>
            <a href="#contact" className={secondaryButtonClass}>
              Let&apos;s Connect
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-2">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className={socialLinkClass}>
              <GithubIcon className="size-4" />
              <span>GitHub</span>
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={socialLinkClass}>
              <LinkedinIcon className="size-4" />
              <span>LinkedIn</span>
            </a>
            <a href={profile.credly} target="_blank" rel="noopener noreferrer" className={socialLinkClass}>
              <BadgeCheck aria-hidden="true" className="size-4.5" />
              <span>Credly</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="flex flex-col gap-4 rounded-xl border border-outline-variant bg-surface-container p-4 sm:p-5">
            <div className="flex items-center justify-between border-b border-outline-variant pb-3">
              <div className="flex items-center gap-2">
                <span aria-hidden="true" className="size-2.5 rounded-full bg-error/80" />
                <span aria-hidden="true" className="size-2.5 rounded-full bg-subtle-blue/80" />
                <span aria-hidden="true" className="size-2.5 rounded-full bg-success/80" />
                <span className="ml-2 font-code text-code-sm text-on-surface-variant">hanzala@stack:~/architecture</span>
              </div>
              <span className="font-code text-code-sm text-electric-violet-light">v1.0</span>
            </div>

            <div className="overflow-x-auto rounded-lg border border-outline-variant bg-surface-dim p-4 font-code text-code-sm leading-relaxed">
              <div className="text-electric-violet-light">@Injectable()</div>
              <div>
                <span className="text-subtle-blue-light">export class</span>{' '}
                <span className="text-on-surface">SystemOrchestrator {'{'}</span>
              </div>
              <div className="pl-4 text-on-surface-variant">readonly layers = [</div>
              <div className="pl-8 text-on-surface">{"'React / Next.js / Vue.js',"}</div>
              <div className="pl-8 text-on-surface">{"'Node.js / NestJS / Prisma',"}</div>
              <div className="pl-8 text-on-surface">{"'OpenAI / Cloud AI / IoT'"}</div>
              <div className="pl-4 text-on-surface-variant">];</div>
              <div className="text-on-surface">{'}'}</div>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {serviceNodes.map(({ icon: Icon, label, detail, className }) => (
                <div
                  key={label}
                  className={`flex flex-col gap-1 rounded-md border bg-surface-container-high p-3 ${className}`}
                >
                  <div className="flex items-center gap-1.5">
                    <Icon aria-hidden="true" className="size-4" />
                    <span className="font-code text-code-sm">{label}</span>
                  </div>
                  <span className="font-body text-body-sm text-on-surface-variant">{detail}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between gap-2 rounded-md border border-outline-variant bg-surface-container-low px-3.5 py-2.5">
              <div className="flex items-center gap-2">
                <CircleCheck aria-hidden="true" className="size-4 text-success" />
                <span className="font-code text-code-sm text-on-surface-variant">API · Auth · DB · Real-time Sync</span>
              </div>
              <span className="font-code text-code-sm text-on-surface">Ready</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
