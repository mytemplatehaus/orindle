'use client';
import { motion } from 'motion/react';
import Link from 'next/link';

const packages = [
  {
    name: "Launch Website",
    price: "$499",
    bestFor: "Simple online presence",
    features: [
      "1-page premium website",
      "Up to 7 sections",
      "Mobile responsive design",
      "Contact form",
      "WhatsApp/call/email button",
      "Basic SEO setup",
      "Speed optimization",
      "Google Analytics setup",
      "1 revision",
      "Delivery in 3–5 days"
    ],
    cta: "Start with Launch",
    href: "https://calendar.app.google/gnWB9ykYHK5hXKWH7",
    popular: false
  },
  {
    name: "Business Website",
    price: "$997",
    bestFor: "Service businesses that want more leads and trust",
    features: [
      "3–5 page website",
      "Home, About, Services, Contact, Pricing/Booking page",
      "Conversion-focused layout",
      "Mobile responsive design",
      "Contact/lead form",
      "Booking integration",
      "Basic website copy polish",
      "Basic SEO for each page",
      "Google Analytics setup",
      "Speed and mobile check",
      "2 revisions",
      "Delivery in 7–10 days"
    ],
    cta: "Book a Free Audit",
    href: "https://calendar.app.google/gnWB9ykYHK5hXKWH7",
    popular: true
  },
  {
    name: "Growth Website",
    price: "$1,997",
    bestFor: "Serious businesses ready to grow",
    features: [
      "5–8 page website",
      "Custom premium design",
      "Homepage conversion strategy",
      "Full website copy support",
      "Testimonials/case study sections",
      "Booking/contact funnel",
      "Blog or CMS setup",
      "Basic on-page SEO",
      "Google Analytics + Search Console setup",
      "Lead magnet or newsletter section",
      "3 revisions",
      "Delivery in 10–14 days"
    ],
    cta: "Apply for Growth Website",
    href: "https://calendar.app.google/gnWB9ykYHK5hXKWH7",
    popular: false
  }
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-normal tracking-[-0.02em] mb-4 text-white">
            Simple packages for every stage.
          </h2>
          <p className="text-base text-[#999] font-light">
            No hidden fees. Premium design at every tier.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative flex flex-col p-6 rounded-sm border ${
                pkg.popular 
                  ? 'bg-surface-soft border-primary/30 z-10' 
                  : 'bg-surface-soft border-border hover:border-border-hover transition-colors'
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-display text-[20px] m-0 text-white">{pkg.name}</h3>
                {pkg.popular && (
                  <span className="bg-primary/15 text-primary px-2 py-1 text-[9px] font-bold uppercase tracking-[1px] rounded-sm">
                    Most Popular
                  </span>
                )}
              </div>
              
              <div className="mb-6">
                <p className="text-[#888] text-[11px] h-8 leading-[1.4] mb-3">{pkg.bestFor}</p>
                <div className="text-[32px] font-display font-bold text-primary">{pkg.price}</div>
              </div>

              <ul className="mb-8 flex-1 space-y-3">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-start text-[12px] text-[#BBB]">
                    <span className="text-primary mr-2">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={pkg.href}
                target="_blank"
                className={`w-full py-3 text-center text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors border ${
                  pkg.popular
                    ? 'bg-primary text-black border-primary hover:bg-primary-dark'
                    : 'bg-transparent text-white border-white/20 hover:border-white/40'
                }`}
              >
                {pkg.cta}
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-[#888] font-light text-[14px]">
            Need a larger website?
            <br />
            <br />
            <span className="text-white font-medium">Authority websites start at $3,500.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
