'use client';
import { motion } from 'motion/react';
import { Check, X } from 'lucide-react';

export function Comparison() {
  return (
    <section className="py-24 bg-surface border-y border-border overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-normal tracking-[-0.02em] mb-4 text-white">
            Not just a pretty website.
          </h2>
          <p className="text-base text-[#999] font-light">
            Why investing in a premium agency outcompetes cheap templates.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-0 border border-border rounded-sm overflow-hidden bg-background">
            {/* Cheap Builders */}
            <div className="p-8 md:p-12 border-b md:border-b-0 md:border-r border-border">
              <h3 className="text-2xl font-bold mb-8 text-gray-300">Cheap website builders</h3>
              <ul className="space-y-6">
                {[
                  "Generic templates",
                  "No conversion strategy",
                  "Confusing layout",
                  "Weak messaging",
                  "DIY setup",
                  "Little support"
                ].map((item, i) => (
                  <li key={i} className="flex items-center space-x-4 text-gray-400">
                    <X size={20} className="text-red-500/70 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Orindle */}
            <div className="p-8 md:p-12 relative overflow-hidden bg-surface/50 border-t md:border-t-0 border-border">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[80px]" />
              <h3 className="font-display text-[24px] mb-8 text-white flex items-center gap-3 tracking-wide uppercase">
                Orindle
              </h3>
              <ul className="space-y-6 relative z-10">
                {[
                  "Premium custom layout",
                  "Conversion-focused structure",
                  "Clear offer messaging",
                  "Strong call-to-actions",
                  "Done-for-you build",
                  "Ongoing support available"
                ].map((item, i) => (
                  <li key={i} className="flex items-center space-x-4 text-gray-200">
                    <Check size={20} className="text-primary shrink-0" />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
