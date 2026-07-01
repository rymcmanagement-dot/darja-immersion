import { notFound } from "next/navigation";
import { isLocale, siteUrl } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import WhySection from "@/components/WhySection";
import MethodSection from "@/components/MethodSection";
import ConversationsSection from "@/components/ConversationsSection";
import DiscoverSection from "@/components/DiscoverSection";
import Testimonials from "@/components/Testimonials";
import Community from "@/components/Community";
import LeadCapture from "@/components/LeadCapture";
import FAQ from "@/components/FAQ";
import CalendlySection from "@/components/CalendlySection";
import LinguisticTripsSection from "@/components/LinguisticTripsSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import StickyMobileCta from "@/components/StickyMobileCta";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        name: "Darja Immersion",
        url: `${siteUrl}/${locale}`,
        description: dict.meta.description,
        sameAs: [],
      },
      {
        "@type": "FAQPage",
        mainEntity: dict.faq.items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Nav dict={dict} locale={locale} />
      <main id="main-content" className="flex-1">
        <Hero dict={dict} />
        <WhySection dict={dict} />
        <LinguisticTripsSection dict={dict} />
        <MethodSection dict={dict} />
        <ConversationsSection dict={dict} />
        <DiscoverSection dict={dict} />
        <Testimonials dict={dict} />
        <Community dict={dict} />
        <LeadCapture dict={dict} />
        <FAQ dict={dict} />
        <CalendlySection dict={dict} />
        <FinalCTA dict={dict} />
      </main>
      <Footer dict={dict} locale={locale} />
      <StickyMobileCta dict={dict} />
    </>
  );
}
