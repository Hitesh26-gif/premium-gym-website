import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Draggable } from 'gsap/Draggable';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { TextPlugin } from 'gsap/TextPlugin';
import { CSSRulePlugin } from 'gsap/CSSRulePlugin';

// Only free/public GSAP plugins are registered.
gsap.registerPlugin(ScrollTrigger, Draggable, MotionPathPlugin, TextPlugin, CSSRulePlugin);

// GSAP global defaults for premium feel
gsap.config({
  nullTargetWarn: false,
  force3D: true,
  autoSleep: 120,
});

export const configureScrollTrigger = () => {
  ScrollTrigger.defaults({
    toggleActions: 'play none none reverse',
    markers: false,
  });

  if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    ScrollTrigger.getAll().forEach((t) => t.kill());
  }
};

export const easings = {
  power4: 'power4.out',
  expo: 'expo.out',
  elastic: 'elastic.out(1, 0.5)',
  back: 'back.out(1.7)',
} as const;

export const scrollTriggerDefaults = {
  start: 'top 80%',
  end: 'bottom 20%',
  toggleActions: 'play none none reverse',
} as const;

export default gsap;
