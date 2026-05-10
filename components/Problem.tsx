'use client';
import { motion } from 'motion/react';
import { XCircle, CheckCircle2 } from 'lucide-react';

export function Problem() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-normal tracking-[-0.02em] mb-6 text-white leading-tight">
            Your website should do more than just look good.
          </h2>
          <p className="text-base text-[#999] font-light">
            We design websites with one goal: turning attention into action.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Most Websites */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 md:p-10 bg-surface-soft border border-border rounded-sm"
          >
            <div className="inline-flex items-center space-x-2 text-red-400 mb-6 font-medium">
              <XCircle size={20} />
              <span>Most Business Websites</span>
            </div>
            
            <ul className="space-y-4">
              {[
                'Look outdated and untrustworthy',
                'Confuse visitors with clutter',
                'Don’t explain the offer clearly',
                'Lack strong calls-to-action',
                'Lose potential leads and bookings',
                'Fail to build authority'
              ].map((item, i) => (
                <li key={i} className="flex items-start space-x-3 text-gray-400">
                  <span className="text-red-500 mt-1 opacity-50">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Orindle Websites */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 md:p-10 bg-surface/50 border border-border relative overflow-hidden rounded-sm"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[50px]" />
            <div className="inline-flex items-center space-x-2 text-primary mb-6 font-medium relative z-10">
              <CheckCircle2 size={20} />
              <span>Orindle Websites</span>
            </div>
            
            <ul className="space-y-4 relative z-10">
              {[
                'Premium design that builds instant trust',
                'Clear, focused, and intuitive layouts',
                'Messaging optimized for conversions',
                'Strategic buttons that drive action',
                'Built to generate consistent leads',
                'Establish you as the premium choice'
              ].map((item, i) => (
                <li key={i} className="flex items-start space-x-3 gap text-gray-300">
                  <CheckCircle2 size={16} className="text-primary mt-1 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
