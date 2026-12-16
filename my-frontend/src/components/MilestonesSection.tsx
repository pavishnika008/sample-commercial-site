import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MILESTONES } from '../data/haldenData';

gsap.registerPlugin(ScrollTrigger);

interface MilestonesSectionProps {
  reducedMotion: boolean;
}

export function MilestonesSection({ reducedMotion }: MilestonesSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const valueRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (reducedMotion) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      MILESTONES.forEach((stat, idx) => {
        const el = valueRefs.current[idx];
        if (!el) return;

        const counter = { val: 0 };
        gsap.to(counter, {
          val: stat.target,
          duration: 1.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 76%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = counter.val.toFixed(stat.decimals);
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="milestones"
      ref={sectionRef}
      aria-label="HALDEN Delivery Milestones"
      className="relative border-t border-white/10 bg-[#0d0e12] py-24 concrete-grain md:py-32"
    >
      <div className="pointer-events-none absolute inset-0 arch-grid opacity-40" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-10">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs tracking-[0.26em] text-[#e89b3c] uppercase">
              DELIVERY RECORD // VERIFIED TELEMETRY
            </span>
            <h2 className="mt-3 font-display text-4xl font-extrabold tracking-[0.04em] text-[#e6e4dd] uppercase sm:text-5xl md:text-6xl">
              STRUCTURAL CERTAINTY.
            </h2>
          </div>
          <p className="max-w-md font-mono text-xs leading-relaxed tracking-[0.12em] text-[#7c808b] uppercase">
            MEASURED ACROSS COMMERCIAL TOWERS, PODIUMS &amp; TRANSIT-ORIENTED
            DISTRICTS.
          </p>
        </div>

        <div className="grid gap-px border border-white/10 bg-white/10 md:grid-cols-3">
          {MILESTONES.map((stat, idx) => (
            <div
              key={stat.id}
              className="group relative flex flex-col justify-between bg-[#111217] p-8 transition-colors hover:bg-[#15171e] md:p-10"
            >
              <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.22em] text-[#7c808b] uppercase">
                <span>{stat.code}</span>
                <span className="h-2 w-2 rounded-full bg-[#e89b3c]/70 transition-all group-hover:bg-[#e89b3c] group-hover:shadow-[0_0_12px_#e89b3c]" />
              </div>

              <div className="my-8">
                <div className="flex items-baseline gap-1 font-display text-7xl font-extrabold leading-none tracking-tight text-[#e6e4dd] tabular-nums md:text-8xl">
                  <span
                    ref={(el) => {
                      valueRefs.current[idx] = el;
                    }}
                  >
                    {reducedMotion
                      ? stat.target.toFixed(stat.decimals)
                      : (0).toFixed(stat.decimals)}
                  </span>
                  <span className="text-[#e89b3c]">{stat.suffix}</span>
                </div>
                <p className="mt-3 font-mono text-sm font-semibold tracking-[0.22em] text-[#f7be6d] uppercase">
                  {stat.label}
                </p>
              </div>

              <p className="border-t border-white/10 pt-4 text-sm leading-relaxed text-[#b8b6af]">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
