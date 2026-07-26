'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const stats = [
  { value: 15000, label: 'Active Members', suffix: '+' },
  { value: 48, label: 'Expert Trainers', suffix: '' },
  { value: 3200, label: 'Square Meters', suffix: 'm²' },
  { value: 98, label: 'Success Rate', suffix: '%' },
];

export default function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const numbers = gsap.utils.toArray<HTMLElement>('.stat-number');
      numbers.forEach((el) => {
        const target = Number(el.dataset.value);
        const suffix = el.dataset.suffix || '';
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 2.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
          },
          onUpdate: () => {
            el.textContent = Math.floor(obj.val).toLocaleString('en-US') + suffix;
          },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 px-6 bg-black">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(220,20,60,0.12),transparent_50%)]" />
      <div className="relative z-10 max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-black uppercase text-center text-white mb-16 tracking-tight">
          Built on <span className="text-gradient">Numbers</span>
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass-dark rounded-2xl p-8 text-center hover:border-red-500/50 transition-colors duration-300"
            >
              <div
                className="stat-number text-5xl md:text-6xl font-black text-red-500 mb-2"
                data-value={stat.value}
                data-suffix={stat.suffix}
              >
                0
              </div>
              <div className="text-gray-400 uppercase tracking-wider text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
