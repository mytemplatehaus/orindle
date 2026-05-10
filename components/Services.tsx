'use client';
import { motion } from 'motion/react';
import { LayoutTemplate, Layers, MousePointerClick, RefreshCcw, CalendarCheck, ShieldCheck } from 'lucide-react';

const services = [
  {
    icon: <LayoutTemplate size={24} />,
    title: "One-Page Websites",
    description: "Perfect for creators, freelancers, and small businesses that need a premium online presence fast."
  },
  {
    icon: <Layers size={24} />,
    title: "Business Websites",
    description: "Multi-page websites for service businesses that need trust, clarity, and more inquiries."
  },
  {
    icon: <MousePointerClick size={24} />,
    title: "Landing Pages",
    description: "High-converting pages for campaigns, offers, launches, and paid traffic."
  },
  {
    icon: <RefreshCcw size={24} />,
    title: "Website Redesigns",
    description: "Turn an outdated website into a modern, premium, conversion-focused experience."
  },
  {
    icon: <CalendarCheck size={24} />,
    title: "Booking Websites",
    description: "Websites with booking links, contact forms, Calendly integrations, and lead capture."
  },
  {
    icon: <ShieldCheck size={24} />,
    title: "Website Care",
    description: "Ongoing support, updates, improvements, and maintenance after launch."
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-surface border-t border-border">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-normal tracking-[-0.02em] mb-4 text-white">
            Websites built for growth.
          </h2>
          <p className="text-base text-[#999] font-light">
            Everything you need to establish a premium presence and convert visitors.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-6 bg-surface-soft border border-border hover:border-primary/50 transition-colors flex flex-col"
            >
              <div className="text-primary mb-4 shrink-0 transition-transform group-hover:scale-110 origin-left">
                {service.icon}
              </div>
              <h3 className="text-[13px] font-semibold text-primary mb-2 uppercase tracking-wide">{service.title}</h3>
              <p className="text-[11px] text-[#777] leading-[1.6]">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
