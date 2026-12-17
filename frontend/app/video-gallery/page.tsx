import type { Metadata } from "next";
import { SiteShell } from "../components/common/SiteShell";
import { UnifiedGalleryPage } from "../components/gallery/UnifiedGalleryPage";
import { buildRouteMetadata, SITE_URL } from "../lib/seo";

export const metadata: Metadata = buildRouteMetadata({
  title: "Video & Media Gallery | Susrutha Ayurveda Hospital",
  description:
    "Explore videos on Panchakarma, Abhyangam, Shirodhara, Ayurvedic therapies, yoga, and wellness care at Susrutha Ayurveda.",
  canonical: `${SITE_URL}/gallery`,
  noindex: true,
});

export default function VideoGalleryRoute() {
  return (
    <SiteShell>
      <UnifiedGalleryPage />
    </SiteShell>
  );
}
