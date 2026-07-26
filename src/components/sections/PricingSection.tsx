'use client';

import { motion } from 'framer-motion';
import { plans } from '@/lib/data';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

export default function PricingSection() {
  return (
    <section id="pricing" className="relative py-24 px-6 bg-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-red-500 font-mono uppercase tracking-[0.3em] text-sm mb-4">Membership</p>
          <h2 className="text-4xl md:text-6xl font-black uppercase text-white tracking-tight">
            Choose Your <span className="text-gradient">Arena</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={cn(
                'relative rounded-3xl p-8 border transition-transform duration-300 hover:scale-[1.03]',
                plan.highlighted
                  ? 'bg-gradient-to-b from-red-900/30 to-black border-red-500 shadow-[0_0_50px_rgba(220,20,60,0.25)]'
                  : 'glass-dark border-white/10'
              )}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-red-600 text-white text-xs font-bold uppercase tracking-wide px-4 py-1 rounded-full">
                  Most Popular
                </span>
              )}
              <h3 className="text-2xl font-bold text-white uppercase">{plan.name}</h3>
              <div className="mt-4 mb-6">
                <span className="text-5xl font-black text-red-500">{plan.price}</span>
                <span className="text-gray-400">{plan.period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center text-gray-300">
                    <span className="mr-3 text-red-500">▸</span>
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                variant={plan.highlighted ? 'glow' : 'outline'}
                className="w-full"
                href="#join"
              >
                {plan.cta}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
