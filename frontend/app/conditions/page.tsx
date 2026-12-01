import type { Metadata } from "next";
import { SiteShell } from "../components/common/SiteShell";
import { JsonLd } from "../components/common/JsonLd";
import { ConditionsBanner } from "../components/inner/ConditionsBanner";
import { ConditionsContentSection } from "../components/inner/ConditionsContentSection";
import { getPublicConditions } from "../services/api";
import { buildRouteMetadata, SITE_URL } from "../lib/seo";
import { generateWebPageSchema } from "../utils/jsonLd";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildRouteMetadata({
  title: "Ayurvedic Treatment for Chronic Diseases in Trivandrum & Kowdiar | Susrutha Kerala",
  description:
    "Non-surgical Ayurvedic care for disc bulge, sciatica, cervical spondylosis, arthritis, stroke recovery & PCOD at Susrutha Ayurveda Hospital & Kowdiar Clinic, Thiruvananthapuram.",
  path: "/conditions",
  image: "/images/banner_conditions_serene.jpg",
  imageAlt: "Chronic Disease Management & Ayurvedic Care in Thiruvananthapuram",
  keywords: [
    "ayurvedic disease treatment trivandrum",
    "sciatica slip disc ayurveda kowdiar",
    "stroke rehabilitation ayurveda kerala",
    "arthritis ayurvedic hospital thiruvananthapuram",
    "pcod ayurvedic clinic kowdiar",
  ],
});

export default async function ConditionsPage() {
  const condRes = await getPublicConditions({ page: 1, limit: 8 }).catch(() => ({
    items: [],
    pagination: { hasMore: false },
  }));
  const initialItems = Array.isArray(condRes) ? condRes : (condRes as any)?.items || [];
  const hasMore = (condRes as any)?.pagination?.hasMore ?? false;

  const schema = generateWebPageSchema({
    type: "CollectionPage",
    title: "Ayurvedic Condition Pathways | Susrutha Ayurveda",
    description: "Specialized Ayurvedic treatment pathways for spine, joint, neuro, skin & metabolic disorders.",
    url: `${SITE_URL}/conditions`,
    breadcrumbs: [
      { name: "Home", url: SITE_URL },
      { name: "Conditions", url: `${SITE_URL}/conditions` },
    ],
  });

  return (
    <SiteShell>
      <JsonLd data={schema} />
      <div className="conditions-page">
        <ConditionsBanner />
        <ConditionsContentSection initialConditions={initialItems} initialHasMore={hasMore} />
      </div>
    </SiteShell>
  );
}
