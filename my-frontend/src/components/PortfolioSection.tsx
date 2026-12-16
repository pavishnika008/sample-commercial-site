import { useState, type MouseEvent } from 'react';
import { ArrowUpRight, Building2, CheckCircle2, MapPin, X } from 'lucide-react';
import { PORTFOLIO_ITEMS, type PortfolioItem } from '../data/haldenData';

interface PortfolioSectionProps {
  reducedMotion: boolean;
  onNavigateToSpecs: () => void;
}

function ArchitecturalSchematic({ type }: { type: PortfolioItem['schematicType'] }) {
  if (type === 'tower') {
    return (
      <svg
        viewBox="0 0 260 140"
        className="h-32 w-full stroke-current"
        fill="none"
        aria-hidden="true"
      >
        <line x1="16" y1="126" x2="244" y2="126" stroke="#32353f" strokeWidth="1" />
        <rect x="86" y="24" width="44" height="102" stroke="#7c808b" strokeWidth="1.2" />
        <rect x="130" y="42" width="38" height="84" stroke="#e89b3c" strokeWidth="1.2" />
        <line x1="108" y1="8" x2="108" y2="24" stroke="#e89b3c" strokeWidth="1.5" />
        {[38, 52, 66, 80, 94, 108].map((y) => (
          <line
            key={y}
            x1="86"
            y1={y}
            x2="130"
            y2={y}
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="0.75"
          />
        ))}
        {[56, 70, 84, 98, 112].map((y) => (
          <line
            key={y}
            x1="130"
            y1={y}
            x2="168"
            y2={y}
            stroke="rgba(232,155,60,0.3)"
            strokeWidth="0.75"
          />
        ))}
        <path d="M52 126V92H86" stroke="#32353f" strokeWidth="1" strokeDasharray="3 3" />
        <path d="M168 98H206V126" stroke="#32353f" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="108" cy="8" r="2.5" fill="#e89b3c" />
      </svg>
    );
  }

  if (type === 'podium') {
    return (
      <svg
        viewBox="0 0 260 140"
        className="h-32 w-full stroke-current"
        fill="none"
        aria-hidden="true"
      >
        <line x1="16" y1="122" x2="244" y2="122" stroke="#32353f" strokeWidth="1" />
        <rect x="34" y="64" width="192" height="58" stroke="#7c808b" strokeWidth="1.2" />
        <path d="M24 64H236L222 50H38L24 64Z" stroke="#e89b3c" strokeWidth="1.3" />
        {[66, 98, 130, 162, 194].map((x) => (
          <line
            key={x}
            x1={x}
            y1="64"
            x2={x}
            y2="122"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1"
          />
        ))}
        <rect
          x="98"
          y="80"
          width="64"
          height="42"
          stroke="#e89b3c"
          strokeWidth="1.1"
          fill="rgba(232,155,60,0.08)"
        />
        <line x1="34" y1="92" x2="226" y2="92" stroke="rgba(232,155,60,0.28)" strokeWidth="0.8" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 260 140"
      className="h-32 w-full stroke-current"
      fill="none"
      aria-hidden="true"
    >
      <line x1="16" y1="126" x2="244" y2="126" stroke="#32353f" strokeWidth="1" />
      <rect x="44" y="78" width="172" height="48" stroke="#7c808b" strokeWidth="1.2" />
      <rect x="64" y="34" width="54" height="44" stroke="#e89b3c" strokeWidth="1.2" />
      <rect x="134" y="48" width="60" height="30" stroke="#7c808b" strokeWidth="1.1" />
      <line x1="64" y1="54" x2="118" y2="54" stroke="rgba(232,155,60,0.35)" strokeWidth="0.8" />
      <line x1="44" y1="102" x2="216" y2="102" stroke="rgba(255,255,255,0.18)" strokeWidth="0.8" />
      <path d="M118 62H134" stroke="#e89b3c" strokeWidth="1.4" />
      <circle cx="91" cy="34" r="2" fill="#e89b3c" />
    </svg>
  );
}

interface PortfolioCard3DProps {
  item: PortfolioItem;
  reducedMotion: boolean;
  onSelect: (item: PortfolioItem) => void;
}

function PortfolioCard3D({ item, reducedMotion, onSelect }: PortfolioCard3DProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const ry = (x - 0.5) * 14;
    const rx = (0.5 - y) * 14;

    setTilt({
      rx,
      ry,
      gx: x * 100,
      gy: y * 100,
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });
  };

  return (
    <article
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(item)}
      data-magnetic
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(item);
        }
      }}
      style={{
        transform: reducedMotion
          ? undefined
          : `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(${
              tilt.hovered ? '8px' : '0px'
            })`,
        transition: tilt.hovered
          ? 'transform 140ms cubic-bezier(0.22, 1, 0.36, 1)'
          : 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className="group relative flex flex-col justify-between overflow-hidden border border-white/10 bg-[#121318] p-6 md:p-8 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e89b3c]"
    >
      {/* Dynamic Warm Amber-Gold Glow Hover Overlay */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: tilt.hovered ? 1 : 0,
          background: `radial-gradient(520px circle at ${tilt.gx}% ${tilt.gy}%, rgba(232, 155, 60, 0.16), rgba(232, 155, 60, 0.04) 40%, transparent 72%)`,
        }}
      />

      {/* Subtle architectural border illumination on hover */}
      <div className="pointer-events-none absolute inset-0 border border-transparent transition-colors duration-300 group-hover:border-[#e89b3c]/55" />

      <div className="relative z-10">
        {/* Card Header Meta */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <span className="font-mono text-[11px] tracking-[0.22em] text-[#e89b3c] uppercase">
            {item.code}
          </span>
          <span className="font-mono text-[10px] tracking-[0.18em] text-[#7c808b] uppercase">
            {item.year}
          </span>
        </div>

        {/* Category & Title */}
        <div className="mt-5">
          <p className="font-mono text-xs tracking-[0.18em] text-[#b8b6af] uppercase">
            {item.category}
          </p>
          <h3 className="mt-2 font-display text-3xl font-bold leading-none tracking-[0.04em] text-[#e6e4dd] uppercase transition-colors group-hover:text-[#f7be6d] md:text-4xl">
            {item.title}
          </h3>
        </div>

        {/* Wireframe Architectural Elevation Box */}
        <div className="mt-6 border border-white/10 bg-[#0b0c0f] p-3 arch-grid-fine transition-colors group-hover:border-[#e89b3c]/30">
          <ArchitecturalSchematic type={item.schematicType} />
        </div>

        {/* Description */}
        <p className="mt-5 text-sm leading-relaxed text-[#b8b6af]">
          {item.summary}
        </p>

        {/* Key Technical Specs */}
        <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
          {item.specs.map((spec) => (
            <li
              key={spec}
              className="flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-[#7c808b] uppercase"
            >
              <span className="h-1 w-1 bg-[#e89b3c]" />
              <span>{spec}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Footer Metrics + Action */}
      <div className="relative z-10 mt-7 flex items-center justify-between border-t border-white/10 pt-4">
        <div>
          <span className="block font-mono text-[10px] tracking-[0.18em] text-[#7c808b] uppercase">
            {item.area}
          </span>
          <span className="font-mono text-xs font-medium tracking-[0.14em] text-[#e6e4dd] uppercase">
            {item.heightOrSpan}
          </span>
        </div>
        <span className="inline-flex h-10 w-10 items-center justify-center border border-white/15 bg-[#17181d] text-[#e6e4dd] transition-all group-hover:border-[#e89b3c] group-hover:bg-[#e89b3c] group-hover:text-[#09090b]">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </article>
  );
}

export function PortfolioSection({
  reducedMotion,
  onNavigateToSpecs,
}: PortfolioSectionProps) {
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(
    null
  );

  return (
    <section
      id="portfolio"
      aria-label="HALDEN Portfolio Typologies"
      className="relative overflow-hidden border-t border-white/10 bg-[#09090b] py-24 md:py-36"
    >
      {/* Subtle Grid & Ambient Top Glow */}
      <div className="pointer-events-none absolute inset-0 arch-grid opacity-60" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-[#e89b3c]/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-10">
        {/* Editorial Section Header */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-12 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3 font-mono text-xs tracking-[0.26em] text-[#e89b3c] uppercase">
              <span className="h-px w-8 bg-[#e89b3c]" />
              <span>ARCHITECTURAL TYPOLOGIES // PORTFOLIO</span>
            </div>
            <h2 className="font-display text-5xl font-extrabold leading-[0.94] tracking-[0.04em] text-[#e6e4dd] uppercase sm:text-6xl md:text-7xl">
              PRECISION AT <span className="text-[#e89b3c]">URBAN SCALE.</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#b8b6af]">
              From bedrock excavation to glowing street-level plazas, HALDEN
              conceives, engineers, and operates landmark assets built to anchor
              evolving city districts.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setSelectedProject(PORTFOLIO_ITEMS[0])}
              data-magnetic
              className="group inline-flex items-center gap-3 border border-[#e89b3c] bg-[#e89b3c] px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.2em] text-[#09090b] uppercase transition-all hover:bg-[#f7be6d] hover:shadow-[0_0_30px_rgba(232,155,60,0.45)]"
            >
              <span>Explore Developments</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={onNavigateToSpecs}
              data-magnetic
              className="inline-flex items-center gap-2 border border-white/15 bg-[#14151a] px-5 py-3.5 font-mono text-xs tracking-[0.18em] text-[#e6e4dd] uppercase transition-colors hover:border-[#e89b3c]/60 hover:text-[#f7be6d]"
            >
              <span>Blueprint Specs</span>
            </button>
          </div>
        </div>

        {/* 3D Interactive Cards Grid */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {PORTFOLIO_ITEMS.map((item) => (
            <PortfolioCard3D
              key={item.id}
              item={item}
              reducedMotion={reducedMotion}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Interactive Architectural Dossier Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dossier-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="hud-glass-amber relative w-full max-w-2xl border border-[#e89b3c]/40 bg-[#111216] p-6 md:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <span className="font-mono text-xs tracking-[0.22em] text-[#e89b3c] uppercase">
                  {selectedProject.code} · {selectedProject.status}
                </span>
                <h3
                  id="dossier-title"
                  className="mt-2 font-display text-4xl font-bold tracking-[0.04em] text-[#e6e4dd] uppercase md:text-5xl"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-2 flex items-center gap-2 font-mono text-xs tracking-[0.15em] text-[#7c808b] uppercase">
                  <MapPin className="h-3.5 w-3.5 text-[#e89b3c]" />
                  <span>{selectedProject.location}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close development dossier"
                className="border border-white/15 p-2 text-[#b8b6af] transition-colors hover:border-[#e89b3c] hover:text-[#e89b3c]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 border border-white/10 bg-[#0b0c0f] p-4 font-mono">
              <div>
                <span className="block text-[10px] tracking-[0.2em] text-[#7c808b] uppercase">
                  GROSS FLOORPLATE
                </span>
                <span className="mt-1 block text-sm font-semibold text-[#e6e4dd]">
                  {selectedProject.area}
                </span>
              </div>
              <div>
                <span className="block text-[10px] tracking-[0.2em] text-[#7c808b] uppercase">
                  STRUCTURAL PROFILE
                </span>
                <span className="mt-1 block text-sm font-semibold text-[#f7be6d]">
                  {selectedProject.heightOrSpan}
                </span>
              </div>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-[#b8b6af] md:text-base">
              {selectedProject.summary}
            </p>

            <div className="mt-6 space-y-2.5">
              <span className="block font-mono text-[11px] tracking-[0.2em] text-[#7c808b] uppercase">
                SPECIFICATION HIGHLIGHTS
              </span>
              {selectedProject.specs.map((spec) => (
                <div
                  key={spec}
                  className="flex items-center gap-2.5 font-mono text-xs text-[#e6e4dd]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#e89b3c]" />
                  <span>{spec}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#7c808b] uppercase">
                <Building2 className="h-4 w-4 text-[#e89b3c]" />
                <span>{selectedProject.category}</span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="border border-[#e89b3c] bg-[#e89b3c] px-5 py-2.5 font-mono text-xs font-semibold tracking-[0.18em] text-[#09090b] uppercase transition-colors hover:bg-[#f7be6d]"
              >
                Return To Showcase
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
