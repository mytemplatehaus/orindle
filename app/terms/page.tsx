import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Read the Terms of Service for Orindle to understand the rules and guidelines for using our services.',
  keywords: ['terms of service', 'Orindle terms', 'service agreement'],
  alternates: {
    canonical: 'https://orindle.com/terms',
  },
  openGraph: {
    title: 'Terms of Service | Orindle',
    description: 'Read the Terms of Service for Orindle to understand the rules and guidelines for using our services.',
    url: 'https://orindle.com/terms',
    type: 'website',
    siteName: 'Orindle',
    images: [
      {
        url: 'https://i.imgur.com/YYKXsl6.png',
        width: 1200,
        height: 630,
        alt: 'Orindle - Terms of Service',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'Terms of Service | Orindle',
    description: 'Read the Terms of Service for Orindle to understand the rules and guidelines for using our services.',
    images: ['https://i.imgur.com/YYKXsl6.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function TermsOfService() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://orindle.com/terms#webpage",
        "url": "https://orindle.com/terms",
        "name": "Terms of Service | Orindle",
        "description": "Terms of Service for Orindle. Read the terms and conditions for using our services.",
        "isPartOf": {
          "@id": "https://orindle.com/#website"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://orindle.com/terms#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://orindle.com/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Terms of Service",
            "item": "https://orindle.com/terms"
          }
        ]
      }
    ]
  };

  return (
    <div className="flex flex-col min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main className="flex-1 pt-32 pb-24 bg-background">
        <div className="container mx-auto px-6 md:px-12 max-w-3xl">
          <div className="mb-12">
            <h1 className="font-display text-4xl md:text-5xl font-normal tracking-[-0.02em] mb-4 text-white">
              Terms of Service
            </h1>
            <p className="text-[#888] text-[14px]">
              Last Updated: May 10, 2026
            </p>
          </div>

          <div className="space-y-10 text-[#CCC] font-light leading-relaxed">
            <p className="text-[16px]">
              Welcome to ORINDLE. By using our website, booking a call, submitting a form, or purchasing our services, you agree to these Terms of Service.
            </p>

            <div>
              <h2 className="font-display text-2xl text-white font-normal mb-4">1. About ORINDLE</h2>
              <p>ORINDLE provides website-related services, which may include website design, website development, landing pages, branding, strategy, maintenance, and other digital services.</p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-white font-normal mb-4">2. Use of Our Website</h2>
              <p className="mb-4">You agree to use our website only for lawful purposes. You must not:</p>
              <ul className="list-disc pl-6 space-y-2 text-[#999]">
                <li>Misuse the website</li>
                <li>Attempt to hack, damage, or disrupt the website</li>
                <li>Submit false or misleading information</li>
                <li>Copy our content, branding, or materials without permission</li>
                <li>Use our website for spam, fraud, or illegal activity</li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-2xl text-white font-normal mb-4">3. Bookings and Consultations</h2>
              <p className="mb-4">When you book a call with ORINDLE, you agree to provide accurate information.</p>
              <p>A booking does not guarantee that we will accept your project. We may choose whether a project is a good fit based on scope, availability, budget, and requirements.</p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-white font-normal mb-4">4. Services and Project Scope</h2>
              <p className="mb-4">The exact services, deliverables, timeline, and pricing will be discussed and agreed upon before work begins.</p>
              <p>Any extra work outside the agreed scope may require additional charges and timeline adjustments.</p>
            </div>

            <div>
               <h2 className="font-display text-2xl text-white font-normal mb-4">5. Payments</h2>
               <p className="mb-4">Payment terms will be shared before the start of a project.</p>
               <p className="mb-4">Depending on the project, ORINDLE may require full payment, partial payment, or milestone-based payment before delivering final work.</p>
               <p>Payments may be processed through third-party payment providers.</p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-white font-normal mb-4">6. Refund Policy</h2>
              <p className="mb-4">Refunds are handled based on the project stage and work completed.</p>
              <p className="mb-4">Once work has started, payments may be partially or fully non-refundable, depending on the time, effort, and resources already used.</p>
              <p>Custom digital services, design work, website development, and strategy work are generally not refundable after delivery or approval.</p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-white font-normal mb-4">7. Client Responsibilities</h2>
              <p className="mb-4">To complete the project smoothly, the client must provide required materials, content, images, brand details, feedback, and approvals on time.</p>
              <p>Delays in providing required information may delay the project timeline.</p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-white font-normal mb-4">8. Revisions</h2>
              <p className="mb-4">Revisions are included only if mentioned in the agreed project scope.</p>
              <p>Extra revisions, major design changes, or new feature requests may cost extra.</p>
            </div>

            <div>
               <h2 className="font-display text-2xl text-white font-normal mb-4">9. Ownership of Work</h2>
               <p className="mb-4">After full payment is received, the client will own the final approved deliverables created specifically for them.</p>
               <p>ORINDLE may still use general knowledge, skills, ideas, frameworks, and non-confidential methods gained during the project.</p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-white font-normal mb-4">10. Portfolio Usage</h2>
              <p className="mb-4">Unless agreed otherwise, ORINDLE may display completed work, screenshots, project names, or results in its portfolio, website, social media, or marketing materials.</p>
              <p>If you want your project to remain private, please tell us before the project begins.</p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-white font-normal mb-4">11. Third-Party Tools</h2>
              <p className="mb-4">Some projects may use third-party tools, platforms, plugins, hosting, domains, templates, or integrations.</p>
              <p>ORINDLE is not responsible for issues, downtime, pricing changes, bugs, or policy changes caused by third-party providers.</p>
            </div>
            
            <div>
              <h2 className="font-display text-2xl text-white font-normal mb-4">12. No Guaranteed Results</h2>
              <p className="mb-4">ORINDLE aims to create professional and high-quality digital work, but we do not guarantee specific business results, sales, traffic, leads, rankings, or revenue.</p>
              <p>Results depend on many factors, including your offer, market, audience, traffic, pricing, and marketing efforts.</p>
            </div>
            
            <div>
              <h2 className="font-display text-2xl text-white font-normal mb-4">13. Limitation of Liability</h2>
              <p className="mb-4">ORINDLE is not liable for indirect, accidental, special, or consequential damages, including loss of profits, business interruption, data loss, or website downtime.</p>
              <p>Our total liability is limited to the amount paid by the client for the specific service.</p>
            </div>
            
            <div>
              <h2 className="font-display text-2xl text-white font-normal mb-4">14. Termination</h2>
              <p className="mb-4">ORINDLE may stop or cancel a project if the client:</p>
              <ul className="list-disc pl-6 space-y-2 text-[#999]">
                <li>Fails to make payment</li>
                <li>Does not provide required information</li>
                <li>Requests illegal, harmful, or unethical work</li>
                <li>Becomes abusive or unprofessional</li>
                <li>Violates these Terms</li>
              </ul>
            </div>
            
            <div>
              <h2 className="font-display text-2xl text-white font-normal mb-4">15. Changes to These Terms</h2>
              <p>We may update these Terms of Service from time to time. The updated version will be posted on this page with a new &quot;Last Updated&quot; date.</p>
            </div>

            <div className="pt-8 border-t border-border">
              <h2 className="font-display text-2xl text-white font-normal mb-4">16. Contact Us</h2>
              <p className="mb-4">For questions about these Terms, contact:</p>
              <div className="text-[#999] space-y-1">
                <p><span className="text-[#CCC]">ORINDLE</span></p>
                <p>Email: <a href="mailto:tejas@orindle.com" className="text-primary hover:text-white transition-colors">tejas@orindle.com</a></p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
