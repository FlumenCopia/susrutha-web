import { MetadataRoute } from "next";
import {
  getPublicBranches,
  getPublicTreatments,
  getPublicConditions,
  getPublicBlogs,
  getPublicDoctors,
  getPublicPackages,
} from "./services/api";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://susruthaayurveda.com";
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}`, lastModified: now, changeFrequency: "daily", priority: 1.0 },
    { url: `${baseUrl}/branches/kowdiar`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/branches/kattakada`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/branches`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/treatments`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/conditions`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/doctors`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/appointment`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/packages`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/international-patients`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/about-us`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/contact-us`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/ayurveda-village`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/departments`, lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/facilities`, lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/testimonials`, lastModified: now, changeFrequency: "weekly", priority: 0.75 },
    { url: `${baseUrl}/blogs`, lastModified: now, changeFrequency: "weekly", priority: 0.75 },
    { url: `${baseUrl}/faq`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/gallery`, lastModified: now, changeFrequency: "monthly", priority: 0.65 },
    { url: `${baseUrl}/affiliations`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/privacy-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  let treatmentRoutes: MetadataRoute.Sitemap = [];
  try {
    const res = await getPublicTreatments({ page: 1, limit: 200 });
    const items = Array.isArray(res) ? res : res?.items || [];
    treatmentRoutes = items
      .filter((t: any) => t && t.slug)
      .map((t: any) => ({
        url: `${baseUrl}/treatments/${t.slug}`,
        lastModified: t.updatedAt ? new Date(t.updatedAt) : now,
        changeFrequency: "weekly" as const,
        priority: 0.9,
      }));
  } catch (e) {
    console.error("Error fetching treatments for sitemap:", e);
  }

  let conditionRoutes: MetadataRoute.Sitemap = [];
  try {
    const res = await getPublicConditions({ page: 1, limit: 200 });
    const items = Array.isArray(res) ? res : res?.items || [];
    conditionRoutes = items
      .filter((c: any) => c && c.slug)
      .map((c: any) => ({
        url: `${baseUrl}/conditions/${c.slug}`,
        lastModified: c.updatedAt ? new Date(c.updatedAt) : now,
        changeFrequency: "weekly" as const,
        priority: 0.9,
      }));
  } catch (e) {
    console.error("Error fetching conditions for sitemap:", e);
  }

  let doctorRoutes: MetadataRoute.Sitemap = [];
  try {
    const res = await getPublicDoctors();
    const items = Array.isArray(res) ? res : (res as any)?.items || [];
    doctorRoutes = items
      .filter((d: any) => d && d.slug && !d.name?.includes("Test") && !d.name?.match(/\d{5,}/))
      .map((d: any) => ({
        url: `${baseUrl}/doctors/${d.slug}`,
        lastModified: d.updatedAt ? new Date(d.updatedAt) : now,
        changeFrequency: "monthly" as const,
        priority: 0.85,
      }));
  } catch (e) {
    console.error("Error fetching doctors for sitemap:", e);
  }

  let blogRoutes: MetadataRoute.Sitemap = [];
  try {
    const res = await getPublicBlogs({ page: 1, limit: 200 });
    const items = Array.isArray(res) ? res : res?.items || [];
    blogRoutes = items
      .filter((b: any) => b && b.slug)
      .map((b: any) => ({
        url: `${baseUrl}/blogs/${b.slug}`,
        lastModified: b.updatedAt ? new Date(b.updatedAt) : now,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      }));
  } catch (e) {
    console.error("Error fetching blogs for sitemap:", e);
  }

  let packageRoutes: MetadataRoute.Sitemap = [];
  try {
    const res = await getPublicPackages({ page: 1, limit: 200 });
    const items = Array.isArray(res) ? res : res?.items || [];
    packageRoutes = items
      .filter((p: any) => p && p.slug)
      .map((p: any) => ({
        url: `${baseUrl}/packages/${p.slug}`,
        lastModified: p.updatedAt ? new Date(p.updatedAt) : now,
        changeFrequency: "weekly" as const,
        priority: 0.85,
      }));
  } catch (e) {
    console.error("Error fetching care packages for sitemap:", e);
  }

  let branchRoutes: MetadataRoute.Sitemap = [];
  try {
    const items = await getPublicBranches();
    if (Array.isArray(items)) {
      branchRoutes = items
        .map((b: { slug?: string; code?: string; name?: string; updatedAt?: string }) => {
          const code = String(b.code || "").trim().toUpperCase();
          const nameLower = String(b.name || "").toLowerCase();
          if (code === "KTK" || code === "KDR" || code === "KWR" || nameLower.includes("kowdiar")) {
            return null;
          }
          const slug = b.slug?.trim().toLowerCase() || (code ? code.toLowerCase() : "");
          if (!slug) return null;
          return {
            url: `${baseUrl}/branches/${slug}`,
            lastModified: b.updatedAt ? new Date(b.updatedAt) : now,
            changeFrequency: "weekly" as const,
            priority: 0.85,
          };
        })
        .filter((entry): entry is NonNullable<typeof entry> => entry !== null);
    }
  } catch (e) {
    console.error("Error fetching branches for sitemap:", e);
  }

  return [
    ...staticRoutes,
    ...branchRoutes,
    ...treatmentRoutes,
    ...conditionRoutes,
    ...doctorRoutes,
    ...blogRoutes,
    ...packageRoutes,
  ];
}
