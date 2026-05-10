'use client';
import { motion } from 'motion/react';
import Image from 'next/image';

const projects = [
  {
    title: "Coach Website",
    tagline: "Designed for trust, clarity, and lead generation.",
    image: "https://i.imgur.com/SOsMsly.jpeg"
  },
  {
    title: "Local Business Website",
    tagline: "Built to dominate local search and drive calls.",
    image: "https://i.imgur.com/nOCBZCg.jpeg"
  },
  {
    title: "Agency Website",
    tagline: "Premium aesthetics that close high-ticket clients.",
    image: "https://i.imgur.com/cdMHHYE.jpeg"
  }
];

export function Portfolio() {
  return (
    <section id="work" className="py-24 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-normal tracking-[-0.02em] mb-4 text-white">
            Websites designed to look premium and convert better.
          </h2>
          <p className="text-base text-[#999] font-light">
            A glimpse into the quality and aesthetic we bring to every project.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/3] mb-4 bg-surface-soft border border-border overflow-hidden rounded-sm">
                <Image 
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100 mix-blend-luminosity hover:mix-blend-normal"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="font-display text-[20px] m-0 text-white group-hover:text-primary transition-colors">{project.title}</h3>
              <p className="text-[#888] text-[11px] uppercase tracking-wide mt-2">{project.tagline}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
