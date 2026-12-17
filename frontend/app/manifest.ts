import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Susrutha Ayurveda Hospital & Panchakarma Clinic",
    short_name: "Susrutha Ayurveda",
    description:
      "Authentic Kerala Ayurveda Hospital in Kattakada and Executive Daycare Clinic in Kowdiar, Thiruvananthapuram. Classical Panchakarma, spine care, and rehabilitation.",
    start_url: "/",
    display: "standalone",
    background_color: "#fff7f0",
    theme_color: "#b57a25",
    lang: "en-IN",
    icons: [
      {
        src: "/images/favicon.webp",
        sizes: "192x192",
        type: "image/webp",
      },
      {
        src: "/images/favicon.webp",
        sizes: "512x512",
        type: "image/webp",
      },
    ],
  };
}
