'use client';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';

const benefits = [
  "Premium design that builds trust",
  "Mobile-first responsive layouts",
  "Clear messaging and call-to-actions",
  "Fast delivery",
  "Lead-focused structure",
  "Simple process",
  "SEO-ready setup",
  "Ongoing support available"
];

export function Benefits() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row gap-16 md:items-center max-w-6xl mx-auto">
          <div className="md:w-1/2">
            <h2 className="font-display text-4xl md:text-5xl font-normal tracking-[-0.02em] mb-6 text-white">
              Why businesses choose Orindle.
            </h2>
            <p className="text-base text-[#999] font-light mb-8 max-w-md">
              We focus on what actually matters: design that elevates your brand and strategy that gets results.
            </p>
            <a 
              href="#pricing"
              className="inline-flex items-center space-x-2 text-primary font-semibold text-[11px] uppercase tracking-[0.1em] hover:text-white transition-colors"
            >
              <span>Explore our packages</span>
              <span className="text-xl">→</span>
            </a>
          </div>
          
          <div className="md:w-1/2">
            <div className="grid sm:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-start space-x-3 p-4 rounded-sm bg-surface-soft border border-border"
                >
                  <div className="w-5 h-5 flex items-center justify-center shrink-0 mt-0.5">
                    <Check size={16} className="text-primary" />
                  </div>
                  <span className="text-[#BBB] text-[12px]">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
