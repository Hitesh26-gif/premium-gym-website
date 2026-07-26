'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', goal: 'general' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="join" className="relative py-24 px-6 bg-gradient-to-b from-[#0a0a0a] to-black">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-red-500 font-mono uppercase tracking-[0.3em] text-sm mb-4">Join Now</p>
          <h2 className="text-4xl md:text-6xl font-black uppercase text-white tracking-tight">
            Start Your <span className="text-gradient">Legacy</span>
          </h2>
          <p className="text-gray-400 mt-4">Claim a free VIP tour and first session.</p>
        </div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-dark rounded-3xl p-8 space-y-6"
        >
          <div>
            <label className="block text-sm uppercase tracking-wide text-gray-400 mb-2">Full Name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-red-500 focus:outline-none transition-colors"
              placeholder="Your name"
            />
          </div>
          <div>
            <label className="block text-sm uppercase tracking-wide text-gray-400 mb-2">Email</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-red-500 focus:outline-none transition-colors"
              placeholder="you@email.com"
            />
          </div>
          <div>
            <label className="block text-sm uppercase tracking-wide text-gray-400 mb-2">Goal</label>
            <select
              value={form.goal}
              onChange={(e) => setForm({ ...form, goal: e.target.value })}
              className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-red-500 focus:outline-none transition-colors"
            >
              <option value="general">General Fitness</option>
              <option value="strength">Build Strength</option>
              <option value="cut">Cut & Tone</option>
              <option value="athlete">Athletic Performance</option>
            </select>
          </div>

          <Button type="submit" variant="glow" size="lg" className="w-full">
            {submitted ? 'Request Received ✓' : 'Claim Free Session'}
          </Button>
          {submitted && (
            <p className="text-center text-red-400 text-sm">
              Thanks {form.name || 'champion'} — our team will reach out within 24h.
            </p>
          )}
        </motion.form>

        <div className="mt-12 text-center text-gray-500 text-sm">
          <p>123 Iron Street, Downtown • +1 (555) 000-IRON • hello@forgeyourself.gym</p>
        </div>
      </div>
    </section>
  );
}
