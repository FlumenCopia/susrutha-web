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
  title: "Best 40-Bed Ayurvedic Hospital in Kattakada, Thiruvananthapuram | Susrutha Kerala",
  description:
    "Flagship 40-bed inpatient Kerala Ayurveda hospital opposite Christian College, Kattakada, Trivandrum. Classical Panchakarma suites, spine care & stroke rehabilitation by MD physicians.",
  path: "/branches/kattakada",
  image: "/images/susrutha-hospital-kattakada.webp",
  imageAlt: "Susrutha Institute of Ayurvedic Sciences 40-Bed Inpatient Hospital Kattakada",
  keywords: [
    "ayurvedic hospital kattakada",
    "best ayurvedic hospital in thiruvananthapuram",
    "panchakarma inpatient hospital kerala",
    "stroke rehabilitation hospital trivandrum",
    "spine care ayurvedic hospital kerala",
    "ayurvedic hospital neyyattinkara nedumangad",
    "susrutha kattakada campus",
  ],
});

const kattakadaFaqs = [
  {
    question: "What inpatient facilities are available at Susrutha Ayurveda Hospital, Kattakada?",
    answer:
      "The Kattakada campus opposite Christian College features 40 inpatient beds across private and AC suites, dedicated Panchakarma therapy rooms, a stroke and neurological rehabilitation wing, physiotherapy, a yoga hall, pure Sattvic diet kitchen, and an in-house pharmacy.",
  },
  {
    question: "Who should visit Kattakada Hospital versus the Kowdiar Clinic?",
    answer:
      "Patients needing residential multi-day Panchakarma, post-stroke neuro-rehabilitation, non-surgical disc bulge immobilization, or 24x7 medical supervision benefit most from our 40-bed Kattakada hospital, while outpatient consultations and daycare therapies are conveniently available at Kowdiar.",
  },
  {
    question: "How can patients from Thiruvananthapuram, Kerala, and outside India book inpatient admission?",
    answer:
      "Patients can call our 24/7 helpline at +91 96566 56736 or hospital desk at 0471-2291027, submit an appointment online, or coordinate airport pickup and medical visa letters via our International Patients desk.",
  },
];

export default async function KattakadaBranchPage() {
  const [branchDoctors, allBranches] = await Promise.all([
    getPublicDoctorsByDepartment("all", "KTK"),
    getPublicBranches(),
  ]);
  const liveBranch = Array.isArray(allBranches)
    ? allBranches.find((b: any) => String(b.code || "").toUpperCase() === "KTK")
    : null;
  const branchSchema = generateBranchPageSchema("kattakada");
  const faqSchema = generateFAQPageSchema(kattakadaFaqs);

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
              <span><i aria-hidden="true">/</i><span>Kattakada Hospital</span></span>
            </nav>
            <span className="branches-badge">Flagship 40-Bed Inpatient Campus</span>
            <h1>Susrutha Institute of Ayurvedic Sciences &mdash; Kattakada, Thiruvananthapuram</h1>
            <p>
              Our flagship 40-bed Kerala Ayurveda inpatient campus opposite Christian College, Kattakada, serving
              Thiruvananthapuram, Neyyattinkara, Nedumangad, Kerala, and international wellness patients with classical
              Panchakarma, spine care, and intensive stroke rehabilitation.
            </p>
            <div className="branches-hero-actions">
              <Link href="/appointment?branch=kattakada" className="branches-btn-primary">
                Book Hospital Admission / OPD
              </Link>
              <a href="tel:04712291027" className="branches-btn-secondary">
                Call: {HOSPITAL_NAP.kattakada.landline}
              </a>
            </div>
          </div>
        </section>

        <section className="branches-locations-section" style={{ padding: "3rem 1.5rem" }}>
          <div className="branches-container" style={{ maxWidth: "1100px", margin: "0 auto" }}>
            <div className="branch-location-card" style={{ gridTemplateColumns: "1fr" }}>
              <div className="branch-location-image" style={{ height: "350px", position: "relative" }}>
                <Image
                  src="/images/susrutha-hospital-kattakada.webp"
                  alt="Susrutha Ayurveda Hospital Kattakada 40-Bed Inpatient Campus"
                  fill
                  priority
                  sizes="(max-width: 1100px) 100vw, 1100px"
                  style={{ objectFit: "cover" }}
                />
                <span>Main Hospital Campus</span>
              </div>
              <div className="branch-location-body">
                <h2>Susrutha Institute of Ayurvedic Sciences &amp; Panchakarma Hospital</h2>
                <p className="branch-location-address">
                  Opposite Christian College, Kattakada-Killi Main Road, Kattakada, Thiruvananthapuram, Kerala &ndash; 695572
                </p>
                <p className="branch-location-description">
                  Equipped with 40 inpatient beds across private and AC suites, classical Panchakarma suites,
                  physiotherapy, yoga halls, and an in-house herbal pharmacy producing traditional Kerala formulations.
                  Supervised 24x7 by resident physicians and trained therapists, with city outpatient coordination via{" "}
                  <Link href="/branches/kowdiar" style={{ color: "#1b4332", textDecoration: "underline" }}>
                    Susrutha Kowdiar Clinic
                  </Link>
                  .
                </p>

                <div className="branch-location-meta" style={{ margin: "1.5rem 0" }}>
                  <span>
                    <strong>Care:</strong> {liveBranch?.opdTimings ? `24x7 Inpatient | OPD: ${liveBranch.opdTimings}` : HOSPITAL_NAP.kattakada.hours}
                  </span>
                  <a href="tel:04712291027">
                    <strong>Hospital Line:</strong> {HOSPITAL_NAP.kattakada.landline}
                  </a>
                  <a href="tel:+919656656736">
                    <strong>Helpline:</strong> {HOSPITAL_NAP.kattakada.mobile}
                  </a>
                </div>

                <h3 style={{ fontSize: "1.1rem", marginBottom: "0.75rem", color: "#1b4332" }}>
                  Campus Facilities &amp; Clinical Departments:
                </h3>
                <div className="branch-location-tags">
                  <Link href="/facilities">24x7 Inpatient Nursing Care</Link>
                  <Link href="/treatments/panchakarma">Classical Panchakarma Suites</Link>
                  <Link href="/conditions">Stroke &amp; Neuro Rehabilitation Wing</Link>
                  <Link href="/treatments/kati-basti">Non-Surgical Spine Clinic</Link>
                  <Link href="/treatments/womens-health">Ayurvedic Gynaecology</Link>
                  <Link href="/facilities">Physiotherapy &amp; Yoga Unit</Link>
                  <Link href="/packages">Residential Wellness Packages</Link>
                  <Link href="/international-patients">International Patient Concierge</Link>
                </div>

                <div style={{ marginTop: "2rem" }}>
                  <h3 style={{ fontSize: "1.1rem", marginBottom: "0.5rem", color: "#1b4332" }}>
                    Senior Consultant Physicians:
                  </h3>
                  <ul style={{ listStyle: "disc", paddingLeft: "1.25rem", color: "#4a5568", lineHeight: "1.8" }}>
                    {Array.isArray(branchDoctors) && branchDoctors.length > 0 ? (
                      branchDoctors.map((doc: any) => {
                        const branchAvail = findDoctorBranchAvailability(doc, liveBranch || "KTK");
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
                          &mdash; Chief Physician (Spine Care, Panchakarma &amp; Kayachikitsa)
                        </li>
                        <li>
                          <Link href="/doctors/dr-sreeja-krishna" style={{ color: "inherit", fontWeight: 700 }}>
                            Dr. Sreeja Krishna S., BAMS
                          </Link>{" "}
                          &mdash; Senior Physician (General &amp; Lifestyle Medicine)
                        </li>
                        <li>
                          <Link href="/doctors/dr-priyanka-r" style={{ color: "inherit", fontWeight: 700 }}>
                            Dr. Priyanka R., BAMS, MS (Ayur)
                          </Link>{" "}
                          &mdash; Ayurvedic Gynaecologist &amp; Obstetrician
                        </li>
                      </>
                    )}
                  </ul>
                </div>

                <div style={{ marginTop: "2rem" }}>
                  <h2 style={{ fontSize: "1.35rem", marginBottom: "1rem", color: "#1b4332" }}>
                    Why choose Susrutha Ayurvedic Hospital in Kattakada, Thiruvananthapuram?
                  </h2>
                  <p style={{ color: "#4a5568", lineHeight: "1.75", marginBottom: "1.5rem" }}>
                    Founded on over four decades of classical Kerala Ayurveda lineage initiated by Prof. Dr. Krishnankutty
                    Nair, Susrutha&apos;s Kattakada hospital combines 40-bed inpatient comfort with physician-led
                    Panchakarma protocols for slip disc, arthritis, post-stroke recovery, and chronic illnesses across
                    Kerala and India.
                  </p>

                  <h3 style={{ fontSize: "1.1rem", marginBottom: "0.75rem", color: "#1b4332" }}>
                    Frequently Asked Questions &mdash; Kattakada Campus
                  </h3>
                  <div style={{ display: "grid", gap: "1rem" }}>
                    {kattakadaFaqs.map((faq) => (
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
                    href={resolveBranchMapsUrl(liveBranch, HOSPITAL_NAP.kattakada.mapsUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="branches-btn-secondary"
                    style={{ textDecoration: "none" }}
                  >
                    Directions to Kattakada Hospital on Google Maps &rarr;
                  </a>
                  <Link href="/appointment?branch=kattakada" className="branches-btn-primary" style={{ textDecoration: "none" }}>
                    Book Inpatient / Consultation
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
