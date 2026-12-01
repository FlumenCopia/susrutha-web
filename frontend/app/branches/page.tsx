import type { Metadata } from "next";
import { SiteShell } from "../components/common/SiteShell";
import { JsonLd } from "../components/common/JsonLd";
import { BranchesPremiumPage } from "../components/branches/BranchesPremiumPage";
import { getPublicBranches } from "../services/api";
import { buildRouteMetadata, SITE_URL } from "../lib/seo";
import { generateWebPageSchema } from "../utils/jsonLd";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildRouteMetadata({
  title: "Ayurvedic Hospital & Clinic Branches in Trivandrum | Kowdiar & Kattakada",
  description:
    "Visit Susrutha Ayurveda in Thiruvananthapuram: Executive OP Clinic in Kowdiar (Urban Heights, Opp. Income Tax Office) and 40-Bed Inpatient Hospital Campus in Kattakada.",
  path: "/branches",
  image: "/images/ayurveda-hospital-garden.webp",
  imageAlt: "Susrutha Ayurveda Branches in Kowdiar and Kattakada, Thiruvananthapuram",
  keywords: [
    "ayurvedic clinic in kowdiar",
    "ayurvedic hospital kattakada",
    "susrutha ayurveda branches trivandrum",
    "panchakarma centre thiruvananthapuram",
  ],
});

export default async function BranchesPage() {
  const branches = await getPublicBranches().catch(() => []);
  const schema = generateWebPageSchema({
    type: "CollectionPage",
    title: "Hospital & Clinic Branches | Susrutha Ayurveda",
    description: "Explore our Kowdiar city OP clinic and 40-bed Kattakada inpatient hospital campus.",
    url: `${SITE_URL}/branches`,
    breadcrumbs: [
      { name: "Home", url: SITE_URL },
      { name: "Branches", url: `${SITE_URL}/branches` },
    ],
  });

  return (
    <SiteShell>
      <JsonLd data={schema} />
      <BranchesPremiumPage initialBranches={Array.isArray(branches) ? branches : []} />
    </SiteShell>
  );
}
