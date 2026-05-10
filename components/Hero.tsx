'use client';
import { motion } from 'motion/react';
import Link from 'next/link';
import Image from 'next/image';

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden border-b border-white/5">
      {/* Background soft gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[500px] bg-primary/20 blur-[120px] rounded-full pointer-events-none -z-10" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <div className="mb-4">
            <span className="text-[12px] font-semibold text-primary uppercase tracking-[2px]">Premium Website Agency</span>
          </div>
          
          <h1 className="font-display text-5xl md:text-6xl text-white tracking-[-0.02em] font-normal mb-6 leading-[1.1]">
            <span className="block">Premium websites</span> that turn visitors into <span className="text-primary">clients.</span>
          </h1>
          
          <p className="text-base text-[#999] max-w-lg mx-auto mb-10 leading-[1.6]">
            Orindle builds clean, conversion-focused websites for service businesses, creators, consultants, and brands that want more leads, bookings, and trust.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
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
          
          <p className="text-xs text-[#555] uppercase tracking-widest font-medium">
            Built for service businesses, creators, consultants, and growing brands.
          </p>
        </motion.div>

        {/* Hero Visual */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-20 mx-auto max-w-5xl relative"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent z-10 2xl:hidden" />
          <div className="rounded-sm border border-border bg-surface-soft p-2 md:p-4 shadow-sm relative overflow-hidden backdrop-blur-sm">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/30 blur-[80px]" />
            <div className="relative rounded-sm overflow-hidden bg-black border border-white/5 shadow-inner aspect-[16/9] flex items-center justify-center">
              {/* Abstract Representation of a premium website interface */}
              <div className="absolute inset-0 overflow-hidden">
                <div className="w-full h-12 bg-surface-soft border-b border-border flex items-center px-4 gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-sm bg-gray-600" />
                    <div className="w-3 h-3 rounded-sm bg-gray-600" />
                    <div className="w-3 h-3 rounded-sm bg-gray-600" />
                  </div>
                </div>
                {/* Mockup content */}
                <div className="p-8 md:p-12 flex h-full">
                  <div className="w-1/2 flex flex-col justify-center space-y-6">
                     <div className="w-24 h-6 rounded-sm bg-primary/20" />
                     <div className="space-y-4">
                       <div className="w-[80%] h-12 rounded-sm bg-surface-hover" />
                       <div className="w-[60%] h-12 rounded-sm bg-surface-hover" />
                     </div>
                     <div className="w-[70%] h-24 rounded-sm bg-border" />
                     <div className="flex gap-4">
                        <div className="w-32 h-10 rounded-sm bg-primary" />
                        <div className="w-32 h-10 rounded-sm bg-surface-hover" />
                     </div>
                  </div>
                  <div className="w-1/2 flex items-center justify-center relative">
                     <div className="w-64 h-80 bg-surface-hover rounded-sm rotate-6 absolute" />
                     <div className="w-64 h-80 bg-border rounded-sm -rotate-3 border border-white/10" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
