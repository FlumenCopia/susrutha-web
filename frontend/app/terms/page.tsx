import type { Metadata } from "next";
import { SiteShell } from "../components/common/SiteShell";
import { JsonLd } from "../components/common/JsonLd";
import { InnerPage } from "../components/inner/InnerPage";
import { basePages } from "../data/architecture";
import { buildRouteMetadata, SITE_URL } from "../lib/seo";
import { generateWebPageSchema } from "../utils/jsonLd";

export const metadata: Metadata = buildRouteMetadata({
  title: "Terms & Conditions & Medical Disclaimer | Susrutha Ayurveda",
  description:
    "Terms of website use, medical information disclaimer, and OPD/inpatient consultation guidelines for Susrutha Ayurveda Hospital in Thiruvananthapuram, Kerala.",
  path: "/terms",
  keywords: ["susrutha ayurveda terms", "ayurvedic medical disclaimer"],
});

export default function TermsPage() {
  const schema = generateWebPageSchema({
    type: "WebPage",
    title: "Terms & Conditions | Susrutha Ayurveda",
    description: "Website usage guidelines, appointment policies, and medical disclaimer.",
    url: `${SITE_URL}/terms`,
    breadcrumbs: [
      { name: "Home", url: SITE_URL },
      { name: "Terms & Conditions", url: `${SITE_URL}/terms` },
    ],
  });

  return (
    <SiteShell>
      <JsonLd data={schema} />
      <InnerPage content={basePages.terms} />
    </SiteShell>
  );
}
