import type { Metadata } from "next";
import { SiteShell } from "../components/common/SiteShell";
import { JsonLd } from "../components/common/JsonLd";
import { FacilitiesPage } from "../components/facilities/FacilitiesPage";
import { buildRouteMetadata, SITE_URL } from "../lib/seo";
import { generateWebPageSchema } from "../utils/jsonLd";

export const metadata: Metadata = buildRouteMetadata({
  title: "Hospital Facilities & Panchakarma Suites in Trivandrum | Susrutha Ayurveda",
  description:
    "Explore our 40-bed Kattakada hospital campus & Kowdiar outpatient clinic: classical Panchakarma suites, in-house herbal pharmacy, physiotherapy unit, yoga hall & AC suites.",
  path: "/facilities",
  image: "/images/ayurveda-hospital-garden.webp",
  imageAlt: "Susrutha Ayurveda Hospital Facilities & Panchakarma Treatment Suites",
  keywords: [
    "ayurvedic hospital facilities trivandrum",
    "panchakarma treatment suites kerala",
    "susrutha inpatient rooms kattakada",
    "ayurvedic physiotherapy yoga trivandrum",
  ],
});

export default function FacilitiesRoute() {
  const schema = generateWebPageSchema({
    type: "MedicalWebPage",
    title: "Hospital Facilities & Panchakarma Suites | Susrutha Ayurveda",
    description: "Classical Panchakarma therapy suites, inpatient rooms, pharmacy, and rehabilitation spaces.",
    url: `${SITE_URL}/facilities`,
    breadcrumbs: [
      { name: "Home", url: SITE_URL },
      { name: "Facilities", url: `${SITE_URL}/facilities` },
    ],
  });

  return (
    <SiteShell>
      <JsonLd data={schema} />
      <FacilitiesPage />
    </SiteShell>
  );
}
