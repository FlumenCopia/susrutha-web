import type { Metadata } from "next";
import { SiteShell } from "./components/common/SiteShell";
import { HomePage } from "./components/home/HomePage";
import { JsonLd } from "./components/common/JsonLd";
import { buildRouteMetadata } from "./lib/seo";
import { generateMedicalClinicSchema } from "./utils/jsonLd";

export const metadata: Metadata = buildRouteMetadata({
  title: "Best Ayurvedic Hospital in Trivandrum & Kowdiar | Susrutha Ayurveda Kerala",
  description:
    "Top-rated Ayurvedic hospital & Panchakarma clinic in Thiruvananthapuram (Kowdiar & Kattakada). Specialized in spine care, disc bulge, arthritis, stroke rehabilitation & Panchakarma by MD physicians.",
  path: "/",
  keywords: [
    "best ayurvedic hospital in trivandrum",
    "ayurvedic clinic in kowdiar",
    "ayurvedic hospital in thiruvananthapuram",
    "panchakarma treatment in kerala",
    "best ayurvedic doctor in trivandrum",
    "susrutha ayurveda",
    "ayurvedic spine treatment trivandrum",
    "ayurvedic stroke rehabilitation kerala",
    "panchakarma centre kowdiar",
    "best ayurvedic hospital in kerala",
    "best ayurvedic hospital in india",
    "panchakarma therapies kerala",
    "panchakarma therapies in trivandrum",
    "vamana virechana basti nasya raktamokshana",
    "abhyangam trivandrum",
    "shirodhara trivandrum",
    "pizhichil kerala",
    "njavarakizhi kerala",
    "elakizhi therapy",
    "kati basti trivandrum",
    "takradhara therapy",
    "udvarthanam therapy",
    "swedana therapy",
    "nethra tarpana",
  ],
});

export default function Home() {
  const clinicSchema = generateMedicalClinicSchema();

  return (
    <SiteShell>
      <JsonLd data={clinicSchema} />
      <HomePage />
    </SiteShell>
  );
}
