'use client';

import { motion } from 'framer-motion';

const words = [
  'STRENGTH',
  'POWER',
  'ENDURANCE',
  'DISCIPLINE',
  'TRANSFORMATION',
  'CHAMPION',
  'FORGE',
  'LEGACY',
];

export default function MarqueeSection() {
  return (
    <div className="relative overflow-hidden border-y border-red-500/20 bg-gradient-to-r from-black via-[#1a0a0e] to-black py-6">
      <div className="flex whitespace-nowrap">
        {[0, 1].map((row) => (
          <motion.div
            key={row}
            className="flex shrink-0"
            animate={{ x: row === 0 ? ['0%', '-100%'] : ['-100%', '0%'] }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          >
            {words.concat(words).map((w, i) => (
              <span
                key={i}
                className="mx-8 text-4xl md:text-6xl font-black uppercase tracking-tight text-transparent"
                style={{
                  WebkitTextStroke: '1px rgba(220,20,60,0.5)',
                }}
              >
                {w}
                <span className="text-crimson mx-4">/</span>
              </span>
            ))}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
