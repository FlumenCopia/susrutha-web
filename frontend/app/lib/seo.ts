import type { Metadata } from "next";

export const SITE_URL = "https://susruthaayurveda.com";
export const SITE_NAME = "Susrutha Ayurveda";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/susrutha-hero-campus.webp`;

export const HOSPITAL_NAP = {
  brandName: "Susrutha Ayurveda",
  legalName: "Susrutha Institute of Ayurvedic Sciences & Panchakarma Hospital",
  email: "susruthaayurveda@gmail.com",
  kattakada: {
    name: "Susrutha Institute of Ayurvedic Sciences & Panchakarma Hospital — Kattakada",
    shortName: "Kattakada Main Hospital Campus",
    streetAddress: "Opposite Christian College, Kattakada-Killi Main Road",
    locality: "Kattakada, Thiruvananthapuram",
    region: "Kerala",
    postalCode: "695572",
    country: "IN",
    landline: "0471-2291027",
    mobile: "+91 96566 56736",
    hours: "24x7 Inpatient Care | OPD: 09:00 AM - 07:00 PM",
    latitude: 8.5085,
    longitude: 77.0805,
    url: `${SITE_URL}/branches/kattakada`,
    mapsUrl: "https://maps.google.com/?q=Susrutha+Institute+of+Ayurvedic+Sciences+and+Panchakarma+Hospital+Kattakada",
  },
  kowdiar: {
    name: "Susrutha Ayurvedic Clinic & Daycare Panchakarma Centre — Kowdiar",
    shortName: "Kowdiar City OP Clinic",
    streetAddress: "Ground Floor, Urban Heights, Opposite Income Tax Office, Pipelane Road",
    locality: "Kowdiar, Thiruvananthapuram",
    region: "Kerala",
    postalCode: "695003",
    country: "IN",
    mobile: "+91 80754 33728",
    hours: "09:00 AM - 07:00 PM (Monday - Sunday)",
    latitude: 8.5241,
    longitude: 76.9632,
    url: `${SITE_URL}/branches/kowdiar`,
    mapsUrl: "https://maps.google.com/?q=Susrutha+Panchakarma+Hospital+OP+Outlet+Kowdiar",
  },
};

type BranchAddressLike = {
  street?: string;
  city?: string;
  state?: string;
  pincode?: string;
};

type BranchMapsLike = {
  name?: string;
  code?: string;
  mapsUrl?: string;
  address?: string | BranchAddressLike | null;
};

export function resolveBranchMapsUrl(branch?: BranchMapsLike | null, fallbackUrl?: string): string {
  const rawUrl = typeof branch?.mapsUrl === "string" ? branch.mapsUrl.trim() : "";
  if (rawUrl) {
    return /^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`;
  }

  const code = String(branch?.code || "").trim().toUpperCase();
  const nameLower = String(branch?.name || "").toLowerCase();
  if (code === "KDR" || code === "KWR" || nameLower.includes("kowdiar")) {
    return fallbackUrl || HOSPITAL_NAP.kowdiar.mapsUrl;
  }
  if (code === "KTK") {
    return fallbackUrl || HOSPITAL_NAP.kattakada.mapsUrl;
  }

  const addrParts: string[] = [];
  if (branch?.name && branch.name.trim()) {
    addrParts.push(branch.name.trim());
  }
  if (typeof branch?.address === "string" && branch.address.trim()) {
    addrParts.push(branch.address.trim());
  } else if (branch?.address && typeof branch.address === "object") {
    const { street, city, state, pincode } = branch.address;
    [street, city, state, pincode].forEach((part) => {
      if (typeof part === "string" && part.trim()) {
        addrParts.push(part.trim());
      }
    });
  }

  if (addrParts.length > 0) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addrParts.join(", "))}`;
  }

  return fallbackUrl || "";
}

export function resolveBranchRedirectUrl(
  branch?: { redirectUrl?: string | null } | null,
  fallbackHref = ""
): string {
  const raw = typeof branch?.redirectUrl === "string" ? branch.redirectUrl.trim() : "";
  if (raw && ((raw.startsWith("/") && !raw.startsWith("//")) || /^https?:\/\//i.test(raw))) {
    return raw;
  }
  return fallbackHref;
}

export const KOWDIAR_TIER1_LOCALITIES = [
  "Kowdiar",
  "Kuravankonam",
  "Ambalamukku",
  "Peroorkada",
  "Vazhuthacaud",
  "Sasthamangalam",
  "Vellayambalam",
  "Pattom",
  "Kesavadasapuram",
  "Maruthankuzhy",
  "Ulloor",
  "Kumarapuram",
  "Medical College",
  "Kazhakootam",
  "Technopark",
  "Kovalam",
  "Neyyattinkara",
  "Nedumangad",
  "Attingal",
  "Varkala",
];

export function toAbsoluteUrl(pathOrUrl?: string | null, fallback = DEFAULT_OG_IMAGE): string {
  if (!pathOrUrl || typeof pathOrUrl !== "string" || !pathOrUrl.trim()) {
    return fallback;
  }
  const trimmed = pathOrUrl.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `${SITE_URL}${trimmed.startsWith("/") ? "" : "/"}${trimmed}`;
}

type BuildMetadataInput = {
  title: string;
  description: string;
  path?: string;
  canonical?: string;
  keywords?: string[];
  image?: string | null;
  imageAlt?: string;
  type?: "website" | "article";
  noindex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
};

export function buildRouteMetadata({
  title,
  description,
  path = "/",
  canonical,
  keywords,
  image,
  imageAlt,
  type = "website",
  noindex = false,
  publishedTime,
  modifiedTime,
}: BuildMetadataInput): Metadata {
  const cleanPath = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = canonical || `${SITE_URL}${cleanPath}`;
  const ogImage = toAbsoluteUrl(image, DEFAULT_OG_IMAGE);
  const safeDescription = description.slice(0, 160);
  const resolvedTitle: Metadata["title"] = /susrutha/i.test(title) ? { absolute: title } : title;

  return {
    title: resolvedTitle,
    description: safeDescription,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noindex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    openGraph: {
      title,
      description: safeDescription,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: "en_IN",
      type,
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && modifiedTime ? { modifiedTime } : {}),
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: imageAlt || title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: safeDescription,
      images: [ogImage],
    },
  };
}
