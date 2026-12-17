import { BlogGrid } from "./BlogGrid";
import { BlogEngagementPanel } from "./BlogEngagementPanel";
import { BlogHero } from "./BlogHero";
import { FeaturedBlog } from "./FeaturedBlog";

export function BlogPremiumPage({ initialBlogs, initialHasMore }: { initialBlogs?: any[]; initialHasMore?: boolean } = {}) {
  return (
    <div className="blog-premium-page" style={{ background: "#ffffff" }}>
      <BlogHero />
      <FeaturedBlog initialBlogs={initialBlogs} />
      <BlogGrid initialBlogs={initialBlogs} initialHasMore={initialHasMore} />
      {/* <BlogEngagementPanel /> */}
    </div>
  );
}
