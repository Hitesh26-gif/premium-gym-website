'use client';

import { motion } from 'framer-motion';
import { trainers } from '@/lib/data';

export default function TrainersSection() {
  return (
    <section id="trainers" className="relative py-24 px-6 bg-gradient-to-b from-black to-[#0a0a0a]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-red-500 font-mono uppercase tracking-[0.3em] text-sm mb-4">The Coaches</p>
          <h2 className="text-4xl md:text-6xl font-black uppercase text-white tracking-tight">
            Meet The <span className="text-gradient">Legends</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trainers.map((t, i) => (
            <motion.article
              key={t.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative rounded-2xl overflow-hidden glass-dark"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={t.image}
                  alt={t.name}
                  loading="lazy"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
              <div className="absolute bottom-0 p-5">
                <h3 className="text-xl font-bold text-white uppercase">{t.name}</h3>
                <p className="text-red-500 text-sm font-semibold">{t.role}</p>
                <p className="text-gray-400 text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {t.bio}
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {t.specialties.map((s) => (
                    <span
                      key={s}
                      className="text-xs px-2 py-1 rounded-full bg-red-500/20 text-red-300 border border-red-500/30"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
