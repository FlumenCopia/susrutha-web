"use client";

import { useEffect, useState } from "react";
import { BranchLocationCard } from "./BranchLocationCard";
import { type BranchIconName } from "./BranchIcons";
import { getPublicBranches, getImageDisplayUrl } from "@/app/services/api";
import { resolveBranchMapsUrl, resolveBranchRedirectUrl } from "@/app/lib/seo";

function normalizeBranchItems(data: any[]) {
  const sorted = [...data].sort((a: any, b: any) => (b.isMainBranch ? 1 : 0) - (a.isMainBranch ? 1 : 0));

  return sorted.map((b: any) => {
    const branchCode = (b.code || "").toUpperCase();
    const isKowdiar = branchCode === "KDR" || branchCode === "KWR" || Boolean(b.name && b.name.toLowerCase().includes("kowdiar"));
    const isKattakada = branchCode === "KTK";
    const branchSlug = isKowdiar
      ? "kowdiar"
      : isKattakada
      ? "kattakada"
      : b.slug
      ? String(b.slug).trim().toLowerCase()
      : branchCode
      ? branchCode.toLowerCase()
      : String(b._id || "branch");
    const isClinicType = String(b.type || "").toUpperCase().includes("CLINIC");

    const addressText =
      typeof b.address === "object" && b.address
        ? [b.address.street, b.address.city, b.address.state || "Kerala"].filter(Boolean).join(", ") +
          (b.address.pincode ? ` - ${b.address.pincode}` : "")
        : b.address ||
          (isKowdiar
            ? "Ground Floor, Urban Heights, Opposite Income Tax Office, Pipelane Road, Kowdiar, Trivandrum - 695003"
            : isKattakada
            ? "Opposite Christian College, Kattakada, Thiruvananthapuram, Kerala - 695572"
            : "");

    return {
      id: branchSlug,
      href: resolveBranchRedirectUrl(b, `/branches/${branchSlug}`),
      title:
        b.name ||
        (isKowdiar
          ? "Susrutha Panchakarma Hospital OP Outlet"
          : isKattakada
          ? "Susrutha Institute of Ayurvedic Sciences & Panchakarma Hospital"
          : "Susrutha Ayurveda Branch"),
      label:
        b.tagline ||
        (isKowdiar
          ? "Executive City Clinic & OP Outlet"
          : isKattakada
          ? "Main Hospital & Inpatient Campus"
          : isClinicType
          ? "City Clinic & OP Outlet"
          : "Inpatient Hospital & Campus"),
      description:
        b.overview ||
        b.tagline ||
        (isKowdiar
          ? "Executive OPD consultation, daycare Panchakarma therapies, and medicine counter in the heart of Trivandrum."
          : isKattakada
          ? "Flagship 40-bed inpatient hospital campus, research center, and Panchakarma suites."
          : "Authentic Kerala Ayurvedic consultations, classical Panchakarma therapies, and physician-supervised care."),
      location: addressText,
      hours:
        b.opdTimings ||
        (isKowdiar
          ? "09:00 AM - 07:00 PM (Mon - Sun)"
          : isKattakada
          ? "24x7 Inpatient Care | OPD: 09:00 AM - 07:00 PM"
          : "09:00 AM - 07:00 PM"),
      phone:
        b.contact && b.contact.phone && b.contact.phone[0]
          ? b.contact.phone[0]
          : isKowdiar
          ? "+91 80754 33728"
          : isKattakada
          ? "0471-2291027"
          : "",
      image:
        b.coverImage || b.image
          ? getImageDisplayUrl(b.coverImage || b.image)
          : isKowdiar || isClinicType
          ? "/images/opt_spine_joint.jpg"
          : "/images/susrutha-hospital-kattakada.webp",
      icon: (isKowdiar || isClinicType ? "lotus" : "building") as BranchIconName,
      details:
        b.features && b.features.length > 0
          ? b.features.slice(0, 4)
          : isKowdiar
          ? ["Specialist OPD Consultation", "Daycare Panchakarma", "Nadi Pariksha", "Medicine Counter"]
          : isKattakada
          ? ["24x7 Inpatient Care", "NABH Accredited Suites", "Susrutha Pharmacy", "Clinical Research Unit"]
          : ["Specialist OPD Consultation", "Panchakarma Therapies", "Susrutha Pharmacy"],
      doctors: isKowdiar
        ? ["Dr. Krishnakumar K.", "Dr. Sreeja Krishna S."]
        : isKattakada
        ? ["Dr. Krishnakumar K.", "Dr. Sreeja Krishna S.", "Dr. Priyanka R."]
        : [],
      mapsHref: resolveBranchMapsUrl(b),
      isBackendData: true,
    };
  });
}

export function BranchesLocations({ initialBranches }: { initialBranches?: any[] } = {}) {
  const hasSsr = Array.isArray(initialBranches) && initialBranches.length > 0;
  const [branchList, setBranchList] = useState<any[]>(() => (hasSsr ? normalizeBranchItems(initialBranches!) : []));
  const [loading, setLoading] = useState<boolean>(!hasSsr);

  useEffect(() => {
    if (hasSsr) return;
    async function loadMainBranchFromBackend() {
      try {
        setLoading(true);
        const data = await getPublicBranches();
        if (Array.isArray(data) && data.length > 0) {
          setBranchList(normalizeBranchItems(data));
        } else {
          setBranchList([]);
        }
      } catch (err) {
        console.error("Failed to load branches from backend:", err);
        setBranchList([]);
      } finally {
        setLoading(false);
      }
    }
    loadMainBranchFromBackend();
  }, [hasSsr]);

  // Smooth scroll to anchor hash (e.g. #kattakada or #kowdiar) after branches load or hash changes
  useEffect(() => {
    const scrollToHash = () => {
      if (typeof window !== "undefined" && window.location.hash) {
        const targetId = window.location.hash.replace("#", "").toLowerCase();
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    };

    if (branchList.length > 0) {
      setTimeout(scrollToHash, 180);
    }

    window.addEventListener("hashchange", scrollToHash);
    return () => window.removeEventListener("hashchange", scrollToHash);
  }, [branchList]);

  return (
    <section className="branches-locations" id="branch-locations">
      <div className="branches-section-heading">
        <span>
          <i />
          Hospital & Clinic Locations
          <i />
        </span>
        <h2>Our Hospital & Clinic Campuses</h2>
        <p>Comprehensive 24x7 inpatient care, research-backed Panchakarma suites, and specialist consultations across our campuses.</p>
      </div>

      {!loading && branchList.length === 0 ? (
        <div style={{ padding: "40px 0", textAlign: "center", opacity: 0.7 }}>
          <p>Loading hospital locations from backend...</p>
        </div>
      ) : (
        <div className="branches-location-grid">
          {branchList.map((branch) => (
            <BranchLocationCard branch={branch} key={branch.id} />
          ))}
        </div>
      )}
    </section>
  );
}
