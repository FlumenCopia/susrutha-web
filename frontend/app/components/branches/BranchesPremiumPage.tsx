import { BranchesCTA } from "./BranchesCTA";
import { BranchesHero } from "./BranchesHero";
import { BranchesLocations } from "./BranchesLocations";
import { BranchesTrustPanel } from "./BranchesTrustPanel";

export function BranchesPremiumPage({ initialBranches }: { initialBranches?: any[] } = {}) {
  return (
    <div className="branches-premium-page">
      <BranchesHero />
      <BranchesLocations initialBranches={initialBranches} />
      <BranchesTrustPanel />
      <BranchesCTA />
    </div>
  );
}
