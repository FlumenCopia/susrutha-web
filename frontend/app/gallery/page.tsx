import type { Metadata } from "next";
import { SiteShell } from "../components/common/SiteShell";
import { JsonLd } from "../components/common/JsonLd";
import { UnifiedGalleryPage } from "../components/gallery/UnifiedGalleryPage";
import { buildRouteMetadata, SITE_URL } from "../lib/seo";
import { generateWebPageSchema } from "../utils/jsonLd";

export const metadata: Metadata = buildRouteMetadata({
  title: "Media, Photo & Video Gallery Hub | Susrutha Ayurveda Trivandrum",
  description:
    "Explore authentic Kerala Ayurveda therapy videos, patient stories, hospital campus photo archives, Panchakarma therapy showcases, and press updates at Susrutha Ayurveda.",
  path: "/gallery",
  image: "/images/ayurveda-hospital-garden.webp",
  imageAlt: "Susrutha Ayurveda Hospital Photo & Video Gallery",
  keywords: [
    "susrutha ayurveda gallery",
    "panchakarma treatment videos kerala",
    "ayurvedic hospital photos trivandrum",
  ],
});

export default function GalleryRoute() {
  const schema = generateWebPageSchema({
    type: "CollectionPage",
    title: "Media & Video Gallery Hub | Susrutha Ayurveda",
    description: "Photo and video gallery showcasing Susrutha Ayurveda therapies and campuses.",
    url: `${SITE_URL}/gallery`,
    breadcrumbs: [
      { name: "Home", url: SITE_URL },
      { name: "Gallery", url: `${SITE_URL}/gallery` },
    ],
  });

  return (
    <SiteShell>
      <JsonLd data={schema} />
      <UnifiedGalleryPage />
    </SiteShell>
  );
}
