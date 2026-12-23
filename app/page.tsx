import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Services } from "@/components/Services";
import { Technology } from "@/components/Technology";
import { Work } from "@/components/Work";
import { site, siteUrl } from "@/lib/site";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  description: site.description,
  url: siteUrl,
  logo: `${siteUrl}/brand/mark.png`,
  knowsAbout: ["Microsoft .NET", "C#", "ASP.NET Core", "SQL Server", "API development", "Legacy .NET modernization"],
  email: site.email,
  address: { "@type": "PostalAddress", addressLocality: "Jakarta", addressCountry: "ID" },
  founder: { "@type": "Person", name: site.founder, jobTitle: "Software Engineer", sameAs: [site.linkedin] },
};

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] bg-navy-800 px-4 py-3 text-white focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        Skip to content
      </a>
      <span id="top" />
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <Technology />
        <Work />
        <About />
        <Contact />
      </main>
      <Footer />
      <ScrollReveal />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
