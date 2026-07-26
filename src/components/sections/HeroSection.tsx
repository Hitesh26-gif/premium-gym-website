'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import dynamic from 'next/dynamic';
import { Button } from '@/components/ui/Button';

const Scene = dynamic(() => import('@/components/three/Scene'), { ssr: false });

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax the 3D scene container on scroll
      gsap.to(bgRef.current, {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black"
    >
      {/* Three.js 3D background */}
      <div ref={bgRef} className="absolute inset-0 z-0">
        <Scene />
      </div>

      {/* Gradient overlays for luxury dark/red mood */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/70 via-black/40 to-black pointer-events-none" />
      <div className="absolute inset-0 z-10 bg-[radial-gradient(circle_at_center,rgba(220,20,60,0.15),transparent_60%)] pointer-events-none" />

      {/* Cinematic content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-20 text-center px-6 max-w-5xl"
      >
        <motion.p
          variants={itemVariants}
          className="text-red-500 font-mono uppercase tracking-[0.4em] text-sm md:text-base mb-6"
        >
          Elite Gym Experience
        </motion.p>

        <motion.h1
          variants={itemVariants}
          className="text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter text-white leading-[0.9]"
        >
          Forge
          <span className="block text-gradient">Yourself</span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mt-8 text-lg md:text-2xl text-gray-300 max-w-2xl mx-auto"
        >
          Elevate your fitness journey with cutting-edge equipment, expert trainers,
          and an atmosphere built for champions.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="mt-12 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button variant="glow" size="lg" href="#join">
            Join Now
          </Button>
          <Button variant="outline" size="lg" href="#pricing">
            View Memberships
          </Button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <div className="w-6 h-10 border-2 border-red-500/50 rounded-full flex justify-center pt-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-red-500"
          />
        </div>
      </motion.div>
    </section>
  );
}
