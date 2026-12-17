import { PackagesCTA } from "./PackagesCTA";
import { PackagesGrid } from "./PackagesGrid";
import { PackagesHero } from "./PackagesHero";

export function PackagesPage({
  initialPackages,
  initialHasMore,
}: {
  initialPackages?: any[];
  initialHasMore?: boolean;
} = {}) {
  return (
    <div className="packages-page">
      <PackagesHero />
      <PackagesGrid initialPackages={initialPackages} initialHasMore={initialHasMore} />
      <PackagesCTA />
    </div>
  );
}
