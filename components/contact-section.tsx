import { ArrowUpRight, MapPin } from 'lucide-react'
import { ContactForm } from '@/components/contact-form'
import { SectionHeading } from '@/components/section-heading'
import { profile } from '@/lib/portfolio-data'

const contactLinks = [
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'GitHub', href: profile.github },
  { label: 'Credly', href: profile.credly },
]

export function ContactSection() {
  return (
    <section id="contact" className="reveal-on-scroll mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:py-24">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <div className="flex flex-col gap-2">
            <SectionHeading eyebrow="Get In Touch" title="Have an Idea? Let's Build Something Great." />
          </div>

          <p className="font-body text-body-md text-pretty text-on-surface-variant">
            Whether you&apos;re building a startup, launching a SaaS product, or looking for a developer to bring your
            next idea to life, let&apos;s connect.
          </p>

          <div className="flex flex-col gap-3 pt-2">
            <div className="flex items-center gap-3 rounded-lg border border-outline-variant bg-surface-container p-3.5">
              <MapPin aria-hidden="true" className="size-5 text-electric-violet-light" />
              <div>
                <p className="font-body text-label-md text-on-surface-variant">Location</p>
                <p className="font-body text-title-md text-on-surface">{profile.location}</p>
              </div>
            </div>

            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {contactLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-lg border border-outline-variant bg-surface-container p-3.5 transition-colors hover:border-electric-violet/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-violet"
                  >
                    <span className="font-body text-title-md text-on-surface">{link.label}</span>
                    <ArrowUpRight aria-hidden="true" className="size-4.5 text-on-surface-variant" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
