import type { Metadata } from "next";
import { SiteShell } from "../components/common/SiteShell";
import { JsonLd } from "../components/common/JsonLd";
import { DoctorsPage } from "../components/doctors/DoctorsPage";
import { getPublicBranches, getPublicDepartments, getPublicDoctors } from "../services/api";
import { buildRouteMetadata, SITE_URL } from "../lib/seo";
import { generateWebPageSchema } from "../utils/jsonLd";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildRouteMetadata({
  title: "Best Ayurvedic Doctors & MD Specialists in Trivandrum & Kowdiar | Susrutha Ayurveda",
  description:
    "Consult experienced BAMS & MD Ayurvedic physicians in Thiruvananthapuram (Kowdiar & Kattakada) for classical Panchakarma, spine care, stroke rehabilitation, and women's health.",
  path: "/doctors",
  image: "/images/doctors-ayurveda-mortar-hero.webp",
  imageAlt: "Senior Ayurvedic Doctors & Specialists at Susrutha Ayurveda",
  keywords: [
    "best ayurvedic doctor in kowdiar",
    "ayurvedic doctor in thiruvananthapuram",
    "best ayurvedic doctors trivandrum",
    "panchakarma specialists kerala",
    "susrutha ayurveda doctors",
  ],
});

export default async function DoctorsRoute() {
  const [doctors, departments, branches] = await Promise.all([
    getPublicDoctors().catch(() => []),
    getPublicDepartments().catch(() => []),
    getPublicBranches().catch(() => []),
  ]);

  const schema = generateWebPageSchema({
    type: "CollectionPage",
    title: "Ayurvedic Doctors & Specialists | Susrutha Ayurveda",
    description: "Senior Ayurvedic physicians practicing in Kowdiar and Kattakada, Thiruvananthapuram.",
    url: `${SITE_URL}/doctors`,
    breadcrumbs: [
      { name: "Home", url: SITE_URL },
      { name: "Doctors", url: `${SITE_URL}/doctors` },
    ],
  });

  return (
    <SiteShell>
      <JsonLd data={schema} />
      <DoctorsPage
        initialDoctors={Array.isArray(doctors) ? doctors : []}
        initialDepartments={Array.isArray(departments) ? departments : []}
        initialBranches={Array.isArray(branches) ? branches : []}
      />
    </SiteShell>
  );
}
