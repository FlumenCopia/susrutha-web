import type { Metadata } from "next";
import { SiteShell } from "../components/common/SiteShell";
import { JsonLd } from "../components/common/JsonLd";
import { AffiliationsPage } from "../components/affiliations/AffiliationsPage";
import { buildRouteMetadata, SITE_URL } from "../lib/seo";
import { generateWebPageSchema } from "../utils/jsonLd";

export const metadata: Metadata = buildRouteMetadata({
  title: "International Affiliations & Research Collaboration | Susrutha Ayurveda",
  description:
    "Explore Susrutha Ayurveda's clinical collaboration with Dr. Satish Asotra (USA), connecting authentic Kerala Ayurveda with modern medical science and international patient care.",
  path: "/affiliations",
  image: "/images/banner_holistic_health.jpg",
  imageAlt: "Susrutha Ayurveda International Clinical Collaboration",
  keywords: [
    "susrutha ayurveda affiliations",
    "kerala ayurveda usa collaboration",
    "dr satish asotra susrutha",
    "international ayurveda hospital india",
  ],
});

export default function AffiliationsRoute() {
  const schema = generateWebPageSchema({
    type: "WebPage",
    title: "International Affiliations | Susrutha Ayurveda",
    description: "International clinical and academic collaboration supporting Kerala Ayurveda patient care.",
    url: `${SITE_URL}/affiliations`,
    breadcrumbs: [
      { name: "Home", url: SITE_URL },
      { name: "International Affiliations", url: `${SITE_URL}/affiliations` },
    ],
  });

  return (
    <SiteShell>
      <JsonLd data={schema} />
      <AffiliationsPage />
    </SiteShell>
  );
}
