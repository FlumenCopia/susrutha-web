import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteShell } from "../../components/common/SiteShell";
import { JsonLd } from "../../components/common/JsonLd";
import { DoctorProfilePage } from "../../components/inner/DoctorProfilePage";
import { getPublicDoctorBySlug } from "../../services/api";
import { buildRouteMetadata } from "../../lib/seo";
import { generatePhysicianSchema } from "../../utils/jsonLd";

type DoctorDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: DoctorDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const doctor = await getPublicDoctorBySlug(slug);

  if (!doctor) {
    return buildRouteMetadata({
      title: "Doctor Profile | Susrutha Ayurveda",
      description: "Consult senior Ayurvedic doctors in Kowdiar and Kattakada, Thiruvananthapuram.",
      path: `/doctors/${slug}`,
      noindex: true,
    });
  }

  const docName = doctor.name || doctor.title;
  const title = `${docName} — ${doctor.designation || doctor.role || doctor.meta || "Ayurvedic Physician"} in Trivandrum | Susrutha Ayurveda`;
  const description =
    doctor.bio ||
    doctor.overview ||
    doctor.text ||
    `Consult ${docName} at Susrutha Ayurveda Hospital & Clinic in Kowdiar and Kattakada, Thiruvananthapuram, Kerala.`;

  return buildRouteMetadata({
    title,
    description,
    path: `/doctors/${slug}`,
    image: doctor.photoUrl || doctor.photo || doctor.image,
    imageAlt: `${docName} — Ayurvedic Physician at Susrutha Ayurveda`,
    keywords: [
      docName,
      `${docName} trivandrum`,
      "ayurvedic doctor kowdiar",
      "ayurvedic physician thiruvananthapuram",
      "best ayurvedic doctor kerala",
      "susrutha ayurveda doctors",
    ],
  });
}

export default async function DoctorDetailPage({ params }: DoctorDetailPageProps) {
  const { slug } = await params;
  const doctor = await getPublicDoctorBySlug(slug);

  if (!doctor) {
    notFound();
  }

  const physicianSchema = generatePhysicianSchema(doctor, slug);

  return (
    <SiteShell>
      <JsonLd data={physicianSchema} />
      <DoctorProfilePage doctor={doctor} />
    </SiteShell>
  );
}
