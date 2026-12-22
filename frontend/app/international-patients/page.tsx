import type { Metadata } from "next";
import { SiteShell } from "../components/common/SiteShell";
import { JsonLd } from "../components/common/JsonLd";
import { InternationalPatientsPage } from "../components/international-patients/InternationalPatientsPage";
import { buildRouteMetadata, SITE_URL } from "../lib/seo";
import { generateFAQPageSchema, generateWebPageSchema } from "../utils/jsonLd";

export const metadata: Metadata = buildRouteMetadata({
  title: "Ayurveda Treatment in Kerala, India for International Patients | Susrutha Ayurveda",
  description:
    "Authentic Kerala Ayurveda medical care in Thiruvananthapuram, India. Medical visa assistance, Trivandrum (TRV) airport transfers, 7/14/21-day residential Panchakarma & English care.",
  path: "/international-patients",
  image: "/images/susrutha-village-walkway.webp",
  imageAlt: "International Patients Care at Susrutha Ayurveda Kerala India",
  keywords: [
    "best ayurvedic hospital in india",
    "traditional kerala ayurveda treatment india",
    "ayurveda for international patients kerala",
    "panchakarma retreat india trivandrum",
    "ayurvedic medical tourism kerala",
  ],
});

const internationalFaqs = [
  {
    question: "How do I apply for a Medical Visa?",
    answer: "We provide official medical invitation letters upon initial consultation.",
  },
  {
    question: "Are airport transfers included?",
    answer: "Direct pick-up from Trivandrum International Airport (TRV) is arranged.",
  },
];

export default function InternationalPatientsRoute() {
  const webSchema = generateWebPageSchema({
    type: "MedicalWebPage",
    title: "International Patients | Susrutha Ayurveda Kerala, India",
    description: "Ayurveda and Panchakarma care in Thiruvananthapuram, Kerala for international guests.",
    url: `${SITE_URL}/international-patients`,
    breadcrumbs: [
      { name: "Home", url: SITE_URL },
      { name: "International Patients", url: `${SITE_URL}/international-patients` },
    ],
  });
  const faqSchema = generateFAQPageSchema(internationalFaqs);

  return (
    <SiteShell>
      <JsonLd data={webSchema} />
      <JsonLd data={faqSchema} />
      <InternationalPatientsPage />
    </SiteShell>
  );
}
