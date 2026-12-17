import type { Metadata } from "next";
import { SiteShell } from "../components/common/SiteShell";
import { JsonLd } from "../components/common/JsonLd";
import { TestimonialsView } from "./TestimonialsView";
import { getPublicTestimonials } from "../services/api";
import { buildRouteMetadata, SITE_URL } from "../lib/seo";
import { generateWebPageSchema } from "../utils/jsonLd";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildRouteMetadata({
  title: "Patient Stories & Video Testimonials | Susrutha Ayurveda Trivandrum, Kerala",
  description:
    "Read genuine patient stories and watch video reviews of Panchakarma detox, spine care, and holistic healing at Susrutha Ayurveda Hospital in Thiruvananthapuram.",
  path: "/testimonials",
  image: "/images/banner_calm_retreat.jpg",
  imageAlt: "Patient Stories & Recovery Experiences at Susrutha Ayurveda",
  keywords: [
    "susrutha ayurveda reviews",
    "ayurveda patient testimonials kerala",
    "panchakarma patient stories trivandrum",
  ],
});

export default async function TestimonialsPage() {
  const testimonials = await getPublicTestimonials().catch(() => []);
  const schema = generateWebPageSchema({
    type: "CollectionPage",
    title: "Patient Stories & Reviews | Susrutha Ayurveda",
    description: "Authentic recovery stories from Susrutha Ayurveda Hospital patients.",
    url: `${SITE_URL}/testimonials`,
    breadcrumbs: [
      { name: "Home", url: SITE_URL },
      { name: "Testimonials", url: `${SITE_URL}/testimonials` },
    ],
  });

  return (
    <SiteShell>
      <JsonLd data={schema} />
      <TestimonialsView initialTestimonials={Array.isArray(testimonials) ? testimonials : []} />
    </SiteShell>
  );
}
