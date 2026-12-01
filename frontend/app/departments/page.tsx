import type { Metadata } from "next";
import { SiteShell } from "../components/common/SiteShell";
import { JsonLd } from "../components/common/JsonLd";
import { EcosystemPage } from "../components/ecosystem/EcosystemPage";
import { buildRouteMetadata, SITE_URL } from "../lib/seo";
import { generateWebPageSchema } from "../utils/jsonLd";

export const metadata: Metadata = buildRouteMetadata({
  title: "Clinical Ecosystem & Ayurvedic Departments in Trivandrum | Susrutha Ayurveda",
  description:
    "Discover Susrutha's integrated Ayurveda ecosystem across Thiruvananthapuram, Kerala: inpatient hospital, Panchakarma, pharmacy, nursing education, and charitable care.",
  path: "/departments",
  image: "/images/hero-courtyard-ayurveda-v2.webp",
  imageAlt: "Susrutha Ayurveda Clinical Ecosystem and Departments",
  keywords: [
    "susrutha ayurveda departments",
    "ayurvedic clinical verticals kerala",
    "ayurveda pharmacy nursing research trivandrum",
  ],
});

export default function DepartmentsPage() {
  const schema = generateWebPageSchema({
    type: "CollectionPage",
    title: "Clinical Ecosystem & Ayurvedic Departments | Susrutha Ayurveda",
    description: "Integrated Ayurvedic departments, pharmacy, education, and outreach at Susrutha Ayurveda.",
    url: `${SITE_URL}/departments`,
    breadcrumbs: [
      { name: "Home", url: SITE_URL },
      { name: "Departments & Ecosystem", url: `${SITE_URL}/departments` },
    ],
  });

  return (
    <SiteShell>
      <JsonLd data={schema} />
      <EcosystemPage />
    </SiteShell>
  );
}
