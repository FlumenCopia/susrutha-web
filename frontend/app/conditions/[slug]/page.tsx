import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteShell } from "../../components/common/SiteShell";
import { JsonLd } from "../../components/common/JsonLd";
import { ConditionDetailBanner } from "../../components/inner/ConditionDetailBanner";
import { ConditionDetailCareSection } from "../../components/inner/ConditionDetailCareSection";
import { getPublicConditionBySlug } from "../../services/api";
import { buildRouteMetadata } from "../../lib/seo";
import { generateMedicalConditionSchema } from "../../utils/jsonLd";

type ConditionDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: ConditionDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const condition = await getPublicConditionBySlug(slug);

  if (!condition) {
    return buildRouteMetadata({
      title: "Health Condition | Susrutha Ayurveda",
      description: "Ayurvedic health condition treatment details at Susrutha Ayurveda in Thiruvananthapuram.",
      path: `/conditions/${slug}`,
      noindex: true,
    });
  }

  const title = `Ayurvedic Treatment for ${condition.title || "Condition"} in Trivandrum & Kowdiar | Susrutha Kerala`;
  const description =
    condition.shortDescription ||
    condition.overview ||
    condition.text ||
    `Clinical Ayurvedic management and Panchakarma care for ${condition.title} at Susrutha Ayurveda Hospital & Clinic in Kowdiar and Kattakada, Thiruvananthapuram.`;

  return buildRouteMetadata({
    title,
    description,
    path: `/conditions/${slug}`,
    image: condition.coverImage || condition.image,
    imageAlt: `Ayurvedic treatment for ${condition.title} at Susrutha Ayurveda`,
    keywords: [
      `${condition.title} ayurvedic treatment`,
      `${condition.title} kowdiar`,
      `${condition.title} trivandrum`,
      `${condition.title} kerala`,
      "susrutha ayurveda",
    ],
  });
}

export default async function ConditionDetailPage({ params }: ConditionDetailPageProps) {
  const { slug } = await params;
  const condition = await getPublicConditionBySlug(slug);

  if (!condition) {
    notFound();
  }

  const conditionSchema = generateMedicalConditionSchema(condition, slug);

  return (
    <SiteShell>
      <JsonLd data={conditionSchema} />
      <div className="condition-detail-page">
        <ConditionDetailBanner condition={condition} />
        <ConditionDetailCareSection condition={condition} />
      </div>
    </SiteShell>
  );
}
