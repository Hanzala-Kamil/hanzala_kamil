'use client'

import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { primaryButtonClass } from '@/lib/button-classes'
import { navigationLinks } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'

const navLinkClass =
  'relative font-body text-label-lg text-on-surface-variant transition-colors duration-state-change hover:text-on-surface after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-electric-violet after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-violet'

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-outline-variant bg-surface/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href="#top"
          className="inline-flex items-center gap-1 font-display text-headline-md tracking-tight text-on-surface"
        >
          HK<span className="text-electric-violet">.</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {navigationLinks.map((link) => (
            <a key={link.href} href={link.href} className={navLinkClass}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href="#contact" className={cn(primaryButtonClass, 'hidden sm:inline-flex')}>
            Let&apos;s Talk
          </a>
          <button
            type="button"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="inline-flex size-10 items-center justify-center rounded-md border border-outline-variant bg-surface-container text-on-surface transition-colors duration-state-change hover:border-electric-violet/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-violet lg:hidden"
          >
            {isMenuOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="border-t border-outline-variant bg-surface-container-low px-4 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-3">
            {navigationLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="py-1.5 font-body text-label-lg text-on-surface-variant transition-colors hover:text-on-surface"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsMenuOpen(false)}
              className={cn(primaryButtonClass, 'mt-2')}
            >
              Let&apos;s Talk
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
