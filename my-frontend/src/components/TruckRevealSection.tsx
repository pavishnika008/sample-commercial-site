import { useEffect, useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Building2, HardHat, Layers } from 'lucide-react';
import { DumpTruckCanvas } from './DumpTruckCanvas';

const CAPABILITY_PILLARS = [
  {
    icon: Building2,
    code: '01 / HIGH-RISE CORES',
    title: 'Post-Tensioned Towers',
    detail: 'Deep foundation caissons, seismic shear cores, and rapid-cycle floor slabs.',
  },
  {
    icon: Layers,
    code: '02 / INTEGRATED BIM',
    title: 'Design-Build Delivery',
    detail: 'Unified architectural engineering, structural steel fabrication, and MEP.',
  },
  {
    icon: HardHat,
    code: '03 / CIVIL & LOGISTICS',
    title: 'Industrial Infrastructure',
    detail: 'Long-span automated hubs, heavy-load slabs, and zero-defect handover.',
  },
];

export function TruckRevealSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const truckXRef = useRef(-10.5);
  const bedTiltRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.0005,
  });

  useEffect(() => {
    return smoothProgress.on('change', (p) => {
      // Truck enters from left (-11), pauses near center (0) while unloading, then exits right (+11)
      if (p < 0.36) {
        const t = Math.max(0, p / 0.36);
        const eased = 1 - Math.pow(1 - t, 2);
        truckXRef.current = -11 + eased * 11;
        bedTiltRef.current = 0;
      } else if (p <= 0.68) {
        const midT = (p - 0.36) / 0.32;
        truckXRef.current = (midT - 0.5) * 0.8; // Subtle settle at center
        // Smooth hydraulic ramp up -> hold -> ramp down
        const bell = Math.sin(midT * Math.PI);
        bedTiltRef.current = Math.min(0.72, bell * 0.88);
      } else {
        const exitT = Math.min(1, (p - 0.68) / 0.32);
        truckXRef.current = 0.4 + exitT * exitT * 11.5;
        bedTiltRef.current = Math.max(0, (1 - exitT * 3) * 0.25);
      }
    });
  }, [smoothProgress]);

  // 3D-extruded typography reveal synced to the truck unloading at center
  const revealOpacity = useTransform(smoothProgress, [0.28, 0.42, 0.78, 0.94], [0, 1, 1, 0.25]);
  const revealY = useTransform(smoothProgress, [0.28, 0.45], [56, 0]);
  const revealScale = useTransform(smoothProgress, [0.28, 0.46], [0.92, 1]);
  const pillarsOpacity = useTransform(smoothProgress, [0.36, 0.5, 0.82, 0.96], [0, 1, 1, 0.35]);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="arch-grid-bg"
      style={{
        position: 'relative',
        height: '240vh',
        backgroundColor: '#F4F1EA',
        borderTop: '1px solid rgba(20, 20, 20, 0.14)',
      }}
    >
      <div
        style={{
          position: 'sticky',
          top: '72px',
          height: 'calc(100vh - 72px)',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          overflow: 'hidden',
        }}
      >
        {/* Top Architectural Metadata Strip */}
        <div
          style={{
            maxWidth: '1440px',
            width: '100%',
            margin: '0 auto',
            padding: '1.5rem clamp(1.25rem, 4vw, 3rem) 0',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            flexWrap: 'wrap',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              letterSpacing: '0.16em',
              color: '#D95D39',
              textTransform: 'uppercase',
            }}
          >
            SEC 02 // HEAVY CIVIL &amp; STRUCTURAL DELIVERY
          </span>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              letterSpacing: '0.14em',
              color: '#3F3B37',
            }}
          >
            HYDRAULIC PAYLOAD SEQUENCE — CENTER STAGE UNLOAD
          </span>
        </div>

        {/* Center 3D-Extruded Typography & Capability Statement */}
        <div
          style={{
            maxWidth: '1440px',
            width: '100%',
            margin: '0 auto',
            padding: '0 clamp(1.25rem, 4vw, 3rem)',
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <motion.div
            style={{
              opacity: revealOpacity,
              y: revealY,
              scale: revealScale,
              transformOrigin: 'left bottom',
            }}
          >
            <div
              style={{
                display: 'inline-block',
                backgroundColor: '#141414',
                color: '#F4F1EA',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.74rem',
                letterSpacing: '0.18em',
                padding: '0.45rem 0.85rem',
                marginBottom: '1rem',
              }}
            >
              CONSTRUCTION &amp; DEVELOPMENT
            </div>

            <h2
              className="extruded-headline"
              style={{
                fontSize: 'clamp(3.1rem, 8.5vw, 7.2rem)',
                margin: '0 0 1rem',
                maxWidth: '14ch',
              }}
            >
              WHAT WE <span className="extruded-headline-accent">BUILD</span>
            </h2>

            <p
              style={{
                maxWidth: '640px',
                fontSize: 'clamp(1rem, 1.4vw, 1.18rem)',
                lineHeight: 1.6,
                color: '#3F3B37',
                margin: '0 0 1.75rem',
                fontWeight: 500,
              }}
            >
              From deep bedrock excavation to architectural topping-out, HALDEN delivers
              high-tolerance commercial towers, mixed-use residential landmarks, and
              automated logistics hubs with integrated structural rigor.
            </p>
          </motion.div>

          {/* 3-Column Capability Strip */}
          <motion.div
            style={{
              opacity: pillarsOpacity,
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1rem',
            }}
          >
            {CAPABILITY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.code}
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.72)',
                    border: '1px solid rgba(20, 20, 20, 0.14)',
                    borderTop: '3px solid #D95D39',
                    padding: '1rem 1.15rem',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '0.45rem',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.68rem',
                        letterSpacing: '0.12em',
                        color: '#D95D39',
                      }}
                    >
                      {pillar.code}
                    </span>
                    <Icon size={16} color="#141414" />
                  </div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-condensed)',
                      fontSize: '1.35rem',
                      letterSpacing: '0.05em',
                      margin: '0 0 0.3rem',
                      color: '#141414',
                    }}
                  >
                    {pillar.title}
                  </h3>
                  <p
                    style={{
                      margin: 0,
                      fontSize: '0.84rem',
                      lineHeight: 1.5,
                      color: '#3F3B37',
                    }}
                  >
                    {pillar.detail}
                  </p>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Bottom Dark Asphalt Road Strip + 3D Hydraulic Dump Truck */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            backgroundColor: '#141414',
            borderTop: '4px solid #3F3B37',
          }}
        >
          <DumpTruckCanvas
            truckXRef={truckXRef}
            bedTiltRef={bedTiltRef}
            height="clamp(140px, 21vh, 210px)"
            roadWidth={48}
            cameraDistance={11.2}
          />
        </div>
      </div>
    </section>
  );
}
