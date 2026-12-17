import type { Metadata } from "next";
import { SiteShell } from "../components/common/SiteShell";
import { JsonLd } from "../components/common/JsonLd";
import { InnerPage } from "../components/inner/InnerPage";
import { basePages } from "../data/architecture";
import { buildRouteMetadata, SITE_URL } from "../lib/seo";
import { generateWebPageSchema } from "../utils/jsonLd";

export const metadata: Metadata = buildRouteMetadata({
  title: "Privacy Policy & Patient Data Confidentiality | Susrutha Ayurveda",
  description:
    "Read how Susrutha Institute of Ayurvedic Sciences & Panchakarma Hospital handles patient contact enquiries, appointment requests, and clinical privacy in Kerala, India.",
  path: "/privacy-policy",
  keywords: ["susrutha ayurveda privacy policy", "patient data protection ayurveda hospital"],
});

export default function PrivacyPolicyPage() {
  const schema = generateWebPageSchema({
    type: "WebPage",
    title: "Privacy Policy | Susrutha Ayurveda",
    description: "Patient privacy and data protection practices at Susrutha Ayurveda Hospital & Clinic.",
    url: `${SITE_URL}/privacy-policy`,
    breadcrumbs: [
      { name: "Home", url: SITE_URL },
      { name: "Privacy Policy", url: `${SITE_URL}/privacy-policy` },
    ],
  });

  return (
    <SiteShell>
      <JsonLd data={schema} />
      <InnerPage content={basePages.privacy} />
    </SiteShell>
  );
}
