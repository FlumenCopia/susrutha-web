import type { Metadata } from "next";
import { SiteShell } from "../components/common/SiteShell";
import { JsonLd } from "../components/common/JsonLd";
import { ContactReferencePage } from "../components/contact/ContactReferencePage";
import { buildRouteMetadata, HOSPITAL_NAP, SITE_URL } from "../lib/seo";
import { generateWebPageSchema } from "../utils/jsonLd";

export const metadata: Metadata = buildRouteMetadata({
  title: "Contact Susrutha Ayurveda | Kowdiar Clinic & Kattakada Hospital, Trivandrum",
  description:
    `Contact Susrutha Ayurveda in Thiruvananthapuram. Kowdiar OP Clinic (Urban Heights, Opp. Income Tax Office): ${HOSPITAL_NAP.kowdiar.mobile} | Kattakada Hospital: ${HOSPITAL_NAP.kattakada.landline}.`,
  path: "/contact-us",
  image: "/images/banner_contact_appointment.jpg",
  imageAlt: "Contact Susrutha Ayurveda Hospital Kattakada & Kowdiar Clinic",
  keywords: [
    "contact susrutha ayurveda",
    "ayurvedic clinic kowdiar phone number",
    "susrutha kattakada hospital phone",
    "ayurveda consultation booking trivandrum",
    "susrutha kowdiar urban heights address",
  ],
});

export default function ContactUsPage() {
  const schema = generateWebPageSchema({
    type: "ContactPage",
    title: "Contact Susrutha Ayurveda Hospital & Kowdiar Clinic",
    description:
      "Addresses, consultation hours, direct phone numbers, and enquiry desk for Kowdiar and Kattakada campuses.",
    url: `${SITE_URL}/contact-us`,
    breadcrumbs: [
      { name: "Home", url: SITE_URL },
      { name: "Contact Us", url: `${SITE_URL}/contact-us` },
    ],
  });

  return (
    <SiteShell>
      <JsonLd data={schema} />
      <ContactReferencePage />
    </SiteShell>
  );
}
