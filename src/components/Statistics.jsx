import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

function AnimatedValue({ target, suffix = '' }) {
  const reducedMotion = usePrefersReducedMotion();
  const [display, setDisplay] = useState(reducedMotion ? target : 0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (reducedMotion) {
      setDisplay(target);
      return undefined;
    }
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setDisplay(target);
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion, target]);

  useEffect(() => {
    if (!started || reducedMotion) return undefined;
    const duration = 800;
    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setDisplay(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [started, target, reducedMotion]);

  return (
    <span ref={ref} className="stat-value">
      {display.toLocaleString('id-ID')}
      {suffix}
    </span>
  );
}

export default function Statistics({ items }) {
  return (
    <section className="stats-band" aria-label="Ringkasan informasi koperasi">
      <div className="container">
        <div className="stats-grid">
          {items.map((item) => (
            <div key={item.id} className="stat-item">
              <span className="stat-label">{item.label}</span>
              {typeof item.value === 'number' ? (
                <AnimatedValue target={item.value} suffix={item.suffix} />
              ) : (
                <span className="stat-placeholder">{item.placeholderLabel}</span>
              )}
              <p className="stat-note">{item.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
