import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { Services } from "@/components/Services";
import { Benefits } from "@/components/Benefits";
import { Process } from "@/components/Process";
import { Pricing } from "@/components/Pricing";
import { CarePlans } from "@/components/CarePlans";
import { Portfolio } from "@/components/Portfolio";
import { Comparison } from "@/components/Comparison";
import { Testimonials } from "@/components/Testimonials";
import { Faq } from "@/components/Faq";
import { Cta } from "@/components/Cta";
import { Footer } from "@/components/Footer";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://orindle.com/#organization",
        "name": "Orindle",
        "alternateName": "Orindle Studio",
        "url": "https://orindle.com/",
        "logo": {
          "@type": "ImageObject",
          "url": "https://i.imgur.com/YYKXsl6.png",
          "caption": "Orindle Logo"
        },
        "image": "https://i.imgur.com/YYKXsl6.png",
        "slogan": "Premium websites that turn visitors into clients",
        "email": "tejas@orindle.com"
      },
      {
        "@type": "WebSite",
        "@id": "https://orindle.com/#website",
        "url": "https://orindle.com/",
        "name": "Orindle",
        "description": "Premium websites that turn visitors into clients.",
        "publisher": {
          "@id": "https://orindle.com/#organization"
        }
      },
      {
        "@type": "ProfessionalService",
        "@id": "https://orindle.com/#professional-service",
        "name": "Orindle",
        "url": "https://orindle.com/",
        "description": "We build premium, conversion-focused websites for service businesses, creators, consultants, and brands.",
        "email": "tejas@orindle.com",
        "image": "https://i.imgur.com/YYKXsl6.png",
        "parentOrganization": {
           "@id": "https://orindle.com/#organization"
        }
      },
      {
        "@type": "Service",
        "@id": "https://orindle.com/#service-website-design",
        "name": "Premium Website Design",
        "description": "We design and build clean, conversion-focused websites for service businesses.",
        "provider": {
          "@id": "https://orindle.com/#organization"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://orindle.com/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://orindle.com/"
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
      <main className="flex-1">
        <Hero />
        <Problem />
        <Services />
        <Benefits />
        <Process />
        <Pricing />
        <CarePlans />
        <Portfolio />
        <Comparison />
        <Testimonials />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
