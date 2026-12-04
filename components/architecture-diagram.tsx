const layerBoxClass = 'fill-surface-container-high'

export function ArchitectureDiagram() {
  return (
    <svg
      viewBox="0 0 600 170"
      className="h-auto w-full"
      role="img"
      aria-label="Full-stack architecture diagram showing presentation, core services, and data and edge layers"
    >
      <rect x="8" y="16" width="164" height="138" rx="10" className="fill-surface-container-low stroke-outline-variant" strokeWidth="1.5" />
      <text x="24" y="44" className="fill-electric-violet-light font-code" fontSize="11">01. PRESENTATION</text>
      <rect x="24" y="58" width="132" height="24" rx="6" className={layerBoxClass} />
      <text x="34" y="74" className="fill-on-surface font-body" fontSize="11">React / Next / Vue</text>
      <rect x="24" y="90" width="132" height="24" rx="6" className={layerBoxClass} />
      <text x="34" y="106" className="fill-on-surface font-body" fontSize="11">Flutter / React Native</text>
      <text x="24" y="138" className="fill-on-surface-variant font-code" fontSize="10">Responsive UI</text>

      <line x1="174" y1="85" x2="216" y2="85" className="stroke-electric-violet" strokeWidth="1.5" strokeDasharray="4 3" />
      <circle cx="216" cy="85" r="3.5" className="fill-electric-violet" />

      <rect x="218" y="16" width="164" height="138" rx="10" className="fill-surface-container-low stroke-electric-violet/45" strokeWidth="1.5" />
      <text x="234" y="44" className="fill-subtle-blue-light font-code" fontSize="11">02. CORE SERVICES</text>
      <rect x="234" y="58" width="132" height="24" rx="6" className={layerBoxClass} />
      <text x="244" y="74" className="fill-on-surface font-body" fontSize="11">NestJS / Express API</text>
      <rect x="234" y="90" width="132" height="24" rx="6" className={layerBoxClass} />
      <text x="244" y="106" className="fill-on-surface font-body" fontSize="11">Auth &amp; WebSockets</text>
      <text x="234" y="138" className="fill-on-surface-variant font-code" fontSize="10">Clean Architecture</text>

      <line x1="384" y1="85" x2="426" y2="85" className="stroke-subtle-blue" strokeWidth="1.5" strokeDasharray="4 3" />
      <circle cx="426" cy="85" r="3.5" className="fill-subtle-blue" />

      <rect x="428" y="16" width="164" height="138" rx="10" className="fill-surface-container-low stroke-outline-variant" strokeWidth="1.5" />
      <text x="444" y="44" className="fill-success font-code" fontSize="11">03. DATA &amp; EDGE</text>
      <rect x="444" y="58" width="132" height="24" rx="6" className={layerBoxClass} />
      <text x="454" y="74" className="fill-on-surface font-body" fontSize="11">PostgreSQL / Prisma</text>
      <rect x="444" y="90" width="132" height="24" rx="6" className={layerBoxClass} />
      <text x="454" y="106" className="fill-on-surface font-body" fontSize="11">OpenAI · TTLock · WLED</text>
      <text x="444" y="138" className="fill-on-surface-variant font-code" fontSize="10">Production Scale</text>
    </svg>
  )
}
