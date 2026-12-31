import Image from "next/image";
import { AyurVillageIcon } from "./AyurVillageIcon";

const ayurVillageExperienceCards = [
  { icon: "lotus", title: "Private Treatment Suites", text: "Traditional wooden droni and herbal steam facilities.", image: "/images/opt_panchakarma.jpg" },
  { icon: "leaf", title: "Organic Sattvic Meals", text: "Freshly prepared meals matched to your body constitution.", image: "/images/about-hero-ayurveda-still-life.webp" },
];

const experienceImageSizes = "(max-width: 900px) 100vw, 46vw";

export function AyurVillageExperience() {
  return (
    <section className="ayur-village-experience">
      <div className="ayur-village-video-card">
        <Image
          src="/images/susrutha-cottage-verandah.webp"
          alt="Susrutha Ayurveda Retreat garden path and traditional cottage"
          fill
          sizes={experienceImageSizes}
        />
        <strong>Experience Susrutha Ayurveda Retreat</strong>
      </div>

      <div className="ayur-village-experience-copy">
        <h2>An experience of privacy, not performance</h2>
        <p>
          Located at Jyothirmadom, Mulayamcode, Kattakada PO., Pin 695572. Four traditional Kerala cottages with private
          treatment rooms — a quiet healing retreat for rejuvenation programmes, international guests, and those seeking
          privacy beyond the hospital ward.
        </p>
        <div className="ayur-village-feature-grid">
          {ayurVillageExperienceCards.map((card) => (
            <article key={card.title}>
              <div className="ayur-village-thumb-icon">
                <Image
                  src={card.image}
                  alt={card.title}
                  width={48}
                  height={48}
                  style={{ objectFit: "cover", width: "100%", height: "100%", borderRadius: "50%" }}
                />
              </div>
              <h3>{card.title}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
