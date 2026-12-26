import { useEffect, useRef, useState } from 'react';

interface AnimatedCounterProps {
  target: number;
  prefix?: string;
  reducedMotion: boolean;
  className?: string;
}

export function AnimatedCounter({ target, prefix = '', reducedMotion, className = '' }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [displayValue, setDisplayValue] = useState<number>(target);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (reducedMotion || hasAnimated.current) {
      setDisplayValue(target);
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplayValue(target);
      return;
    }

    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      return;
    }

    let frameId = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            const startVal = target > 100 ? target - 45 : 0;
            const duration = 800;
            let startTime: number | null = null;

            const step = (ts: number) => {
              if (startTime === null) startTime = ts;
              const progress = Math.min((ts - startTime) / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              setDisplayValue(Math.floor(startVal + (target - startVal) * eased));
              if (progress < 1) {
                frameId = requestAnimationFrame(step);
              } else {
                setDisplayValue(target);
              }
            };

            frameId = requestAnimationFrame(step);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [target, reducedMotion]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {displayValue}
    </span>
  );
}
