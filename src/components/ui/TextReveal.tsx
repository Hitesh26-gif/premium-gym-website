'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface TextRevealProps {
  text: string;
  className?: string;
  /** Delay before the reveal starts (seconds) */
  delay?: number;
  /** Stagger between words (seconds) */
  stagger?: number;
}

// Splits text into words and reveals each with a masked upward slide on scroll.
export default function TextReveal({
  text,
  className,
  delay = 0,
  stagger = 0.08,
}: TextRevealProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const words = ref.current?.querySelectorAll('.tr-word');
      if (!words) return;
      gsap.from(words, {
        yPercent: 120,
        opacity: 0,
        duration: 0.9,
        ease: 'power4.out',
        stagger,
        delay,
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 88%',
        },
      });
    }, ref);
    return () => ctx.revert();
  }, [delay, stagger]);

  const words = text.split(' ');

  return (
    <span ref={ref} className={className} style={{ display: 'inline-block' }}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom">
          <span className="tr-word inline-block will-change-transform">{w}</span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  );
}
