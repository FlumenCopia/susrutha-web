import type { Metadata } from "next";
import { SiteShell } from "../components/common/SiteShell";
import { JsonLd } from "../components/common/JsonLd";
import { AyurVillagePage } from "../components/ayur-village/AyurVillagePage";
import { buildRouteMetadata, SITE_URL } from "../lib/seo";
import { generateWebPageSchema } from "../utils/jsonLd";

export const metadata: Metadata = buildRouteMetadata({
  title: "Susrutha Ayurveda Retreat | Jyothirmadom, Mulayamcode, Kattakada",
  description:
    "Susrutha Ayurveda Retreat, Jyothirmadom, Mulayamcode, Kattakada PO., Pin 695572. Classical Panchakarma and holistic wellness in traditional Kerala cottages (20 km from TRV Airport).",
  path: "/ayurveda-village",
  image: "/images/susrutha-village-walkway.webp",
  imageAlt: "Susrutha Ayurveda Retreat in Jyothirmadom, Mulayamcode, Kattakada",
  keywords: [
    "susrutha ayurveda retreat",
    "ayurveda retreat kattakada",
    "inpatient ayurvedic retreat trivandrum",
    "traditional wellness retreat kerala",
    "panchakarma retreat thiruvananthapuram india",
  ],
});

export default function AyurvedaVillageRoute() {
  const schema = generateWebPageSchema({
    type: "MedicalWebPage",
    title: "Susrutha Ayurveda Retreat",
    description:
      "Susrutha Ayurveda Retreat, Jyothirmadom, Mulayamcode, Kattakada PO., Pin 695572 — residential Panchakarma and holistic lifestyle retreat in Thiruvananthapuram, Kerala.",
    url: `${SITE_URL}/ayurveda-village`,
    breadcrumbs: [
      { name: "Home", url: SITE_URL },
      { name: "Ayurveda Retreat", url: `${SITE_URL}/ayurveda-village` },
    ],
  });

  return (
    <SiteShell>
      <JsonLd data={schema} />
      <AyurVillagePage />
    </SiteShell>
  );
}
