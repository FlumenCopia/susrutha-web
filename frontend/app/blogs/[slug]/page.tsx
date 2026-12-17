import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteShell } from "../../components/common/SiteShell";
import { JsonLd } from "../../components/common/JsonLd";
import { BlogDetailPageView } from "../../components/blog/BlogDetailPageView";
import { getPublicBlogBySlug } from "../../services/api";
import { buildRouteMetadata } from "../../lib/seo";
import { generateBlogPostingSchema } from "../../utils/jsonLd";

type BlogDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublicBlogBySlug(slug);

  if (!post) {
    return buildRouteMetadata({
      title: "Health Article | Susrutha Ayurveda",
      description: "Ayurvedic health article at Susrutha Ayurveda Thiruvananthapuram.",
      path: `/blogs/${slug}`,
      noindex: true,
    });
  }

  const title = `${post.title} | Susrutha Ayurveda Health Guide`;
  const description =
    post.excerpt ||
    post.summary ||
    post.description ||
    `Read clinical insights on ${post.title} from Susrutha Ayurveda Hospital & Clinic in Thiruvananthapuram, Kerala.`;

  return buildRouteMetadata({
    title,
    description,
    path: `/blogs/${slug}`,
    type: "article",
    publishedTime: post.publishedAt || post.createdAt,
    modifiedTime: post.updatedAt || post.publishedAt,
    image: post.coverImage || post.image || "/images/banner_holistic_health.jpg",
    imageAlt: post.title,
    keywords: [
      post.title,
      "ayurveda health tips kerala",
      "panchakarma insights trivandrum",
      "susrutha ayurveda blog",
    ],
  });
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = await getPublicBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  const articleSchema = generateBlogPostingSchema(post, slug);

  return (
    <SiteShell>
      <JsonLd data={articleSchema} />
      <BlogDetailPageView post={post} slug={slug} />
    </SiteShell>
  );
}
