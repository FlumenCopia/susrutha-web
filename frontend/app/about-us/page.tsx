import type { Metadata } from "next";
import { SiteShell } from "../components/common/SiteShell";
import { JsonLd } from "../components/common/JsonLd";
import { AboutPremiumPage } from "../components/inner/AboutPremiumPage";
import { buildRouteMetadata, SITE_URL } from "../lib/seo";
import { generateWebPageSchema } from "../utils/jsonLd";

export const metadata: Metadata = buildRouteMetadata({
  title: "About Susrutha Ayurveda | 40+ Years Kerala Ayurveda Heritage | Trivandrum",
  description:
    "Founded by Prof. Dr. Krishnankutty Nair (Ex-HoD Panchakarma, Govt. Ayurveda College, Trivandrum), Susrutha blends classical Kerala Ayurveda with clinical excellence across Kowdiar & Kattakada.",
  path: "/about-us",
  image: "/images/susrutha-cottage-twilight.webp",
  imageAlt: "Susrutha Institute of Ayurvedic Sciences Heritage and Courtyard",
  keywords: [
    "about susrutha ayurveda",
    "dr krishnankutty nair ayurveda",
    "ayurvedic hospital history trivandrum",
    "authentic ayurveda hospital kerala",
    "susrutha institute of ayurvedic sciences",
  ],
});

export default function AboutUsPage() {
  const schema = generateWebPageSchema({
    type: "AboutPage",
    title: "About Susrutha Ayurveda | Susrutha Institute of Ayurvedic Sciences",
    description:
      "Over 40 years of authentic Kerala Ayurveda hospital care and Panchakarma lineage in Thiruvananthapuram.",
    url: `${SITE_URL}/about-us`,
    breadcrumbs: [
      { name: "Home", url: SITE_URL },
      { name: "About Us", url: `${SITE_URL}/about-us` },
    ],
  });

  return (
    <SiteShell>
      <JsonLd data={schema} />
      <AboutPremiumPage />
    </SiteShell>
  );
}
