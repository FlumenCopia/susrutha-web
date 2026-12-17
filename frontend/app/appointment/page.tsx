import type { Metadata } from "next";
import { SiteShell } from "../components/common/SiteShell";
import { JsonLd } from "../components/common/JsonLd";
import { AppointmentPage } from "../components/appointment/AppointmentPage";
import { buildRouteMetadata, SITE_URL } from "../lib/seo";
import { generateWebPageSchema } from "../utils/jsonLd";

export const metadata: Metadata = buildRouteMetadata({
  title: "Book Ayurvedic Doctor Consultation in Kowdiar & Kattakada | Susrutha Ayurveda",
  description:
    "Schedule an OPD consultation, Panchakarma therapy, or inpatient hospital admission with senior BAMS & MD Ayurvedic doctors at Susrutha Kowdiar or Kattakada, Trivandrum.",
  path: "/appointment",
  image: "/images/banner_contact_appointment.jpg",
  imageAlt: "Book Consultation at Susrutha Ayurveda Hospital & Kowdiar Clinic",
  keywords: [
    "ayurvedic doctor consultation kowdiar trivandrum",
    "book ayurveda appointment thiruvananthapuram",
    "panchakarma booking kerala",
    "susrutha ayurveda appointment",
  ],
});

export default function Page() {
  const schema = generateWebPageSchema({
    type: "MedicalWebPage",
    title: "Book Ayurvedic Consultation | Susrutha Ayurveda",
    description: "Online booking for Susrutha Ayurveda Kowdiar clinic and Kattakada inpatient hospital.",
    url: `${SITE_URL}/appointment`,
    breadcrumbs: [
      { name: "Home", url: SITE_URL },
      { name: "Book Appointment", url: `${SITE_URL}/appointment` },
    ],
  });

  return (
    <SiteShell>
      <JsonLd data={schema} />
      <AppointmentPage />
    </SiteShell>
  );
}
