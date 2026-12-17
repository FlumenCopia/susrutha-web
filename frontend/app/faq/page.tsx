import type { Metadata } from "next";
import { SiteShell } from "../components/common/SiteShell";
import { JsonLd } from "../components/common/JsonLd";
import { InnerPage } from "../components/inner/InnerPage";
import { basePages } from "../data/architecture";
import { getPublicFAQs } from "../services/api";
import { buildRouteMetadata, SITE_URL } from "../lib/seo";
import { generateFAQPageSchema, generateWebPageSchema } from "../utils/jsonLd";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildRouteMetadata({
  title: "Frequently Asked Questions (FAQ) | Susrutha Ayurveda Trivandrum & Kowdiar",
  description:
    "Find clear answers about Ayurvedic doctor consultations, Panchakarma treatment duration, Kowdiar OPD clinic timings, Kattakada inpatient stays & appointment booking.",
  path: "/faq",
  image: "/images/faq-ayurveda-still-life.webp",
  imageAlt: "Susrutha Ayurveda Frequently Asked Questions",
  keywords: [
    "ayurveda faq trivandrum",
    "panchakarma questions kerala",
    "susrutha kowdiar opd timings",
    "ayurvedic hospital inpatient guide",
  ],
});

export default async function FaqPage() {
  const faqs = await getPublicFAQs();
  const webSchema = generateWebPageSchema({
    type: "MedicalWebPage",
    title: "Frequently Asked Questions | Susrutha Ayurveda",
    description: "Patient guidance and clinical FAQs for Susrutha Ayurveda Hospital and Kowdiar Clinic.",
    url: `${SITE_URL}/faq`,
    breadcrumbs: [
      { name: "Home", url: SITE_URL },
      { name: "FAQ", url: `${SITE_URL}/faq` },
    ],
  });

  const pageContent =
    Array.isArray(faqs) && faqs.length > 0
      ? {
          ...basePages.faq,
          sections: basePages.faq.sections.map((sec: any) => {
            if (sec.type === "faq") {
              return {
                ...sec,
                items: faqs.map((f: any) => ({
                  question: f.question || f.q,
                  answer: f.answer || f.a,
                  category: f.category || "General",
                })),
              };
            }
            return sec;
          }),
        }
      : basePages.faq;

  // Emit FAQPage schema strictly matching questions rendered on page
  const renderedFaqs =
    Array.isArray(faqs) && faqs.length > 0
      ? faqs
      : basePages.faq.highlights.map((h) => ({ question: h.title, answer: h.text }));
  const faqSchema = generateFAQPageSchema(renderedFaqs);

  return (
    <SiteShell>
      <JsonLd data={webSchema} />
      <JsonLd data={faqSchema} />
      <InnerPage content={pageContent} />
    </SiteShell>
  );
}
