import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteShell } from "../../components/common/SiteShell";
import { JsonLd } from "../../components/common/JsonLd";
import { TreatmentDetailReferencePage } from "../../components/inner/TreatmentDetailReferencePage";
import { getPublicTreatmentBySlug } from "../../services/api";
import { buildRouteMetadata } from "../../lib/seo";
import { generateMedicalProcedureSchema } from "../../utils/jsonLd";

type TreatmentDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: TreatmentDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const treatment = await getPublicTreatmentBySlug(slug);

  if (!treatment) {
    return buildRouteMetadata({
      title: "Ayurvedic Treatment Details | Susrutha Ayurveda",
      description: "Classical Ayurvedic Panchakarma therapy details at Susrutha Ayurveda in Thiruvananthapuram.",
      path: `/treatments/${slug}`,
      noindex: true,
    });
  }

  const title = `${treatment.title || "Ayurvedic Treatment"} in Trivandrum & Kowdiar | Susrutha Ayurveda Kerala`;
  const description =
    treatment.shortDescription ||
    treatment.overview ||
    treatment.text ||
    `Specialized Ayurvedic ${treatment.title} therapy supervised by senior BAMS & MD physicians at Susrutha Ayurveda in Kowdiar and Kattakada, Thiruvananthapuram.`;

  return buildRouteMetadata({
    title,
    description,
    path: `/treatments/${slug}`,
    image: treatment.coverImage || treatment.image,
    imageAlt: `${treatment.title} treatment at Susrutha Ayurveda Thiruvananthapuram`,
    keywords: [
      treatment.title,
      `${treatment.title} kowdiar`,
      `${treatment.title} trivandrum`,
      `${treatment.title} thiruvananthapuram`,
      `${treatment.title} ayurveda kerala`,
      "panchakarma treatment kerala",
      "susrutha ayurveda",
    ],
  });
}

export default async function TreatmentDetailPage({ params }: TreatmentDetailPageProps) {
  const { slug } = await params;
  const treatment = await getPublicTreatmentBySlug(slug);

  if (!treatment) {
    notFound();
  }

  const procedureSchema = generateMedicalProcedureSchema(treatment, slug);

  return (
    <SiteShell>
      <JsonLd data={procedureSchema} />
      <TreatmentDetailReferencePage treatment={treatment} />
    </SiteShell>
  );
}
