import type { Metadata } from "next";
import { SiteShell } from "../components/common/SiteShell";
import { JsonLd } from "../components/common/JsonLd";
import { PackagesPage } from "../components/packages/PackagesPage";
import { getPublicPackages } from "../services/api";
import { buildRouteMetadata, SITE_URL } from "../lib/seo";
import { generateWebPageSchema } from "../utils/jsonLd";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildRouteMetadata({
  title: "Ayurvedic Treatment & Panchakarma Packages in Kerala | Susrutha Trivandrum",
  description:
    "Explore 7-day, 14-day & 21-day residential and daycare Kerala Ayurvedic packages: Rejuvenation, Spine & Joint Care, Stress Relief & Postnatal Care in Thiruvananthapuram.",
  path: "/packages",
  image: "/images/about-purpose-still-life.webp",
  imageAlt: "Panchakarma & Wellness Care Packages at Susrutha Ayurveda Kerala",
  keywords: [
    "ayurvedic packages kerala",
    "panchakarma package trivandrum",
    "7 days ayurveda package kerala",
    "spine care package ayurveda",
    "panchakarma treatment packages india",
  ],
});

export default async function PackagesRoute() {
  const pkgRes = await getPublicPackages({ page: 1, limit: 6 }).catch(() => ({
    items: [],
    pagination: { hasMore: false },
  }));
  const initialPackages = Array.isArray(pkgRes) ? pkgRes : (pkgRes as any)?.items || [];
  const hasMore = (pkgRes as any)?.pagination?.hasMore ?? false;

  const schema = generateWebPageSchema({
    type: "CollectionPage",
    title: "Ayurvedic & Panchakarma Packages | Susrutha Ayurveda",
    description: "Structured inpatient and outpatient Kerala Ayurveda care programmes.",
    url: `${SITE_URL}/packages`,
    breadcrumbs: [
      { name: "Home", url: SITE_URL },
      { name: "Packages", url: `${SITE_URL}/packages` },
    ],
  });

  return (
    <SiteShell>
      <JsonLd data={schema} />
      <PackagesPage initialPackages={initialPackages} initialHasMore={hasMore} />
    </SiteShell>
  );
}
