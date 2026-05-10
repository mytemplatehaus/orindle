'use client';
import { motion } from 'motion/react';

const steps = [
  {
    number: "01",
    title: "Discover",
    description: "We understand your business, offer, audience, and website goals."
  },
  {
    number: "02",
    title: "Design",
    description: "We create a clean, premium website layout focused on trust and conversions."
  },
  {
    number: "03",
    title: "Build",
    description: "We build the full website, optimize it for mobile, and connect forms or booking links."
  },
  {
    number: "04",
    title: "Launch",
    description: "We test everything, launch your website, and support you after delivery."
  }
];

export function Process() {
  return (
    <section id="process" className="py-24 bg-surface border-t border-border overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-normal tracking-[-0.02em] mb-4 text-white">
            A simple process from idea to launch.
          </h2>
          <p className="text-base text-[#999] font-light">
            We handle the heavy lifting so you can focus on your business.
          </p>
        </div>

        <div className="max-w-5xl mx-auto bg-surface p-8 rounded-sm">
          <div className="text-[10px] uppercase tracking-[2px] text-[#555] mb-8 text-center md:text-left">Our Simple 4-Step Process</div>
          
          <div className="flex flex-col md:flex-row gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative z-10 p-6 bg-surface-soft border border-border flex flex-col items-center text-center rounded-sm flex-1"
              >
                <div className="mb-4 shrink-0 text-[#888] font-bold text-lg">
                  {step.number}
                </div>
                <h3 className="text-[12px] uppercase text-[#555] tracking-widest font-semibold mb-2">{step.title}</h3>
                <p className="text-[#777] text-[11px] leading-[1.6]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
