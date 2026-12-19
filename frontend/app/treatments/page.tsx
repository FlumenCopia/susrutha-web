import type { Metadata } from "next";
import { SiteShell } from "../components/common/SiteShell";
import { JsonLd } from "../components/common/JsonLd";
import { TreatmentsPageContent } from "../components/inner/TreatmentsPageContent";
import { getPublicTreatmentCategories, getPublicTreatments } from "../services/api";
import { buildRouteMetadata, SITE_URL } from "../lib/seo";
import { generateWebPageSchema } from "../utils/jsonLd";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildRouteMetadata({
  title: "Authentic Ayurvedic Treatments & Panchakarma in Trivandrum & Kowdiar | Susrutha Kerala",
  description:
    "Explore classical Panchakarma, Abhyangam, Shirodhara, Kizhi, Kati Basti, spine care & stroke rehabilitation at Susrutha Ayurveda in Kowdiar and Kattakada, Thiruvananthapuram.",
  path: "/treatments",
  image: "/images/treatment-sirodhara.webp",
  imageAlt: "Classical Kerala Ayurvedic Panchakarma Treatments at Susrutha Ayurveda",
  keywords: [
    "ayurvedic treatments trivandrum",
    "panchakarma treatment kowdiar",
    "panchakarma therapies kerala",
    "shirodhara abhyangam kowdiar",
    "ayurvedic spine care kerala",
    "susrutha treatments",
    "panchakarma therapies trivandrum",
    "vamana therapy kerala",
    "virechana therapy kerala",
    "basti therapy trivandrum",
    "nasya therapy trivandrum",
    "raktamokshana therapy kerala",
    "abhyangam massage trivandrum",
    "shirodhara treatment trivandrum",
    "pizhichil therapy kerala",
    "njavarakizhi therapy kerala",
    "elakizhi therapy trivandrum",
    "kati basti treatment trivandrum",
    "takradhara therapy kerala",
    "udvarthanam therapy trivandrum",
    "swedana herbal steam therapy",
    "nethra tarpana eye therapy",
    "ksharasutra therapy trivandrum",
  ],
});

export default async function TreatmentsPage() {
  const [treatmentsRes, categories] = await Promise.all([
    getPublicTreatments({ page: 1, limit: 9, sort: "popular" }).catch(() => ({ items: [], pagination: { total: 0, hasMore: false } })),
    getPublicTreatmentCategories().catch(() => []),
  ]);

  const initialItems = Array.isArray(treatmentsRes) ? treatmentsRes : (treatmentsRes as any)?.items || [];
  const pagination = (treatmentsRes as any)?.pagination || { total: initialItems.length, hasMore: false };

  const schema = generateWebPageSchema({
    type: "CollectionPage",
    title: "Ayurvedic Treatments & Panchakarma Therapies | Susrutha Ayurveda",
    description: "Doctor-supervised classical Panchakarma and specialized therapies in Thiruvananthapuram.",
    url: `${SITE_URL}/treatments`,
    breadcrumbs: [
      { name: "Home", url: SITE_URL },
      { name: "Treatments", url: `${SITE_URL}/treatments` },
    ],
  });

  return (
    <SiteShell>
      <JsonLd data={schema} />
      <TreatmentsPageContent
        initialTreatments={initialItems}
        initialCategories={Array.isArray(categories) ? categories : []}
        initialTotal={pagination.total}
        initialHasMore={pagination.hasMore}
      />
    </SiteShell>
  );
}
