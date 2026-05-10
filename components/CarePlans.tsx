'use client';
import { motion } from 'motion/react';

const carePlans = [
  {
    name: "Essential Care",
    price: "$49",
    period: "/month",
    features: [
      "Small website updates",
      "Monthly backup",
      "Speed check",
      "Basic support",
      "Security check"
    ]
  },
  {
    name: "Growth Care",
    price: "$99",
    period: "/month",
    features: [
      "Everything in Essential",
      "2 content updates/month",
      "Basic SEO improvements",
      "Monthly performance report",
      "Priority support"
    ]
  },
  {
    name: "Pro Care",
    price: "$199",
    period: "/month",
    features: [
      "Everything in Growth",
      "1 landing page update/month",
      "Blog upload support",
      "Conversion improvement suggestions",
      "Faster support"
    ]
  }
];

export function CarePlans() {
  return (
    <section className="py-24 bg-surface border-y border-border">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-normal tracking-[-0.02em] mb-4 text-white">
            Keep your website updated, secure, and improving.
          </h2>
          <p className="text-base text-[#999] font-light">
            Monthly care plans for peace of mind and ongoing growth.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {carePlans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-6 rounded-sm bg-surface/50 border border-border flex flex-col hover:border-border-hover transition-colors"
            >
              <h3 className="font-display text-[20px] m-0 text-white mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-[32px] font-display font-bold text-primary">{plan.price}</span>
                <span className="text-[#888] text-[11px]">{plan.period}</span>
              </div>
              <ul className="space-y-3 flex-1 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex flex-col text-[12px] text-[#BBB]">
                    <div className="flex items-center">
                       <span className="text-primary mr-2">✓</span>
                       <span>{feature}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
