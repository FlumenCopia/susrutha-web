import type { Metadata } from "next";
import { SiteShell } from "../components/common/SiteShell";
import { UnifiedGalleryPage } from "../components/gallery/UnifiedGalleryPage";
import { buildRouteMetadata, SITE_URL } from "../lib/seo";

export const metadata: Metadata = buildRouteMetadata({
  title: "Media & Gallery Hub | Susrutha Ayurveda Hospital",
  description:
    "Explore photo archives, video stories, press releases, and news coverage from Susrutha Ayurveda Hospital in Thiruvananthapuram.",
  canonical: `${SITE_URL}/gallery`,
  noindex: true,
});

export default function MediaRoute() {
  return (
    <SiteShell>
      <UnifiedGalleryPage />
    </SiteShell>
  );
}
