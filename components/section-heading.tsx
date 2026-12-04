import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  eyebrow: string
  title: string
  className?: string
}

export function SectionHeading({ eyebrow, title, className }: SectionHeadingProps) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <span className="font-code text-label-md uppercase text-electric-violet-light">{eyebrow}</span>
      <h2 className="font-display text-display-md-mobile text-on-surface text-balance sm:text-display-md">
        {title}
      </h2>
    </div>
  )
}
