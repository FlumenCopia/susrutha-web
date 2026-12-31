import Image from "next/image";
import { AyurVillageIcon } from "./AyurVillageIcon";

const ayurVillageIdealFor = [
  { icon: "lotus", title: "Long-term Panchakarma Detox Patients", image: "/images/treatment-panchakarma.webp" },
  { icon: "leaf", title: "Post-illness Convalescence & Rejuvenation", image: "/images/susrutha-gramam-greenery.webp" },
  { icon: "lotus", title: "Stress Recovery & Mindful Relaxation", image: "/images/about-purpose-mission-bowl.webp" },
];

export function AyurVillageIdealFor() {
  return (
    <section className="ayur-village-ideal">
      <Image
        src="/images/susrutha-campus-dusk.webp"
        alt="Ayurvedic therapy vessels and serene retreat"
        fill
        sizes="100vw"
        style={{ objectFit: "cover" }}
      />
      <div>
        <h2 className="ayur-village-ideal-title" style={{ color: "#ffffff", textShadow: "0 3px 16px rgba(0, 0, 0, 0.85)" }}>
          Who thrives at <em style={{ color: "#e5be75", textShadow: "0 2px 10px rgba(0, 0, 0, 0.8)" }}>Susrutha Ayurveda Retreat</em>
        </h2>
      </div>
      <div className="ayur-village-ideal-grid">
        {ayurVillageIdealFor.map((item) => (
          <article key={item.title}>
            <div className="ayur-village-thumb-icon">
              <Image
                src={item.image}
                alt={item.title}
                width={52}
                height={52}
                style={{ objectFit: "cover", width: "100%", height: "100%", borderRadius: "50%" }}
              />
            </div>
            <h3 className="ayur-village-ideal-item-title" style={{ color: "#ffffff", textShadow: "0 2px 8px rgba(0, 0, 0, 0.85)" }}>
              {item.title}
            </h3>
          </article>
        ))}
      </div>
    </section>
  );
}
