import { BellRing, FingerprintPattern, KeyRound, LockOpen, ScanBarcode, Sparkles } from 'lucide-react'
import type { ReactNode } from 'react'
import type { ProjectVariant } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'

type MockupFrameProps = {
  label: string
  labelClass: string
  tag: string
  tagClass: string
  children: ReactNode
}

const tileClass = 'rounded-md border border-outline-variant bg-surface-container'

function MockupFrame({ label, labelClass, tag, tagClass, children }: MockupFrameProps) {
  return (
    <div className="border-b border-outline-variant bg-surface-dim p-5">
      <div className="flex flex-col gap-3 rounded-lg border border-outline-variant bg-surface-container-low p-4">
        <div className="flex items-center justify-between gap-2">
          <span className={cn('font-code text-code-sm', labelClass)}>{label}</span>
          <span className={cn('rounded-full px-2 py-0.5 font-code text-code-sm', tagClass)}>{tag}</span>
        </div>
        {children}
      </div>
    </div>
  )
}

export function ProjectMockup({ variant }: { variant: ProjectVariant }) {
  switch (variant) {
    case 'mindlogs':
      return (
        <MockupFrame
          label="MindLogs · AI Reflection"
          labelClass="text-electric-violet-light"
          tag="Mood: Calm"
          tagClass="bg-primary-container text-on-primary-container"
        >
          <div className={cn(tileClass, 'p-3')}>
            <p className="font-body text-body-sm text-on-surface">
              {'"Shipped the new gateway architecture today and felt focused throughout the sprint."'}
            </p>
          </div>
          <div className="flex items-start gap-2.5 rounded-md border border-electric-violet/30 bg-primary-container/40 p-3">
            <Sparkles aria-hidden="true" className="mt-0.5 size-4.5 shrink-0 text-electric-violet-light" />
            <p className="font-body text-body-sm text-on-surface-variant">
              AI Insight: Consistent deep-work blocks correlated with positive mood stability this week.
            </p>
          </div>
        </MockupFrame>
      )

    case 'alpha-access':
      return (
        <MockupFrame
          label="Alpha Access · TTLock Gateway"
          labelClass="text-subtle-blue-light"
          tag="BLE Connected"
          tagClass="bg-surface-container-high text-success"
        >
          <div className="grid grid-cols-3 gap-2">
            <div className={cn(tileClass, 'flex flex-col items-center gap-1 p-2.5')}>
              <LockOpen aria-hidden="true" className="size-4.5 text-electric-violet-light" />
              <span className="font-code text-code-sm text-on-surface">Unlock</span>
            </div>
            <div className={cn(tileClass, 'flex flex-col items-center gap-1 p-2.5')}>
              <KeyRound aria-hidden="true" className="size-4.5 text-subtle-blue-light" />
              <span className="font-code text-code-sm text-on-surface">eKeys</span>
            </div>
            <div className={cn(tileClass, 'flex flex-col items-center gap-1 p-2.5')}>
              <FingerprintPattern aria-hidden="true" className="size-4.5 text-on-surface-variant" />
              <span className="font-code text-code-sm text-on-surface">Logs</span>
            </div>
          </div>
          <div className={cn(tileClass, 'flex items-center justify-between px-3 py-2 font-code text-code-sm text-on-surface-variant')}>
            <span>Office Main Door · Gateway #04</span>
            <span className="text-success">Active</span>
          </div>
        </MockupFrame>
      )

    case 'pikit':
      return (
        <MockupFrame
          label="Pikit · Lesson Scheduler"
          labelClass="text-electric-violet-light"
          tag="REST API"
          tagClass="bg-secondary-container text-on-secondary-container"
        >
          <div className={cn(tileClass, 'flex items-center justify-between p-3')}>
            <div>
              <p className="font-body text-title-md text-on-surface">1-on-1 Coaching Session</p>
              <p className="font-code text-code-sm text-on-surface-variant">Athlete ↔ Coach · Confirmed</p>
            </div>
            <span className="rounded-md bg-primary-container px-2.5 py-1 font-code text-code-sm text-on-primary-container">
              17:00
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 font-code text-code-sm text-on-surface-variant">
            <div className={cn(tileClass, 'px-3 py-2')}>Booking Rules: Validated</div>
            <div className={cn(tileClass, 'px-3 py-2')}>Firebase Sync: Active</div>
          </div>
        </MockupFrame>
      )

    case 'illumidel':
      return (
        <MockupFrame
          label="Illumidel · WLED Controller"
          labelClass="text-subtle-blue-light"
          tag="WebSockets"
          tagClass="bg-surface-container-high text-electric-violet-light"
        >
          <div className="grid grid-cols-3 gap-2 font-code text-code-sm">
            <div className="rounded-md border border-electric-violet/40 bg-surface-container p-2.5 text-on-surface">Admin</div>
            <div className="rounded-md border border-outline-variant bg-surface-container p-2.5 text-on-surface-variant">Dealer</div>
            <div className="rounded-md border border-outline-variant bg-surface-container p-2.5 text-on-surface-variant">Client</div>
          </div>
          <div className={cn(tileClass, 'flex items-center justify-between px-3 py-2 font-code text-code-sm text-on-surface-variant')}>
            <span>Zone A · LED Matrix</span>
            <span className="text-success">WS Stream Online</span>
          </div>
        </MockupFrame>
      )

    case 'simi-connect':
      return (
        <MockupFrame
          label="Simi Connect · DOOH Fleet"
          labelClass="text-electric-violet-light"
          tag="Live Sync"
          tagClass="bg-surface-container-high text-success"
        >
          <div className="grid grid-cols-2 gap-2.5">
            <div className={cn(tileClass, 'flex flex-col gap-1 p-3')}>
              <span className="font-code text-code-sm text-on-surface">Display Cluster A</span>
              <span className="font-body text-body-sm text-on-surface-variant">Campaign Scheduled</span>
            </div>
            <div className={cn(tileClass, 'flex flex-col gap-1 p-3')}>
              <span className="font-code text-code-sm text-on-surface">Display Cluster B</span>
              <span className="font-body text-body-sm text-on-surface-variant">Media Distributed</span>
            </div>
          </div>
        </MockupFrame>
      )

    case 'sustainx':
      return (
        <MockupFrame
          label="SustainX · ESG Reporting"
          labelClass="text-subtle-blue-light"
          tag="Enterprise"
          tagClass="bg-secondary-container text-on-secondary-container"
        >
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            <div className={cn(tileClass, 'p-2.5')}>
              <span className="font-code text-code-sm text-success">E</span>
              <p className="font-body text-body-sm text-on-surface-variant">Environmental</p>
            </div>
            <div className={cn(tileClass, 'p-2.5')}>
              <span className="font-code text-code-sm text-subtle-blue-light">S</span>
              <p className="font-body text-body-sm text-on-surface-variant">Social</p>
            </div>
            <div className={cn(tileClass, 'p-2.5')}>
              <span className="font-code text-code-sm text-electric-violet-light">G</span>
              <p className="font-body text-body-sm text-on-surface-variant">Governance</p>
            </div>
          </div>
        </MockupFrame>
      )

    case 'ikaro':
      return (
        <MockupFrame
          label="Ikaro · Tuya Mini Panel"
          labelClass="text-electric-violet-light"
          tag="Device Online"
          tagClass="bg-surface-container-high text-success"
        >
          <div className="grid grid-cols-2 gap-2.5">
            <div className={cn(tileClass, 'flex items-center justify-between p-3')}>
              <span className="font-code text-code-sm text-on-surface">Power</span>
              <span className="inline-flex h-4 w-8 items-center justify-end rounded-full bg-primary p-0.5" aria-hidden="true">
                <span className="size-3 rounded-full bg-on-primary" />
              </span>
            </div>
            <div className={cn(tileClass, 'flex items-center justify-between p-3')}>
              <span className="font-code text-code-sm text-on-surface">Timer</span>
              <span className="font-code text-code-sm text-electric-violet-light">02:30h</span>
            </div>
          </div>
        </MockupFrame>
      )

    case 'expiryalert':
      return (
        <MockupFrame
          label="ExpiryAlert · OCR Scanner"
          labelClass="text-subtle-blue-light"
          tag="Personal Concept"
          tagClass="bg-primary-container text-on-primary-container"
        >
          <div className={cn(tileClass, 'flex items-center justify-between p-3')}>
            <div className="flex items-center gap-2.5">
              <ScanBarcode aria-hidden="true" className="size-5 text-electric-violet-light" />
              <div>
                <p className="font-body text-title-md text-on-surface">Barcode &amp; OCR Capture</p>
                <p className="font-code text-code-sm text-on-surface-variant">Expiry Alert Scheduled</p>
              </div>
            </div>
            <BellRing aria-hidden="true" className="size-4.5 text-success" />
          </div>
        </MockupFrame>
      )
  }
}
