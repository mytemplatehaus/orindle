'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: "How long does it take to build a website?",
    a: "Launch websites usually take 3–5 days. Business websites take 7–10 days. Growth websites take 10–14 days depending on content and revisions."
  },
  {
    q: "Do I need to provide website copy?",
    a: "You can provide your own copy, or Orindle can help polish and structure your copy for clarity and conversions."
  },
  {
    q: "Can you redesign my existing website?",
    a: "Yes. Orindle can redesign outdated websites into cleaner, more premium, conversion-focused websites."
  },
  {
    q: "Will my website work on mobile?",
    a: "Yes. Every website is designed to be responsive across desktop, tablet, and mobile."
  },
  {
    q: "Can you connect forms, WhatsApp, or Calendly?",
    a: "Yes. We can add contact forms, booking links, WhatsApp buttons, email buttons, and call buttons."
  },
  {
    q: "Do you offer monthly support?",
    a: "Yes. Orindle offers monthly care plans for updates, support, backups, and ongoing improvements."
  },
  {
    q: "Do you work with international clients?",
    a: "Yes. Orindle works with clients globally through online calls and digital project delivery."
  },
  {
    q: "What platform do you build on?",
    a: "Orindle can build on modern no-code and website platforms depending on the client’s needs."
  }
];

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-surface border-t border-border">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-normal tracking-[-0.02em] text-white">
            Common questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            
            return (
              <div 
                key={index} 
                className={`border rounded-sm overflow-hidden transition-colors ${
                  isOpen ? 'bg-surface-soft border-border' : 'bg-transparent border-transparent hover:border-border'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex justify-between items-center p-6 text-left focus:outline-none"
                >
                  <span className="font-medium text-[16px] text-[#E5E5E5] pr-8">{faq.q}</span>
                  {isOpen ? (
                     <Minus className="text-primary shrink-0" size={20} />
                  ) : (
                     <Plus className="text-gray-500 shrink-0" size={20} />
                  )}
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 text-[#999] text-[14px] font-light leading-relaxed">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
