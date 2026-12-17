import type { Metadata } from "next";
import { SiteShell } from "../components/common/SiteShell";
import { JsonLd } from "../components/common/JsonLd";
import { BlogPremiumPage } from "../components/blog/BlogPremiumPage";
import { getPublicBlogs } from "../services/api";
import { buildRouteMetadata, SITE_URL } from "../lib/seo";
import { generateWebPageSchema } from "../utils/jsonLd";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildRouteMetadata({
  title: "Ayurvedic Health Insights, Wellness Guides & Blogs | Susrutha Ayurveda Kerala",
  description:
    "Read physician-guided articles on Ayurveda, Panchakarma benefits, diet, spine care & seasonal wellness from Susrutha Ayurveda Hospital in Thiruvananthapuram.",
  path: "/blogs",
  image: "/images/banner_holistic_health.jpg",
  imageAlt: "Susrutha Ayurveda Health Journal & Wellness Articles",
  keywords: [
    "ayurveda blog kerala",
    "panchakarma guide articles",
    "ayurvedic tips trivandrum",
    "susrutha health insights",
  ],
});

export default async function BlogsPage() {
  const blogsRes = await getPublicBlogs({ page: 1, limit: 12 }).catch(() => ({
    items: [],
    pagination: { hasMore: false },
  }));
  const initialBlogs = Array.isArray(blogsRes) ? blogsRes : (blogsRes as any)?.items || [];
  const hasMore = (blogsRes as any)?.pagination?.hasMore ?? false;

  const schema = generateWebPageSchema({
    type: "CollectionPage",
    title: "Ayurvedic Health Blogs & Insights | Susrutha Ayurveda",
    description: "Health articles, diet guidance, and Panchakarma education from Susrutha Ayurveda.",
    url: `${SITE_URL}/blogs`,
    breadcrumbs: [
      { name: "Home", url: SITE_URL },
      { name: "Blogs", url: `${SITE_URL}/blogs` },
    ],
  });

  return (
    <SiteShell>
      <JsonLd data={schema} />
      <BlogPremiumPage initialBlogs={initialBlogs} initialHasMore={hasMore} />
    </SiteShell>
  );
}
