import { useEffect, useRef, useState } from 'react';

interface MagneticCursorProps {
  reducedMotion: boolean;
}

export function MagneticCursor({ reducedMotion }: MagneticCursorProps) {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<SVGCircleElement | null>(null);

  const [hasFinePointer, setHasFinePointer] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(pointer: fine)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(pointer: fine)');
    const onChange = (e: MediaQueryListEvent) => setHasFinePointer(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const enabled = !reducedMotion && hasFinePointer;

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('has-custom-cursor');
      return;
    }

    document.body.classList.add('has-custom-cursor');

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const target = { x: pos.x, y: pos.y };
    let magneticEl: HTMLElement | null = null;
    let isVisible = false;
    let rafId = 0;

    const RADIUS = 18;
    const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

    const updateRing = () => {
      if (!ringRef.current) return;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const scrollRatio =
        docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      ringRef.current.style.strokeDasharray = `${CIRCUMFERENCE}`;
      ringRef.current.style.strokeDashoffset = `${
        CIRCUMFERENCE * (1 - scrollRatio)
      }`;
    };

    const onMouseMove = (e: MouseEvent) => {
      isVisible = true;
      const el = (e.target as HTMLElement | null)?.closest(
        '[data-magnetic]'
      ) as HTMLElement | null;

      magneticEl = el;

      if (el) {
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        target.x = e.clientX + (cx - e.clientX) * 0.35;
        target.y = e.clientY + (cy - e.clientY) * 0.35;
      } else {
        target.x = e.clientX;
        target.y = e.clientY;
      }
    };

    const onMouseLeave = () => {
      isVisible = false;
    };

    const tick = () => {
      pos.x += (target.x - pos.x) * 0.18;
      pos.y += (target.y - pos.y) * 0.18;

      if (outerRef.current) {
        const scale = magneticEl ? 1.45 : 1;
        outerRef.current.style.opacity = isVisible ? '1' : '0';
        outerRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) scale(${scale})`;
      }

      if (dotRef.current) {
        dotRef.current.style.opacity = isVisible ? '1' : '0';
        dotRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%)`;
      }

      updateRing();
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('scroll', updateRing, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('scroll', updateRing);
      document.body.classList.remove('has-custom-cursor');
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={outerRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[100] opacity-0 transition-[opacity] duration-200"
      >
        <svg width="44" height="44" viewBox="0 0 44 44" className="-rotate-90">
          <circle
            cx="22"
            cy="22"
            r="18"
            fill="none"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="1.25"
          />
          <circle
            ref={ringRef}
            cx="22"
            cy="22"
            r="18"
            fill="none"
            stroke="#e89b3c"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[100] h-1.5 w-1.5 rounded-full bg-[#f7be6d] opacity-0 shadow-[0_0_8px_#e89b3c]"
      />
    </>
  );
}
