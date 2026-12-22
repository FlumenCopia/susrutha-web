import type { Metadata } from "next";
import { SiteShell } from "../components/common/SiteShell";
import { JsonLd } from "../components/common/JsonLd";
import { AyurVillagePage } from "../components/ayur-village/AyurVillagePage";
import { buildRouteMetadata, SITE_URL } from "../lib/seo";
import { generateWebPageSchema } from "../utils/jsonLd";

export const metadata: Metadata = buildRouteMetadata({
  title: "Ayurveda Village Kerala | Nature-Integrated Inpatient Retreat | Susrutha",
  description:
    "Experience classical Panchakarma and holistic wellness in traditional Kerala cottages surrounded by nature near Thiruvananthapuram (20 km from TRV Airport).",
  path: "/ayurveda-village",
  image: "/images/susrutha-village-walkway.webp",
  imageAlt: "Susrutha Ayurveda Gramam Wellness Retreat in Kerala",
  keywords: [
    "ayurveda village kerala",
    "inpatient ayurvedic retreat trivandrum",
    "traditional wellness village kerala",
    "panchakarma retreat thiruvananthapuram india",
  ],
});

export default function AyurvedaVillageRoute() {
  const schema = generateWebPageSchema({
    type: "MedicalWebPage",
    title: "Susrutha Ayurveda Gramam & Residential Retreat",
    description: "Residential Panchakarma and holistic lifestyle retreat in Thiruvananthapuram, Kerala.",
    url: `${SITE_URL}/ayurveda-village`,
    breadcrumbs: [
      { name: "Home", url: SITE_URL },
      { name: "Ayurveda Village", url: `${SITE_URL}/ayurveda-village` },
    ],
  });

  return (
    <SiteShell>
      <JsonLd data={schema} />
      <AyurVillagePage />
    </SiteShell>
  );
}
