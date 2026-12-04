const focusRing =
  'outline-electric-violet focus-visible:outline-2 focus-visible:outline-offset-2'

export const primaryButtonClass = `inline-flex items-center justify-center gap-2 rounded-md border border-electric-violet/40 bg-primary px-5 py-2.5 font-body text-label-lg text-on-primary transition-colors duration-state-change hover:bg-electric-violet ${focusRing}`

export const secondaryButtonClass = `inline-flex items-center justify-center gap-2 rounded-md border border-outline-variant bg-surface-container px-6 py-3 font-body text-label-lg text-on-surface transition-colors duration-state-change hover:border-electric-violet/50 hover:bg-surface-container-high ${focusRing}`

export const chipClass =
  'inline-flex items-center rounded-full border border-outline-variant bg-surface-container-high px-2.5 py-1 font-code text-code-sm text-on-surface-variant'
