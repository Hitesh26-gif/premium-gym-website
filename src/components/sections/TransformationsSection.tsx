'use client';

import { motion } from 'framer-motion';
import { transformations } from '@/lib/data';

export default function TransformationsSection() {
  return (
    <section id="transformations" className="relative py-24 px-6 bg-black overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(220,20,60,0.1),transparent_50%)]" />
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-red-500 font-mono uppercase tracking-[0.3em] text-sm mb-4">Results</p>
          <h2 className="text-4xl md:text-6xl font-black uppercase text-white tracking-tight">
            Real <span className="text-gradient">Transformations</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {transformations.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="glass-dark rounded-3xl overflow-hidden group"
            >
              <div className="aspect-video overflow-hidden relative">
                <img
                  src={t.image}
                  alt={t.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                  {t.duration}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white uppercase">{t.name}</h3>
                <p className="text-red-500 font-semibold mt-1">{t.result}</p>
                <p className="text-gray-400 italic mt-3">&ldquo;{t.quote}&rdquo;</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
