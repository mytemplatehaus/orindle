'use client';
import { motion } from 'motion/react';
import Link from 'next/link';

export function Cta() {
  return (
    <section id="audit" className="py-32 relative overflow-hidden bg-black border-t border-white/10">
      {/* Background elements */}
      <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/abstract/1920/1080')] opacity-10 bg-cover bg-center mix-blend-overlay" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-primary/20 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="font-display text-4xl md:text-[48px] font-normal tracking-[-0.02em] mb-6 leading-[1.1] text-white">
            Ready for a website that actually helps your business grow?
          </h2>
          <p className="text-base text-[#999] max-w-2xl mx-auto mb-12 font-light">
            Book a free website audit and we’ll show you what can be improved on your current website or help you plan a new one.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="https://calendar.app.google/gnWB9ykYHK5hXKWH7"
              target="_blank"
              className="w-full sm:w-auto px-6 py-3 bg-primary text-black font-semibold text-[11px] uppercase tracking-[0.1em] hover:bg-primary-dark transition-colors"
            >
              Book a Free Website Audit
            </Link>
            <Link
              href="#pricing"
              className="w-full sm:w-auto px-6 py-3 bg-transparent border border-white/20 text-white font-semibold text-[11px] uppercase tracking-[0.1em] hover:border-white/40 transition-colors"
            >
              View Packages
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
