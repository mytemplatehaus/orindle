import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Read the Privacy Policy for Orindle to learn how we collect, use, and protect your data.',
  keywords: ['privacy policy', 'Orindle privacy', 'data protection', 'user privacy'],
  alternates: {
    canonical: 'https://orindle.com/privacy',
  },
  openGraph: {
    title: 'Privacy Policy | Orindle',
    description: 'Read the Privacy Policy for Orindle to learn how we collect, use, and protect your data.',
    url: 'https://orindle.com/privacy',
    type: 'website',
    siteName: 'Orindle',
    images: [
      {
        url: 'https://i.imgur.com/YYKXsl6.png',
        width: 1200,
        height: 630,
        alt: 'Orindle - Privacy Policy',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'Privacy Policy | Orindle',
    description: 'Read the Privacy Policy for Orindle to learn how we collect, use, and protect your data.',
    images: ['https://i.imgur.com/YYKXsl6.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PrivacyPolicy() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://orindle.com/privacy#webpage",
        "url": "https://orindle.com/privacy",
        "name": "Privacy Policy | Orindle",
        "description": "Privacy Policy for Orindle. Learn how we collect, use, and protect your data.",
        "isPartOf": {
          "@id": "https://orindle.com/#website"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://orindle.com/privacy#breadcrumb",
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
            "name": "Privacy Policy",
            "item": "https://orindle.com/privacy"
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
              Privacy Policy
            </h1>
            <p className="text-[#888] text-[14px]">
              Last Updated: May 10, 2026
            </p>
          </div>

          <div className="space-y-10 text-[#CCC] font-light leading-relaxed">
            <p className="text-[16px]">
              ORINDLE respects your privacy. This Privacy Policy explains how we collect, use, store, and protect your information when you visit our website, book a call, submit a form, or use our services.
            </p>

            <div>
              <h2 className="font-display text-2xl text-white font-normal mb-4">1. Information We Collect</h2>
              <p className="mb-4">We may collect the following information:</p>
              <ul className="list-disc pl-6 space-y-2 text-[#999]">
                <li>Name</li>
                <li>Email address</li>
                <li>Phone number</li>
                <li>Business name</li>
                <li>Website or project details</li>
                <li>Messages or notes submitted through forms</li>
                <li>Appointment booking details</li>
                <li>Payment-related information processed through third-party payment providers</li>
                <li>Basic website usage data such as browser type, device type, pages visited, and IP address</li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-2xl text-white font-normal mb-4">2. How We Use Your Information</h2>
              <p className="mb-4">We use your information to:</p>
              <ul className="list-disc pl-6 space-y-2 text-[#999]">
                <li>Respond to your inquiries</li>
                <li>Book and manage appointments</li>
                <li>Understand your project requirements</li>
                <li>Provide website design, development, branding, or related services</li>
                <li>Send confirmations, updates, and service-related communication</li>
                <li>Improve our website, services, and customer experience</li>
                <li>Process payments and invoices</li>
                <li>Comply with legal or security requirements</li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-2xl text-white font-normal mb-4">3. Sharing of Information</h2>
              <p className="mb-4">We do not sell your personal information.</p>
              <p className="mb-4">We may share necessary information with trusted third-party tools or service providers, such as:</p>
              <ul className="list-disc pl-6 space-y-2 text-[#999] mb-4">
                <li>Booking tools</li>
                <li>Payment processors</li>
                <li>Email communication platforms</li>
                <li>Analytics tools</li>
                <li>Website hosting platforms</li>
                <li>Project management tools</li>
              </ul>
              <p>These third parties only receive the information needed to perform their services.</p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-white font-normal mb-4">4. Cookies and Tracking</h2>
              <p className="mb-4">Our website may use cookies or similar technologies to improve user experience, understand website performance, and analyze visitor behavior.</p>
              <p>You can disable cookies through your browser settings, but some parts of the website may not work properly.</p>
            </div>

            <div>
               <h2 className="font-display text-2xl text-white font-normal mb-4">5. Data Storage and Security</h2>
               <p className="mb-4">We take reasonable steps to protect your personal information from unauthorized access, misuse, loss, or disclosure.</p>
               <p>However, no method of online transmission or storage is completely secure, so we cannot guarantee absolute security.</p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-white font-normal mb-4">6. Data Retention</h2>
              <p>We keep your personal information only as long as necessary for the purposes described in this Privacy Policy, including service delivery, record keeping, legal compliance, dispute resolution, and business operations.</p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-white font-normal mb-4">7. Your Rights</h2>
              <p className="mb-4">Depending on your location, you may have rights to:</p>
              <ul className="list-disc pl-6 space-y-2 text-[#999] mb-6">
                <li>Access the personal information we hold about you</li>
                <li>Request correction of incorrect information</li>
                <li>Request deletion of your information</li>
                <li>Withdraw consent where applicable</li>
                <li>Request that we stop using your information for certain purposes</li>
              </ul>
              <p>To request this, contact us at: <a href="mailto:tejas@orindle.com" className="text-primary hover:text-white transition-colors">tejas@orindle.com</a></p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-white font-normal mb-4">8. Third-Party Links</h2>
              <p>Our website may contain links to third-party websites or tools. We are not responsible for the privacy practices, content, or security of third-party websites.</p>
            </div>

            <div>
               <h2 className="font-display text-2xl text-white font-normal mb-4">9. Children&apos;s Privacy</h2>
               <p>Our services are not intended for children under the age of 13. We do not knowingly collect personal information from children.</p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-white font-normal mb-4">10. Updates to This Policy</h2>
              <p>We may update this Privacy Policy from time to time. The updated version will be posted on this page with a new &quot;Last Updated&quot; date.</p>
            </div>

            <div className="pt-8 border-t border-border">
              <h2 className="font-display text-2xl text-white font-normal mb-4">11. Contact Us</h2>
              <p className="mb-4">For questions about this Privacy Policy, contact:</p>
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
