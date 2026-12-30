import { HOSPITAL_NAP, KOWDIAR_TIER1_LOCALITIES, SITE_URL, toAbsoluteUrl } from "../lib/seo";

const SOCIAL_SAME_AS = [
  "https://www.facebook.com/susruthaayurvedatvm",
  "https://www.instagram.com/susruthaayurvedatvm/",
  "https://www.youtube.com/@susruthaayurveda2026",
];

const AREA_SERVED_HIERARCHY = [
  ...KOWDIAR_TIER1_LOCALITIES.map((name) => ({ "@type": "Place", name })),
  { "@type": "AdministrativeArea", name: "Thiruvananthapuram" },
  { "@type": "AdministrativeArea", name: "Trivandrum" },
  { "@type": "AdministrativeArea", name: "Kerala" },
  { "@type": "Country", name: "India" },
];

export function getOrganizationNode() {
  return {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    "name": HOSPITAL_NAP.brandName,
    "legalName": HOSPITAL_NAP.legalName,
    "url": SITE_URL,
    "logo": {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/#logo`,
      "url": `${SITE_URL}/images/logo.webp`,
    },
    "email": HOSPITAL_NAP.email,
    "telephone": HOSPITAL_NAP.kattakada.mobile,
    "sameAs": SOCIAL_SAME_AS,
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "telephone": HOSPITAL_NAP.kowdiar.mobile,
        "contactType": "appointments",
        "areaServed": ["Kowdiar", "Thiruvananthapuram", "IN"],
        "availableLanguage": ["English", "Malayalam", "Hindi"],
      },
      {
        "@type": "ContactPoint",
        "telephone": HOSPITAL_NAP.kattakada.mobile,
        "contactType": "customer service",
        "areaServed": ["Thiruvananthapuram", "Kerala", "IN"],
        "availableLanguage": ["English", "Malayalam", "Hindi"],
      },
    ],
  };
}

export function getKattakadaHospitalNode() {
  return {
    "@type": "Hospital",
    "@id": `${SITE_URL}/#hospital-kattakada`,
    "name": HOSPITAL_NAP.legalName,
    "alternateName": ["Susrutha Ayurveda Hospital", "Susrutha Kattakada Campus"],
    "url": HOSPITAL_NAP.kattakada.url,
    "mainEntityOfPage": HOSPITAL_NAP.kattakada.url,
    "logo": `${SITE_URL}/images/logo.webp`,
    "image": `${SITE_URL}/images/susrutha-hero-campus.webp`,
    "description":
      "Authentic Kerala Ayurveda 40-bed inpatient hospital and clinical research institute in Kattakada, Thiruvananthapuram. Specializing in classical Panchakarma, non-surgical spine and disc bulge rehabilitation, stroke recovery, and arthritis care.",
    "telephone": HOSPITAL_NAP.kattakada.mobile,
    "email": HOSPITAL_NAP.email,
    "priceRange": "$$",
    "parentOrganization": { "@id": `${SITE_URL}/#organization` },
    "medicalSpecialty": [
      "Ayurveda",
      "Panchakarma",
      "Neurology",
      "Rheumatology",
      "Orthopedics",
      "Gynaecology",
      "Rehabilitation",
    ],
    "availableService": [
      { "@type": "MedicalProcedure", "name": "Classical Panchakarma Detoxification" },
      { "@type": "MedicalProcedure", "name": "Spine & Disc Bulge Care" },
      { "@type": "MedicalProcedure", "name": "Stroke & Paralysis Rehabilitation" },
      { "@type": "MedicalProcedure", "name": "Ayurvedic Rheumatology & Arthritis Care" },
      { "@type": "MedicalProcedure", "name": "Women's Health & PCOD Management" },
    ],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": HOSPITAL_NAP.kattakada.streetAddress,
      "addressLocality": HOSPITAL_NAP.kattakada.locality,
      "addressRegion": HOSPITAL_NAP.kattakada.region,
      "postalCode": HOSPITAL_NAP.kattakada.postalCode,
      "addressCountry": HOSPITAL_NAP.kattakada.country,
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": HOSPITAL_NAP.kattakada.latitude,
      "longitude": HOSPITAL_NAP.kattakada.longitude,
    },
    "areaServed": AREA_SERVED_HIERARCHY,
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "00:00",
        "closes": "23:59",
      },
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Ayurvedic Treatment & Panchakarma Packages",
      "itemListElement": [
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "7-Day Panchakarma Rejuvenation" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "14-Day Chronic Pain & Spine Protocol" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "21-Day Stroke & Neuro Recovery Program" } },
      ],
    },
  };
}

export function getKowdiarClinicNode() {
  return {
    "@type": "MedicalClinic",
    "@id": `${SITE_URL}/#clinic-kowdiar`,
    "name": HOSPITAL_NAP.kowdiar.name,
    "alternateName": ["Susrutha Ayurveda Kowdiar", "Susrutha Kowdiar OP Clinic"],
    "url": HOSPITAL_NAP.kowdiar.url,
    "mainEntityOfPage": HOSPITAL_NAP.kowdiar.url,
    "logo": `${SITE_URL}/images/logo.webp`,
    "image": `${SITE_URL}/images/opt_spine_joint.jpg`,
    "description":
      "Executive outpatient Ayurvedic clinic, specialist physician consultations, Nadi Pariksha, and daycare Panchakarma therapies (Shirodhara, Abhyangam, Kizhi, Kati Basti) at Urban Heights, Kowdiar, Thiruvananthapuram.",
    "telephone": HOSPITAL_NAP.kowdiar.mobile,
    "email": HOSPITAL_NAP.email,
    "priceRange": "$$",
    "parentOrganization": { "@id": `${SITE_URL}/#organization` },
    "medicalSpecialty": [
      "Ayurveda",
      "Panchakarma",
      "General Medicine",
      "Joint & Spine Care",
      "Women's Health",
    ],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": HOSPITAL_NAP.kowdiar.streetAddress,
      "addressLocality": HOSPITAL_NAP.kowdiar.locality,
      "addressRegion": HOSPITAL_NAP.kowdiar.region,
      "postalCode": HOSPITAL_NAP.kowdiar.postalCode,
      "addressCountry": HOSPITAL_NAP.kowdiar.country,
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": HOSPITAL_NAP.kowdiar.latitude,
      "longitude": HOSPITAL_NAP.kowdiar.longitude,
    },
    "areaServed": AREA_SERVED_HIERARCHY,
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "09:00",
        "closes": "19:00",
      },
    ],
  };
}

export function generateMedicalClinicSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      getOrganizationNode(),
      getKattakadaHospitalNode(),
      getKowdiarClinicNode(),
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        "url": SITE_URL,
        "name": "Susrutha Ayurveda",
        "alternateName": [
          "Susrutha Institute of Ayurvedic Sciences",
          "Susrutha Ayurveda Hospital Trivandrum",
        ],
        "description": "Best Ayurvedic Hospital & Panchakarma Clinic in Kowdiar & Thiruvananthapuram, Kerala.",
        "publisher": { "@id": `${SITE_URL}/#organization` },
        "inLanguage": "en-IN",
      },
      {
        "@type": "MedicalWebPage",
        "@id": `${SITE_URL}/#webpage`,
        "url": SITE_URL,
        "name": "Best Ayurvedic Hospital in Trivandrum & Kowdiar | Susrutha Ayurveda Kerala",
        "isPartOf": { "@id": `${SITE_URL}/#website` },
        "about": { "@id": `${SITE_URL}/#organization` },
        "inLanguage": "en-IN",
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#navigation`,
        "name": "Main Site Navigation",
        "itemListElement": [
          {
            "@type": "SiteNavigationElement",
            "position": 1,
            "name": "Kowdiar Ayurvedic Clinic",
            "description": "Daycare Panchakarma & specialist OPD consultations in Kowdiar, Trivandrum",
            "url": `${SITE_URL}/branches/kowdiar`,
          },
          {
            "@type": "SiteNavigationElement",
            "position": 2,
            "name": "Kattakada Inpatient Hospital",
            "description": "40-bed inpatient Panchakarma, spine care & stroke rehabilitation campus",
            "url": `${SITE_URL}/branches/kattakada`,
          },
          {
            "@type": "SiteNavigationElement",
            "position": 3,
            "name": "Authentic Ayurvedic Treatments",
            "description": "Classical Panchakarma, Abhyangam, Shirodhara, spine care & rehabilitation",
            "url": `${SITE_URL}/treatments`,
          },
          {
            "@type": "SiteNavigationElement",
            "position": 4,
            "name": "Ayurvedic Doctors & Specialists",
            "description": "Senior BAMS & MD Ayurvedic physicians and consultants",
            "url": `${SITE_URL}/doctors`,
          },
          {
            "@type": "SiteNavigationElement",
            "position": 5,
            "name": "Panchakarma Treatment Packages",
            "description": "7, 14, and 21-day residential and daycare rejuvenation packages",
            "url": `${SITE_URL}/packages`,
          },
          {
            "@type": "SiteNavigationElement",
            "position": 6,
            "name": "Book Consultation Appointment",
            "description": "Doctor appointments at Kowdiar Clinic or Kattakada Hospital",
            "url": `${SITE_URL}/appointment`,
          },
        ],
      },
    ],
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  if (!Array.isArray(items) || items.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url,
    })),
  };
}

export function generateWebPageSchema({
  type = "WebPage",
  title,
  description,
  url,
  breadcrumbs,
}: {
  type?: "WebPage" | "MedicalWebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  title: string;
  description: string;
  url: string;
  breadcrumbs?: { name: string; url: string }[];
}) {
  const graph: any[] = [
    getOrganizationNode(),
    {
      "@type": type,
      "@id": `${url}#webpage`,
      "url": url,
      "name": title,
      "description": description,
      "isPartOf": { "@id": `${SITE_URL}/#website` },
      "about": { "@id": `${SITE_URL}/#organization` },
      "inLanguage": "en-IN",
    },
  ];

  if (breadcrumbs && breadcrumbs.length > 0) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      "itemListElement": breadcrumbs.map((b, i) => ({
        "@type": "ListItem",
        "position": i + 1,
        "name": b.name,
        "item": b.url,
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function generateBranchPageSchema(branch: "kattakada" | "kowdiar") {
  const info = branch === "kattakada" ? HOSPITAL_NAP.kattakada : HOSPITAL_NAP.kowdiar;
  const branchNode = branch === "kattakada" ? getKattakadaHospitalNode() : getKowdiarClinicNode();

  return {
    "@context": "https://schema.org",
    "@graph": [
      getOrganizationNode(),
      branchNode,
      {
        "@type": "MedicalWebPage",
        "@id": `${info.url}#webpage`,
        "url": info.url,
        "name": info.name,
        "mainEntity": { "@id": branchNode["@id"] },
        "isPartOf": { "@id": `${SITE_URL}/#website` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${info.url}#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE_URL },
          { "@type": "ListItem", "position": 2, "name": "Branches", "item": `${SITE_URL}/branches` },
          { "@type": "ListItem", "position": 3, "name": info.shortName, "item": info.url },
        ],
      },
    ],
  };
}

export function generatePhysicianSchema(doctor: any, slug?: string) {
  if (!doctor) return null;
  const docName = doctor.name || doctor.title;
  const canonicalUrl = slug ? `${SITE_URL}/doctors/${slug}` : `${SITE_URL}/doctors`;
  const rawImg = doctor.photoUrl || doctor.photo || doctor.image;

  return {
    "@context": "https://schema.org",
    "@graph": [
      getOrganizationNode(),
      {
        "@type": "Physician",
        "@id": `${canonicalUrl}#physician`,
        "name": docName,
        "url": canonicalUrl,
        "jobTitle": doctor.designation || doctor.role || doctor.meta || "Consultant Ayurvedic Physician",
        "medicalSpecialty": doctor.specialties || doctor.focusAreas || ["Ayurveda", "Panchakarma"],
        "description": doctor.bio || doctor.text || doctor.overview,
        ...(rawImg ? { "image": toAbsoluteUrl(rawImg) } : {}),
        "worksFor": [
          { "@id": `${SITE_URL}/#hospital-kattakada` },
          { "@id": `${SITE_URL}/#clinic-kowdiar` },
        ],
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE_URL },
          { "@type": "ListItem", "position": 2, "name": "Doctors", "item": `${SITE_URL}/doctors` },
          { "@type": "ListItem", "position": 3, "name": docName, "item": canonicalUrl },
        ],
      },
    ],
  };
}

export function generateMedicalProcedureSchema(treatment: any, slug?: string) {
  if (!treatment) return null;
  const name = treatment.title || treatment.name;
  const canonicalUrl = slug ? `${SITE_URL}/treatments/${slug}` : `${SITE_URL}/treatments`;
  const faqs = Array.isArray(treatment.faqs)
    ? treatment.faqs
        .map((f: any) => ({ question: f.question || f.q || "", answer: f.answer || f.a || "" }))
        .filter((f: any) => f.question && f.answer)
    : [];

  const graph: any[] = [
    getOrganizationNode(),
    {
      "@type": "MedicalProcedure",
      "@id": `${canonicalUrl}#procedure`,
      "name": name,
      "url": canonicalUrl,
      "description": treatment.fullDescription || treatment.shortDescription || treatment.text,
      "bodyLocation": treatment.bodyLocation || "Full Body",
      "procedureType": "NoninvasiveProcedure",
      "howPerformed":
        treatment.procedureDetails ||
        treatment.text ||
        "Administered by trained Ayurvedic therapists under physician supervision.",
      "relevantSpecialty": {
        "@type": "MedicalSpecialty",
        "name": "Ayurveda",
      },
      "provider": [
        { "@id": `${SITE_URL}/#hospital-kattakada` },
        { "@id": `${SITE_URL}/#clinic-kowdiar` },
      ],
    },
    {
      "@type": "MedicalWebPage",
      "@id": `${canonicalUrl}#webpage`,
      "url": canonicalUrl,
      "name": `${name} | ${HOSPITAL_NAP.brandName}`,
      "mainEntity": { "@id": `${canonicalUrl}#procedure` },
      "isPartOf": { "@id": `${SITE_URL}/#website` },
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE_URL },
        { "@type": "ListItem", "position": 2, "name": "Treatments", "item": `${SITE_URL}/treatments` },
        { "@type": "ListItem", "position": 3, "name": name, "item": canonicalUrl },
      ],
    },
  ];

  if (faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faq`,
      "mainEntity": faqs.map((faq: any) => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": { "@type": "Answer", "text": faq.answer },
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

export function generateMedicalConditionSchema(condition: any, slug?: string) {
  if (!condition) return null;
  const name = condition.title || condition.name;
  const canonicalUrl = slug ? `${SITE_URL}/conditions/${slug}` : `${SITE_URL}/conditions`;
  const faqs = Array.isArray(condition.faqs)
    ? condition.faqs
        .map((f: any) => ({ question: f.question || f.q || "", answer: f.answer || f.a || "" }))
        .filter((f: any) => f.question && f.answer)
    : [];

  const graph: any[] = [
    getOrganizationNode(),
    {
      "@type": "MedicalCondition",
      "@id": `${canonicalUrl}#condition`,
      "name": name,
      "url": canonicalUrl,
      "description": condition.fullDescription || condition.shortDescription || condition.text,
      "possibleTreatment": (condition.recommendedTreatments || []).map((t: any) => ({
        "@type": "MedicalProcedure",
        "name": typeof t === "string" ? t : t.title || t.name,
      })),
      "relevantSpecialty": {
        "@type": "MedicalSpecialty",
        "name": "Ayurveda",
      },
    },
    {
      "@type": "MedicalWebPage",
      "@id": `${canonicalUrl}#webpage`,
      "url": canonicalUrl,
      "name": `${name} | ${HOSPITAL_NAP.brandName}`,
      "mainEntity": { "@id": `${canonicalUrl}#condition` },
      "isPartOf": { "@id": `${SITE_URL}/#website` },
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE_URL },
        { "@type": "ListItem", "position": 2, "name": "Conditions", "item": `${SITE_URL}/conditions` },
        { "@type": "ListItem", "position": 3, "name": name, "item": canonicalUrl },
      ],
    },
  ];

  if (faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faq`,
      "mainEntity": faqs.map((faq: any) => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": { "@type": "Answer", "text": faq.answer },
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

export function generateBlogPostingSchema(post: any, slug: string) {
  if (!post) return null;
  const title = post.title || post.name || "Ayurveda Health Guide";
  const canonicalUrl = `${SITE_URL}/blogs/${slug}`;
  const authorName =
    post.authorName ||
    (typeof post.author === "object" ? post.author?.name : post.author) ||
    "Susrutha Clinical Editorial Team";
  const imageUrl = toAbsoluteUrl(post.coverImage || post.image, `${SITE_URL}/images/banner_holistic_health.jpg`);

  return {
    "@context": "https://schema.org",
    "@graph": [
      getOrganizationNode(),
      {
        "@type": "BlogPosting",
        "@id": `${canonicalUrl}#article`,
        "headline": title,
        "description": post.excerpt || post.summary || post.description || title,
        "url": canonicalUrl,
        "mainEntityOfPage": { "@type": "WebPage", "@id": canonicalUrl },
        "image": imageUrl,
        "datePublished": post.publishedAt || post.createdAt || new Date().toISOString(),
        "dateModified": post.updatedAt || post.publishedAt || post.createdAt || new Date().toISOString(),
        "author": {
          "@type": authorName.toLowerCase().includes("team") ? "Organization" : "Person",
          "name": authorName,
        },
        "publisher": { "@id": `${SITE_URL}/#organization` },
        "inLanguage": "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE_URL },
          { "@type": "ListItem", "position": 2, "name": "Blogs", "item": `${SITE_URL}/blogs` },
          { "@type": "ListItem", "position": 3, "name": title, "item": canonicalUrl },
        ],
      },
    ],
  };
}

export function generatePackageSchema(pkg: any, slug: string) {
  if (!pkg) return null;
  const name = pkg.title || pkg.name || "Ayurvedic Care Package";
  const canonicalUrl = `${SITE_URL}/packages/${slug}`;
  const priceValue = pkg.price || pkg.durationOptions?.[0]?.price;

  return {
    "@context": "https://schema.org",
    "@graph": [
      getOrganizationNode(),
      {
        "@type": "Service",
        "@id": `${canonicalUrl}#service`,
        "name": name,
        "url": canonicalUrl,
        "serviceType": "Ayurvedic Panchakarma & Wellness Care Package",
        "description": pkg.shortDescription || pkg.overview || pkg.description || pkg.subtitle || name,
        "image": toAbsoluteUrl(pkg.image || pkg.coverImage, `${SITE_URL}/images/treatment-panchakarma.webp`),
        "provider": [
          { "@id": `${SITE_URL}/#hospital-kattakada` },
          { "@id": `${SITE_URL}/#clinic-kowdiar` },
        ],
        "areaServed": AREA_SERVED_HIERARCHY,
        ...(priceValue
          ? {
              "offers": {
                "@type": "Offer",
                "price": Number(priceValue),
                "priceCurrency": "INR",
                "availability": "https://schema.org/InStock",
                "url": canonicalUrl,
              },
            }
          : {}),
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE_URL },
          { "@type": "ListItem", "position": 2, "name": "Packages", "item": `${SITE_URL}/packages` },
          { "@type": "ListItem", "position": 3, "name": name, "item": canonicalUrl },
        ],
      },
    ],
  };
}

export function generateFAQPageSchema(faqs: any[]) {
  if (!faqs || !Array.isArray(faqs) || faqs.length === 0) return null;
  const cleanFaqs = faqs
    .map((faq) => ({
      question: faq.question || faq.q || faq.title || "",
      answer: faq.answer || faq.a || faq.text || "",
    }))
    .filter((f) => f.question && f.answer);

  if (cleanFaqs.length === 0) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": cleanFaqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  };
}
