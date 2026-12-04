'use client'

import { Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { primaryButtonClass } from '@/lib/button-classes'
import { cn } from '@/lib/utils'

const inputClass =
  'w-full rounded-md border border-outline-variant bg-surface-dim px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-electric-violet focus:outline-none focus:ring-1 focus:ring-electric-violet'

const labelTextClass = 'font-body text-label-md text-on-surface'

export function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitted(true)
    event.currentTarget.reset()
  }

  return (
    <form
      id="contact-form"
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 rounded-xl border border-outline-variant bg-surface-container p-6 sm:p-8"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5">
          <span className={labelTextClass}>Name</span>
          <input type="text" name="name" autoComplete="name" required placeholder="Your full name" className={inputClass} />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className={labelTextClass}>Email</span>
          <input type="email" name="email" autoComplete="email" required placeholder="you@company.com" className={inputClass} />
        </label>
      </div>

      <label className="flex flex-col gap-1.5">
        <span className={labelTextClass}>Subject</span>
        <input
          type="text"
          name="subject"
          required
          placeholder="SaaS build, backend architecture, or freelance inquiry"
          className={inputClass}
        />
      </label>

      <label className="flex flex-col gap-1.5">
        <span className={labelTextClass}>Message</span>
        <textarea
          name="message"
          rows={5}
          required
          placeholder="Tell me about your product, timeline, and engineering goals..."
          className={cn(inputClass, 'resize-y')}
        />
      </label>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button type="submit" className={cn(primaryButtonClass, 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-violet')}>
          <span>Send Message</span>
          <Send aria-hidden="true" className="size-4.5" />
        </button>

        {isSubmitted && (
          <p role="status" className="font-code text-code-sm text-success">
            Message prepared. Connect directly via LinkedIn or GitHub for immediate response.
          </p>
        )}
      </div>
    </form>
  )
}
