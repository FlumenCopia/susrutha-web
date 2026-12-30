import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { SiteShell } from "@/app/components/common/SiteShell";
import { JsonLd } from "@/app/components/common/JsonLd";
import { BranchesTrustPanel } from "@/app/components/branches/BranchesTrustPanel";
import { BranchesCTA } from "@/app/components/branches/BranchesCTA";
import { buildRouteMetadata, HOSPITAL_NAP, resolveBranchMapsUrl } from "@/app/lib/seo";
import { generateBranchPageSchema, generateFAQPageSchema } from "@/app/utils/jsonLd";
import { getPublicBranches, getPublicDoctorsByDepartment } from "@/app/services/api";
import { findDoctorBranchAvailability, formatScheduleDaysSummary } from "@/app/lib/schedule";

export const revalidate = 60;

export const metadata: Metadata = buildRouteMetadata({
  title: "Best Ayurvedic Clinic & Panchakarma Centre in Kowdiar, Trivandrum | Susrutha Ayurveda",
  description:
    "Visit Susrutha Ayurvedic Clinic at Urban Heights, Opp. Income Tax Office, Pipelane Road, Kowdiar, Thiruvananthapuram. Specialist BAMS & MD consultations, Nadi Pariksha & daycare Panchakarma.",
  path: "/branches/kowdiar",
  image: "/images/opt_spine_joint.jpg",
  imageAlt: "Susrutha Ayurvedic Clinic & Panchakarma Centre Kowdiar, Thiruvananthapuram",
  keywords: [
    "best ayurvedic clinic in kowdiar",
    "ayurvedic hospital in kowdiar",
    "panchakarma centre kowdiar trivandrum",
    "ayurvedic doctor in kowdiar",
    "ayurvedic clinic kuravankonam",
    "ayurvedic doctor vellayambalam sasthamangalam",
    "ayurvedic treatment pattom ambalamukku peroorkada",
    "nadi pariksha kowdiar thiruvananthapuram",
    "shirodhara abhyangam kowdiar",
  ],
});

const kowdiarFaqs = [
  {
    question: "Where is Susrutha Ayurvedic Clinic located in Kowdiar, Thiruvananthapuram?",
    answer:
      "Susrutha Ayurvedic Clinic is located on the Ground Floor, Urban Heights, Opposite the Income Tax Office, Pipelane Road, Kowdiar, Thiruvananthapuram 695003. It is easily accessible from Kuravankonam, Vellayambalam, Sasthamangalam, Vazhuthacaud, Pattom, Ambalamukku, and Peroorkada.",
  },
  {
    question: "What treatments and consultations are offered at the Kowdiar clinic?",
    answer:
      "The Kowdiar clinic provides senior Ayurvedic doctor consultations, Nadi Pariksha (pulse assessment), spine and joint pain therapy including Kati Basti and Kizhi, Abhyangam, Shirodhara, lifestyle disorder management, and authentic classical medicines from the Susrutha Pharmacy counter.",
  },
  {
    question: "What are the OPD timings and contact number for Susrutha Kowdiar?",
    answer:
      "Susrutha Kowdiar operates seven days a week from 9:00 AM to 7:00 PM (Monday to Sunday). You can schedule an appointment online or call the Kowdiar direct desk on +91 80754 33728.",
  },
];

export default async function KowdiarBranchPage() {
  const [branchDoctors, allBranches] = await Promise.all([
    getPublicDoctorsByDepartment("all", "KDR"),
    getPublicBranches(),
  ]);
  const liveBranch = Array.isArray(allBranches)
    ? allBranches.find((b: any) => {
        const c = String(b.code || "").toUpperCase();
        return c === "KDR" || c === "KWR";
      })
    : null;
  const visibleBranchDoctors = Array.isArray(branchDoctors)
    ? branchDoctors.filter((doc: { slug?: string; name?: string }) => {
        const slug = String(doc?.slug || "").trim().toLowerCase();
        const name = String(doc?.name || "").trim();
        return slug !== "dr-priyanka-r" && slug !== "dr-priyanka" && !/^dr\.?\s*priyanka\s+r\.?$/i.test(name);
      })
    : [];
  const branchSchema = generateBranchPageSchema("kowdiar");
  const faqSchema = generateFAQPageSchema(kowdiarFaqs);

  return (
    <SiteShell>
      <JsonLd data={branchSchema} />
      <JsonLd data={faqSchema} />
      <div className="branches-premium-page">
        <section className="branches-hero">
          <div className="branches-hero-inner">
            <nav className="inner-breadcrumb" aria-label="Breadcrumb" style={{ marginBottom: "1rem" }}>
              <span><Link href="/">Home</Link></span>
              <span><i aria-hidden="true">/</i><Link href="/branches">Branches</Link></span>
              <span><i aria-hidden="true">/</i><span>Kowdiar Clinic</span></span>
            </nav>
            <span className="branches-badge">Executive City OPD &amp; Panchakarma Clinic</span>
            <h1>Susrutha Ayurvedic Clinic &amp; Daycare Panchakarma &mdash; Kowdiar, Trivandrum</h1>
            <p>
              Located in the heart of Thiruvananthapuram at Urban Heights, Opposite Income Tax Office, Pipelane Road,
              Kowdiar. Providing senior physician consultations, Nadi Pariksha, classical daycare Panchakarma, and
              spine care for residents across Kowdiar, Kuravankonam, Vellayambalam, Sasthamangalam, and Pattom.
            </p>
            <div className="branches-hero-actions">
              <Link href="/appointment?branch=kowdiar" className="branches-btn-primary">
                Book Consultation at Kowdiar
              </Link>
              <a href="tel:+918075433728" className="branches-btn-secondary">
                Call: {HOSPITAL_NAP.kowdiar.mobile}
              </a>
            </div>
          </div>
        </section>

        <section className="branches-locations-section" style={{ padding: "3rem 1.5rem" }}>
          <div className="branches-container" style={{ maxWidth: "1100px", margin: "0 auto" }}>
            <div className="branch-location-card" style={{ gridTemplateColumns: "1fr" }}>
              <div className="branch-location-image" style={{ height: "350px", position: "relative" }}>
                <Image
                  src="/images/opt_spine_joint.jpg"
                  alt="Susrutha Ayurvedic Clinic & Panchakarma Centre Kowdiar, Thiruvananthapuram"
                  fill
                  priority
                  sizes="(max-width: 1100px) 100vw, 1100px"
                  style={{ objectFit: "cover" }}
                />
                <span>Kowdiar Executive Clinic</span>
              </div>
              <div className="branch-location-body">
                <h2>Susrutha Panchakarma Hospital OP Clinic &mdash; Kowdiar, Thiruvananthapuram</h2>
                <p className="branch-location-address">
                  Ground Floor, Urban Heights, Opposite Income Tax Office, Pipelane Road, Kowdiar, Thiruvananthapuram, Kerala &ndash; 695003
                </p>
                <p className="branch-location-description">
                  Serving patients from Kowdiar, Kuravankonam, Ambalamukku, Peroorkada, Vazhuthacaud, Sasthamangalam,
                  Vellayambalam, Pattom, Kesavadasapuram, Maruthankuzhy, Ulloor, Kumarapuram, Medical College area,
                  Kazhakootam, and Technopark. Our city outpatient clinic brings over 40 years of Susrutha&apos;s classical
                  Kerala Ayurveda heritage to a calm, accessible urban center, backed by our 40-bed inpatient campus in{" "}
                  <Link href="/branches/kattakada" style={{ color: "#1b4332", textDecoration: "underline" }}>
                    Kattakada
                  </Link>
                  .
                </p>

                <div className="branch-location-meta" style={{ margin: "1.5rem 0" }}>
                  <span>
                    <strong>Hours:</strong> {liveBranch?.opdTimings || HOSPITAL_NAP.kowdiar.hours}
                  </span>
                  <a href="tel:+918075433728">
                    <strong>Direct Desk:</strong> {HOSPITAL_NAP.kowdiar.mobile}
                  </a>
                </div>

                <h3 style={{ fontSize: "1.1rem", marginBottom: "0.75rem", color: "#1b4332" }}>
                  Clinical Services Available at Kowdiar:
                </h3>
                <div className="branch-location-tags">
                  <Link href="/doctors">Specialist OPD Consultations</Link>
                  <Link href="/treatments/panchakarma">Daycare Panchakarma Therapies</Link>
                  <Link href="/treatments/shirodhara">Shirodhara &amp; Stress Care</Link>
                  <Link href="/treatments/abhyangam">Abhyangam Rejuvenation</Link>
                  <Link href="/treatments/njavarakizhi">Kizhi Therapies</Link>
                  <Link href="/treatments/kati-basti">Kati Basti Spine Care</Link>
                  <Link href="/treatments/ayurvedic-postnatal-care">Postnatal Care</Link>
                  <Link href="/conditions">Chronic Condition Pathways</Link>
                  <Link href="/packages">Wellness Care Packages</Link>
                </div>

                <div style={{ marginTop: "2rem" }}>
                  <h3 style={{ fontSize: "1.1rem", marginBottom: "0.5rem", color: "#1b4332" }}>
                    Consulting Ayurvedic Physicians:
                  </h3>
                  <ul style={{ listStyle: "disc", paddingLeft: "1.25rem", color: "#4a5568", lineHeight: "1.8" }}>
                    {visibleBranchDoctors.length > 0 ? (
                      visibleBranchDoctors.map((doc: any) => {
                        const branchAvail = findDoctorBranchAvailability(doc, liveBranch || "KDR");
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
                      })
                    ) : (
                      <>
                        <li>
                          <Link href="/doctors/dr-krishnakumar-k" style={{ color: "inherit", fontWeight: 700 }}>
                            Dr. Krishnakumar K., MD (Ayur)
                          </Link>{" "}
                          &mdash; Chief Consultant Physician (Spine Care, Panchakarma &amp; Kayachikitsa)
                        </li>
                        <li>
                          <Link href="/doctors/dr-sreeja-krishna" style={{ color: "inherit", fontWeight: 700 }}>
                            Dr. Sreeja Krishna S., BAMS
                          </Link>{" "}
                          &mdash; Senior Consultant Physician (Lifestyle Disorders, Skin &amp; General Ayurveda)
                        </li>
                      </>
                    )}
                  </ul>
                </div>

                <div style={{ marginTop: "2rem" }}>
                  <h2 style={{ fontSize: "1.35rem", marginBottom: "1rem", color: "#1b4332" }}>
                    Which is the best Ayurvedic clinic in Kowdiar, Thiruvananthapuram?
                  </h2>
                  <p style={{ color: "#4a5568", lineHeight: "1.75", marginBottom: "1.5rem" }}>
                    Susrutha Ayurvedic Clinic at Urban Heights on Pipelane Road in Kowdiar offers specialist BAMS and
                    MD Ayurveda consultations, classical daycare Panchakarma, and targeted spine and joint therapies with
                    direct referral access to Susrutha&apos;s 40-bed inpatient hospital in Kattakada.
                  </p>

                  <h3 style={{ fontSize: "1.1rem", marginBottom: "0.75rem", color: "#1b4332" }}>
                    Frequently Asked Questions &mdash; Kowdiar Clinic
                  </h3>
                  <div style={{ display: "grid", gap: "1rem" }}>
                    {kowdiarFaqs.map((faq) => (
                      <div key={faq.question} style={{ borderTop: "1px solid #e2e8f0", paddingTop: "0.75rem" }}>
                        <strong style={{ display: "block", color: "#1b4332", marginBottom: "0.35rem" }}>
                          {faq.question}
                        </strong>
                        <p style={{ color: "#4a5568", margin: 0, lineHeight: "1.65" }}>{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ marginTop: "2rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                  <a
                    href={resolveBranchMapsUrl(liveBranch, HOSPITAL_NAP.kowdiar.mapsUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="branches-btn-secondary"
                    style={{ textDecoration: "none" }}
                  >
                    Directions to Kowdiar Clinic on Google Maps &rarr;
                  </a>
                  <Link href="/appointment?branch=kowdiar" className="branches-btn-primary" style={{ textDecoration: "none" }}>
                    Book Kowdiar Appointment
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
