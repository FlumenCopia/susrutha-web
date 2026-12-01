import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteShell } from "../../components/common/SiteShell";
import { JsonLd } from "../../components/common/JsonLd";
import { PackageDetailReferencePage } from "../../components/inner/PackageDetailReferencePage";
import { getPublicPackageBySlug } from "../../services/api";
import { buildRouteMetadata } from "../../lib/seo";
import { generatePackageSchema } from "../../utils/jsonLd";

type PackageDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PackageDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const pkg = await getPublicPackageBySlug(slug);

  if (!pkg) {
    return buildRouteMetadata({
      title: "Care Package | Susrutha Ayurveda",
      description: "Panchakarma and Ayurvedic wellness care package details in Thiruvananthapuram, Kerala.",
      path: `/packages/${slug}`,
      noindex: true,
    });
  }

  const name = pkg.title || pkg.name || "Ayurvedic Package";
  const title = `${name} in Trivandrum, Kerala | Susrutha Ayurveda Package`;
  const description =
    pkg.shortDescription ||
    pkg.overview ||
    pkg.description ||
    pkg.text ||
    `Comprehensive ${name} care package at Susrutha Ayurveda Hospital in Thiruvananthapuram, Kerala. Physician consultation, daily therapies, medicines & Sattvic diet.`;

  return buildRouteMetadata({
    title,
    description,
    path: `/packages/${slug}`,
    image: pkg.image || pkg.coverImage || "/images/treatment-panchakarma.webp",
    imageAlt: `${name} at Susrutha Ayurveda Kerala`,
    keywords: [
      name,
      `${name} kerala`,
      `${name} trivandrum`,
      "panchakarma package kerala",
      "ayurvedic treatment package india",
      "susrutha ayurveda",
    ],
  });
}

export default async function PackageDetailPage({ params }: PackageDetailPageProps) {
  const { slug } = await params;
  const pkg = await getPublicPackageBySlug(slug);

  if (!pkg) {
    notFound();
  }

  const packageSchema = generatePackageSchema(pkg, slug);

  return (
    <SiteShell>
      <JsonLd data={packageSchema} />
      <PackageDetailReferencePage pkg={pkg} />
    </SiteShell>
  );
}
