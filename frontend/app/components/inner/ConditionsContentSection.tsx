"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { getPublicConditions, getImageDisplayUrl } from "@/app/services/api";

const PAGE_SIZE = 8;

const CONDITION_FALLBACK_IMAGES: Record<string, string> = {
  psoriasis: "/images/treatment-herbal-medicine.webp",
  eczema: "/images/treatment-herbal-medicine.webp",
  arthritis: "/images/treatment-panchakarma.webp",
  rheumatoid: "/images/treatment-panchakarma.webp",
  pcos: "/images/treatment-sirodhara.webp",
  infertility: "/images/treatment-sirodhara.webp",
  stroke: "/images/banner_calm_retreat.jpg",
  paralysis: "/images/banner_calm_retreat.jpg",
  sciatica: "/images/treatment-panchakarma.webp",
  spondylosis: "/images/treatment-sirodhara.webp",
  spine: "/images/treatment-sirodhara.webp",
  default: "/images/treatment-panchakarma.webp",
};

function resolveConditionImage(c: any): string {
  if (c.image || c.coverImage || c.photo || c.photoUrl) {
    const url = getImageDisplayUrl(c.image || c.coverImage || c.photo || c.photoUrl);
    if (url) return url;
  }
  const searchKey = `${c.slug || ""} ${c.name || ""} ${c.title || ""} ${c.category || ""}`.toLowerCase();
  for (const key of Object.keys(CONDITION_FALLBACK_IMAGES)) {
    if (searchKey.includes(key)) return CONDITION_FALLBACK_IMAGES[key];
  }
  return CONDITION_FALLBACK_IMAGES.default;
}

const pathways = [
  "Detailed physician consultation",
  "Ayurvedic diagnosis and treatment planning",
  "Therapies, medicine, diet and lifestyle support",
  "Follow-up reviews for lasting recovery",
];

function LeafMark() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false" style={{ color: "#ffffff", stroke: "#ffffff" }}>
      <path d="M32 52C20 42 18 28 32 9c14 19 12 33 0 43Z" />
      <path d="M31 52C17 49 9 39 8 24c15 2 24 12 23 28Z" />
      <path d="M33 52c14-3 22-13 23-28-15 2-24 12-23 28Z" />
      <path d="M32 52C21 53 13 48 6 38c13-3 22 2 26 14Z" />
      <path d="M32 52c11 1 19-4 26-14-13-3-22 2-26 14Z" />
    </svg>
  );
}

function mapConditionCardItem(c: any) {
  return {
    title: c.name || c.title,
    text: c.shortDescription || c.description || c.summary || c.text || "Physician-guided Ayurvedic care and recovery.",
    href: `/conditions/${c.slug || c._id || c.id}`,
    category: c.category || "",
    image: resolveConditionImage(c),
  };
}

type ConditionsContentSectionProps = {
  initialConditions?: any[];
  initialHasMore?: boolean;
};

export function ConditionsContentSection({
  initialConditions,
  initialHasMore,
}: ConditionsContentSectionProps = {}) {
  const hasSsr = Array.isArray(initialConditions) && initialConditions.length > 0;
  const [conditionsList, setConditionsList] = useState<any[]>(() =>
    hasSsr ? initialConditions!.map(mapConditionCardItem) : []
  );
  const [page, setPage] = useState<number>(1);
  const [hasMore, setHasMore] = useState<boolean>(hasSsr ? Boolean(initialHasMore) : true);
  const [loading, setLoading] = useState<boolean>(!hasSsr);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);

  const fetchConditionsBatch = async (targetPage: number, append: boolean = false) => {
    try {
      if (targetPage === 1) setLoading(true);
      else setLoadingMore(true);

      const res = await getPublicConditions({ page: targetPage, limit: PAGE_SIZE });
      const rawData = Array.isArray(res) ? res : res.items || [];
      const pagination = (res as any).pagination || {};

      const normalized = rawData.map(mapConditionCardItem);

      if (append) {
        setConditionsList((prev) => [...prev, ...normalized]);
      } else {
        setConditionsList(normalized);
      }

      setHasMore(pagination.hasMore ?? normalized.length === PAGE_SIZE);
    } catch (err) {
      console.error("Failed to load backend conditions:", err);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    if (hasSsr) return;
    fetchConditionsBatch(1, false);
  }, [hasSsr]);

  const handleLoadMore = () => {
    if (loadingMore || !hasMore) return;
    const nextPage = page + 1;
    setPage(nextPage);
    fetchConditionsBatch(nextPage, true);
  };

  return (
    <>
      <section className="conditions-content" aria-labelledby="condition-pathways-title">
        <div className="conditions-section-head">
          <span>Condition Pathways</span>
          <h2 id="condition-pathways-title">Choose the concern that best matches your health journey</h2>
          <p>
            Each pathway begins with consultation and is guided by constitution, diagnosis, age, strength, and recovery
            goals.
          </p>
        </div>

        {loading ? (
          <div className="conditions-card-grid">
            {Array.from({ length: PAGE_SIZE }).map((_, idx) => (
              <div className="condition-card shimmer-card" key={idx} style={{ height: "320px", background: "linear-gradient(90deg, #f0ede6 25%, #f8f6f0 50%, #f0ede6 75%)", borderRadius: "20px" }} />
            ))}
          </div>
        ) : (
          <>
            <div className="conditions-card-grid">
              {conditionsList.map((condition: any, index: number) => {
                return (
                  <Link
                    className="condition-card condition-card-img-mode"
                    href={condition.href}
                    key={`${condition.title}-${index}`}
                  >
                    <div className="condition-card-img-wrap">
                      <Image
                        src={condition.image}
                        alt={condition.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 360px"
                        className="condition-card-img"
                      />
                      <div className="condition-card-img-overlay" />
                    </div>

                    <div className="condition-card-inner-content">
                      {condition.category ? <span className="condition-card-eyebrow">{condition.category}</span> : null}
                      <h3 className="condition-card-heading">{condition.title}</h3>
                      <p className="condition-card-copy">{condition.text}</p>
                    </div>

                    <i aria-hidden="true">&rarr;</i>
                  </Link>
                );
              })}
            </div>

            {hasMore && (
              <div style={{ marginTop: "40px", textAlign: "center" }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleLoadMore}
                  disabled={loadingMore}
                  style={{
                    padding: "14px 36px",
                    borderRadius: "9999px",
                    background: "linear-gradient(135deg, #9a6528 0%, #c4922a 100%)",
                    color: "#ffffff",
                    fontWeight: 700,
                    fontSize: "14px",
                    border: "none",
                    cursor: "pointer",
                    boxShadow: "0 6px 20px rgba(154, 101, 40, 0.25)",
                  }}
                >
                  {loadingMore ? "Loading More Conditions…" : "Load More Condition Pathways ↓"}
                </button>
              </div>
            )}
          </>
        )}
      </section>

      <section className="conditions-care-band" aria-labelledby="conditions-care-title">
        <div>
          <span>How Care Works</span>
          <h2 id="conditions-care-title">Root-cause care guided by experienced physicians</h2>
        </div>
        <div className="conditions-pathway-list">
          {pathways.map((item) => (
            <article key={item}>
              <LeafMark />
              <p>{item}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
