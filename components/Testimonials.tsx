'use client';
import { motion } from 'motion/react';
import Link from 'next/link';

export function Testimonials() {
  return (
    <section className="py-24 bg-background relative overflow-hidden flex items-center justify-center min-h-[400px]">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent blur-3xl pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto p-12 rounded-sm bg-surface-soft border border-border scale-95 md:scale-100">
          <div className="inline-flex items-center justify-center mb-6">
             <span className="text-[24px] text-primary">★</span>
          </div>
          <h2 className="font-display text-[28px] font-normal tracking-[-0.02em] mb-4 text-white">
            Now building selected websites.
          </h2>
          <p className="text-[#888] text-[14px] font-light mb-8 max-w-md mx-auto leading-relaxed">
            Orindle is accepting a limited number of early projects for businesses that want a cleaner, sharper, and more conversion-focused website.
          </p>
          <Link
            href="https://calendar.app.google/gnWB9ykYHK5hXKWH7"
            target="_blank"
            className="inline-block px-6 py-3 border border-white/20 text-white font-semibold text-[11px] uppercase tracking-[0.1em] hover:bg-white hover:text-black transition-colors"
          >
            Book a Free Website Audit
          </Link>
        </div>
      </div>
    </section>
  );
}
