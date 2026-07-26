'use client';

import { forwardRef, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { cn } from '@/lib/utils';

type Variant = 'glow' | 'outline' | 'solid' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  href?: string;
  magnetic?: boolean;
}

const variantStyles: Record<Variant, string> = {
  glow: 'bg-red-600 text-white shadow-[0_0_20px_rgba(220,20,60,0.5)] hover:shadow-[0_0_40px_rgba(255,69,0,0.8)] hover:bg-red-500 border border-red-500/40',
  outline: 'bg-transparent text-white border border-red-500/60 hover:border-red-500 hover:bg-red-500/10',
  solid: 'bg-white text-black hover:bg-gray-200',
  ghost: 'bg-transparent text-gray-300 hover:text-white',
};

const sizeStyles: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

function Magnetic({ children, ...props }: { children: React.ReactNode } & ButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 });
  const sy = useSpring(y, { stiffness: 200, damping: 15 });

  const onMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set(e.clientX - (rect.left + rect.width / 2));
    y.set(e.clientY - (rect.top + rect.height / 2));
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: sx, y: sy, display: 'inline-block' }}
    >
      {children}
    </motion.div>
  );
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'glow', size = 'md', className, href, children, magnetic = true, ...props }, ref) => {
    const classes = cn(
      'inline-flex items-center justify-center rounded-full font-semibold uppercase tracking-wide transition-all duration-300 transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-red-500/60',
      variantStyles[variant],
      sizeStyles[size],
      className
    );

    const inner = href ? (
      <a href={href} className={classes}>
        {children}
      </a>
    ) : (
      <button ref={ref} className={classes} {...props}>
        {children}
      </button>
    );

    return magnetic ? <Magnetic>{inner}</Magnetic> : inner;
  }
);

Button.displayName = 'Button';
