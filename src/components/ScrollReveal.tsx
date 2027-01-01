import React, { createContext, useContext, useEffect, useRef, useState } from 'react';

const RevealContext = createContext<boolean>(true);

export const useRevealVisible = () => useContext(RevealContext);

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  immediate?: boolean;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  immediate = false,
}) => {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(immediate);
  const [entryDirection, setEntryDirection] = useState<'up' | 'down'>('down');

  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          } else {
            if (entry.boundingClientRect.top < 0) {
              setEntryDirection('up');
            } else {
              setEntryDirection('down');
            }
            setIsVisible(false);
          }
        });
      },
      {
        threshold: 0.04,
        rootMargin: '-12px 0px -12px 0px',
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenTransform =
    entryDirection === 'down'
      ? 'opacity-0 translate-y-10 scale-[0.98] blur-[3px]'
      : 'opacity-0 -translate-y-10 scale-[0.98] blur-[3px]';

  return (
    <RevealContext.Provider value={isVisible}>
      <div ref={outerRef} data-reveal-root="true" className={className}>
        <div
          className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:blur-0 ${
            isVisible ? 'opacity-100 translate-y-0 scale-100 blur-0' : hiddenTransform
          }`}
        >
          {children}
        </div>
      </div>
    </RevealContext.Provider>
  );
};

interface StaggerCardProps {
  index: number;
  children: React.ReactNode;
  className?: string;
}

export const StaggerCard: React.FC<StaggerCardProps> = ({
  index,
  children,
  className = '',
}) => {
  const isVisible = useRevealVisible();
  const delayMs = isVisible ? Math.min(index * 70, 420) : 0;

  return (
    <div
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-all duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
        isVisible
          ? 'opacity-100 translate-y-0 scale-100'
          : 'opacity-0 translate-y-5 scale-[0.97]'
      } ${className}`}
    >
      {children}
    </div>
  );
};
