import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { SiteShell } from "@/app/components/common/SiteShell";
import { JsonLd } from "@/app/components/common/JsonLd";
import { BranchesTrustPanel } from "@/app/components/branches/BranchesTrustPanel";
import { BranchesCTA } from "@/app/components/branches/BranchesCTA";
import {
  buildRouteMetadata,
  resolveBranchMapsUrl,
  resolveBranchRedirectUrl,
  SITE_URL,
  toAbsoluteUrl,
} from "@/app/lib/seo";
import { generateWebPageSchema } from "@/app/utils/jsonLd";
import {
  getImageDisplayUrl,
  getPublicBranches,
  getPublicDoctorsByDepartment,
} from "@/app/services/api";
import {
  findDoctorBranchAvailability,
  formatScheduleDaysSummary,
} from "@/app/lib/schedule";

export const dynamic = "force-dynamic";

type BranchAddress = {
  street?: string;
  city?: string;
  state?: string;
  pincode?: string;
};

type BranchRecord = {
  _id?: string;
  id?: string;
  slug?: string;
  code?: string;
  name?: string;
  type?: string;
  tagline?: string;
  overview?: string;
  description?: string;
  mapsUrl?: string;
  redirectUrl?: string;
  opdTimings?: string;
  address?: string | BranchAddress;
  contact?: {
    phone?: string[];
    email?: string;
    emergencyPhone?: string;
  };
  features?: string[];
  coverImage?: string;
  image?: string;
};

type DoctorRecord = {
  _id?: string;
  slug?: string;
  name?: string;
  qualifications?: string;
  designation?: string;
  availability?: unknown[];
};

type DynamicBranchPageProps = {
  params: Promise<{ slug: string }>;
};

function getCanonicalBranchSlug(branch: BranchRecord): string {
  const code = String(branch.code || "").trim().toUpperCase();
  const nameLower = String(branch.name || "").toLowerCase();
  if (code === "KDR" || code === "KWR" || nameLower.includes("kowdiar")) {
    return "kowdiar";
  }
  if (code === "KTK") {
    return "kattakada";
  }
  if (branch.slug && branch.slug.trim()) {
    return branch.slug.trim().toLowerCase();
  }
  if (code) {
    return code.toLowerCase();
  }
  return String(branch._id || branch.id || "branch").toLowerCase();
}

function formatBranchAddress(address?: string | BranchAddress): string {
  if (!address) return "";
  if (typeof address === "string") return address.trim();
  const parts = [address.street, address.city, address.state]
    .map((p) => (typeof p === "string" ? p.trim() : ""))
    .filter(Boolean);
  const base = parts.join(", ");
  const pincode = typeof address.pincode === "string" ? address.pincode.trim() : "";
  if (base && pincode) return `${base} - ${pincode}`;
  return base || pincode;
}

function getBranchLabel(branch: BranchRecord): string {
  if (branch.tagline && branch.tagline.trim()) return branch.tagline.trim();
  const type = String(branch.type || "").toUpperCase();
  if (type.includes("CLINIC") || type.includes("OP")) {
    return "City OPD & Daycare Panchakarma Clinic";
  }
  if (type.includes("INPATIENT") || type.includes("HOSPITAL")) {
    return "Inpatient Hospital & Panchakarma Campus";
  }
  return "Susrutha Ayurveda Branch";
}

function getBranchImage(branch: BranchRecord): string {
  const raw = branch.coverImage || branch.image;
  if (raw) {
    const resolved = getImageDisplayUrl(raw);
    if (resolved) return resolved;
  }
  const type = String(branch.type || "").toUpperCase();
  if (type.includes("CLINIC") || type.includes("OP")) {
    return "/images/opt_spine_joint.jpg";
  }
  return "/images/susrutha-hospital-kattakada.webp";
}

function findMatchingBranch(branches: BranchRecord[], slugParam: string): BranchRecord | null {
  const target = slugParam.trim().toLowerCase();
  return (
    branches.find((b) => {
      const bSlug = String(b.slug || "").trim().toLowerCase();
      const bCode = String(b.code || "").trim().toLowerCase();
      const bId = String(b._id || b.id || "").trim().toLowerCase();
      return (bSlug && bSlug === target) || (bCode && bCode === target) || (bId && bId === target);
    }) || null
  );
}

export async function generateMetadata({ params }: DynamicBranchPageProps): Promise<Metadata> {
  const { slug } = await params;
  const slugParam = slug.trim().toLowerCase();
  const allBranches = (await getPublicBranches().catch(() => [])) as BranchRecord[];
  const branch = Array.isArray(allBranches) ? findMatchingBranch(allBranches, slugParam) : null;

  if (!branch) {
    return buildRouteMetadata({
      title: "Branch Details | Susrutha Ayurveda",
      description: "Explore Susrutha Ayurveda hospital and clinic branches in Kerala.",
      path: `/branches/${slugParam}`,
      noindex: true,
    });
  }

  const canonicalSlug = getCanonicalBranchSlug(branch);
  const branchName = branch.name || "Susrutha Ayurveda Branch";
  const addressText = formatBranchAddress(branch.address);
  const description =
    branch.overview ||
    branch.description ||
    branch.tagline ||
    `Visit ${branchName}${addressText ? ` at ${addressText}` : ""} for authentic Kerala Ayurvedic consultations, Panchakarma therapies, and physician-guided care.`;

  return buildRouteMetadata({
    title: `${branchName} | Susrutha Ayurveda`,
    description,
    path: `/branches/${canonicalSlug}`,
    image: getBranchImage(branch),
    imageAlt: `${branchName} — Susrutha Ayurveda`,
  });
}

export default async function DynamicBranchPage({ params }: DynamicBranchPageProps) {
  const { slug } = await params;
  const slugParam = slug.trim().toLowerCase();

  if (slugParam === "ktk") redirect("/branches/kattakada");
  if (slugParam === "kdr" || slugParam === "kwr") redirect("/branches/kowdiar");

  const allBranches = (await getPublicBranches().catch(() => [])) as BranchRecord[];
  const branch = Array.isArray(allBranches) ? findMatchingBranch(allBranches, slugParam) : null;

  if (!branch) {
    notFound();
  }

  const canonicalSlug = getCanonicalBranchSlug(branch);
  if (canonicalSlug === "kattakada") redirect("/branches/kattakada");
  if (canonicalSlug === "kowdiar") redirect("/branches/kowdiar");

  const customRedirect = resolveBranchRedirectUrl(branch, "");
  if (customRedirect && customRedirect.replace(/\/+$/, "") !== `/branches/${canonicalSlug}`) {
    redirect(customRedirect);
  }

  const branchCode = String(branch.code || "").trim().toUpperCase();
  const branchDoctors = branchCode
    ? ((await getPublicDoctorsByDepartment("all", branchCode).catch(() => [])) as DoctorRecord[])
    : [];

  const branchName = branch.name || "Susrutha Ayurveda Branch";
  const branchLabel = getBranchLabel(branch);
  const branchAddress = formatBranchAddress(branch.address);
  const branchImage = getBranchImage(branch);
  const branchHours = branch.opdTimings || "09:00 AM - 07:00 PM";
  const branchPhone = branch.contact?.phone?.[0] || "";
  const branchEmail = branch.contact?.email || "";
  const mapsUrl = resolveBranchMapsUrl(branch);
  const description =
    branch.overview ||
    branch.description ||
    branch.tagline ||
    "Authentic Kerala Ayurvedic consultations, classical Panchakarma therapies, and physician-supervised care.";
  const features = Array.isArray(branch.features) ? branch.features.filter(Boolean) : [];
  const addrObj = typeof branch.address === "object" && branch.address ? branch.address : null;

  const pageSchema = generateWebPageSchema({
    type: "WebPage",
    title: `${branchName} | Susrutha Ayurveda`,
    description,
    url: `${SITE_URL}/branches/${canonicalSlug}`,
    breadcrumbs: [
      { name: "Home", url: SITE_URL },
      { name: "Branches", url: `${SITE_URL}/branches` },
      { name: branchName, url: `${SITE_URL}/branches/${canonicalSlug}` },
    ],
  });

  const clinicSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: branchName,
    url: `${SITE_URL}/branches/${canonicalSlug}`,
    image: toAbsoluteUrl(branchImage),
    description,
    ...(branchPhone ? { telephone: branchPhone } : {}),
    ...(branchEmail ? { email: branchEmail } : {}),
    ...(mapsUrl ? { hasMap: mapsUrl } : {}),
    ...(addrObj
      ? {
          address: {
            "@type": "PostalAddress",
            ...(addrObj.street ? { streetAddress: addrObj.street } : {}),
            ...(addrObj.city ? { addressLocality: addrObj.city } : {}),
            ...(addrObj.state ? { addressRegion: addrObj.state } : {}),
            ...(addrObj.pincode ? { postalCode: addrObj.pincode } : {}),
            addressCountry: "IN",
          },
        }
      : {}),
  };

  return (
    <SiteShell>
      <JsonLd data={pageSchema} />
      <JsonLd data={clinicSchema} />
      <div className="branches-premium-page">
        <section className="branches-hero">
          <div className="branches-hero-inner">
            <nav className="inner-breadcrumb" aria-label="Breadcrumb" style={{ marginBottom: "1rem" }}>
              <span><Link href="/">Home</Link></span>
              <span><i aria-hidden="true">/</i><Link href="/branches">Branches</Link></span>
              <span><i aria-hidden="true">/</i><span>{branchName}</span></span>
            </nav>
            <span className="branches-badge">{branchLabel}</span>
            <h1>{branchName}</h1>
            <p>{description}</p>
            <div className="branches-hero-actions">
              <Link href={`/appointment?branch=${encodeURIComponent(canonicalSlug)}`} className="branches-btn-primary">
                Book Consultation
              </Link>
              {branchPhone ? (
                <a href={`tel:${branchPhone.replaceAll(" ", "")}`} className="branches-btn-secondary">
                  Call: {branchPhone}
                </a>
              ) : null}
            </div>
          </div>
        </section>

        <section className="branches-locations-section" style={{ padding: "3rem 1.5rem" }}>
          <div className="branches-container" style={{ maxWidth: "1100px", margin: "0 auto" }}>
            <div className="branch-location-card" style={{ gridTemplateColumns: "1fr" }}>
              <div className="branch-location-image" style={{ height: "350px", position: "relative" }}>
                <Image
                  src={branchImage}
                  alt={`${branchName} — Susrutha Ayurveda`}
                  fill
                  priority
                  sizes="(max-width: 1100px) 100vw, 1100px"
                  style={{ objectFit: "cover" }}
                />
                <span>{branchLabel}</span>
              </div>
              <div className="branch-location-body">
                <h2>{branchName}</h2>
                {branchAddress ? <p className="branch-location-address">{branchAddress}</p> : null}
                <p className="branch-location-description">{description}</p>

                <div className="branch-location-meta" style={{ margin: "1.5rem 0" }}>
                  <span>
                    <strong>Hours:</strong> {branchHours}
                  </span>
                  {branchPhone ? (
                    <a href={`tel:${branchPhone.replaceAll(" ", "")}`}>
                      <strong>Direct Desk:</strong> {branchPhone}
                    </a>
                  ) : null}
                  {branchEmail ? (
                    <a href={`mailto:${branchEmail}`}>
                      <strong>Email:</strong> {branchEmail}
                    </a>
                  ) : null}
                </div>

                {features.length > 0 ? (
                  <>
                    <h3 style={{ fontSize: "1.1rem", marginBottom: "0.75rem", color: "#1b4332" }}>
                      Facilities &amp; Services Available:
                    </h3>
                    <div className="branch-location-tags">
                      {features.map((feat) => (
                        <span key={feat}>{feat}</span>
                      ))}
                    </div>
                  </>
                ) : null}

                <div style={{ marginTop: "1.5rem" }}>
                  <h3 style={{ fontSize: "1.1rem", marginBottom: "0.75rem", color: "#1b4332" }}>
                    Explore Treatments &amp; Care:
                  </h3>
                  <div className="branch-location-tags">
                    <Link href="/doctors">Specialist OPD Consultations</Link>
                    <Link href="/treatments/panchakarma">Panchakarma Therapies</Link>
                    <Link href="/conditions">Chronic Condition Pathways</Link>
                    <Link href="/packages">Wellness Care Packages</Link>
                  </div>
                </div>

                {Array.isArray(branchDoctors) && branchDoctors.length > 0 ? (
                  <div style={{ marginTop: "2rem" }}>
                    <h3 style={{ fontSize: "1.1rem", marginBottom: "0.5rem", color: "#1b4332" }}>
                      Consulting Ayurvedic Physicians:
                    </h3>
                    <ul style={{ listStyle: "disc", paddingLeft: "1.25rem", color: "#4a5568", lineHeight: "1.8" }}>
                      {branchDoctors.map((doc) => {
                        const branchAvail = findDoctorBranchAvailability(doc, branch);
                        const summary = branchAvail ? formatScheduleDaysSummary(branchAvail) : "";
                        const timing = branchAvail?.timings || "";
                        const schedulePart = [summary, timing].filter(Boolean).join(" · ");
                        return (
                          <li key={doc._id || doc.slug}>
                            <Link href={`/doctors/${doc.slug}`} style={{ color: "inherit", fontWeight: 700 }}>
                              {doc.name}
                              {doc.qualifications ? `, ${doc.qualifications}` : ""}
                            </Link>
                            {doc.designation ? ` — ${doc.designation}` : ""}
                            {schedulePart ? ` · ${schedulePart}` : ""}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ) : null}

                <div style={{ marginTop: "2rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                  {mapsUrl ? (
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="branches-btn-secondary"
                      style={{ textDecoration: "none" }}
                    >
                      Directions on Google Maps &rarr;
                    </a>
                  ) : null}
                  <Link
                    href={`/appointment?branch=${encodeURIComponent(canonicalSlug)}`}
                    className="branches-btn-primary"
                    style={{ textDecoration: "none" }}
                  >
                    Book Appointment
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <BranchesTrustPanel />
        <BranchesCTA />
      </div>
    </SiteShell>
  );
}
