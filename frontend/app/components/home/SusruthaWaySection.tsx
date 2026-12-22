"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface TextCard {
  type: "text";
  title: string;
  desc: string;
  linkText: string;
  href: string;
}

interface ImageCard {
  type: "image";
  src: string;
  alt: string;
}

type GridCard = TextCard | ImageCard;

export function SusruthaWaySection() {
  const cards: GridCard[] = [
    // Row 1
    {
      type: "text",
      title: "MASSAGE OPTIONS",
      desc: "Relax in comfort with our skilled team for your total wellness needs.",
      linkText: "EXPLORE THERAPIES",
      href: "/treatments",
    },
    {
      type: "image",
      src: "/images/susrutha-treatment-droni.webp",
      alt: "Traditional wooden Ayurvedic droni treatment table with brass oil vessels",
    },
    {
      type: "text",
      title: "WELLNESS ESSENTIALS",
      desc: "Calming treatments inspired by nature, designed to relax the body.",
      linkText: "VIEW CLINICAL CARE",
      href: "/treatments",
    },
    {
      type: "image",
      src: "/images/susrutha-floral-uruli.webp",
      alt: "Brass uruli with fresh flowers at Susrutha Ayurveda",
    },
    // Row 2
    {
      type: "image",
      src: "/images/susrutha-herbal-medicines.webp",
      alt: "Authentic Susrutha classical Ayurvedic herbal formulations",
    },
    {
      type: "text",
      title: "EXPERT HOLISTIC FACIALS",
      desc: "Glow with a custom facial using natural care and gentle touch.",
      linkText: "EXPLORE SKIN CARE",
      href: "/treatments",
    },
    {
      type: "image",
      src: "/images/susrutha-cottage-suite.webp",
      alt: "Deluxe cottage suite for residential Ayurvedic wellness packages",
    },
    {
      type: "text",
      title: "WELLNESS PROGRAM PLANS",
      desc: "Enjoy tailored wellness plans for your body and spirit goals.",
      linkText: "VIEW CARE PACKAGES",
      href: "/packages",
    },
  ];

  return (
    <section className="susrutha-way-section" aria-labelledby="susrutha-way-heading">
      <div className="susrutha-way-container">
        {/* Section Title Header */}
        <div className="susrutha-way-header">
          <span className="susrutha-way-eyebrow">The Susrutha Way</span>
          <h2 id="susrutha-way-heading">Crafting an Ecosystem of Total Wellness</h2>
        </div>

        <div className="susrutha-way-checkerboard-grid">
          {cards.map((card, index) => {
            if (card.type === "text") {
              return (
                <div className="susrutha-way-card susrutha-way-card-text" key={card.title}>
                  <div className="susrutha-way-card-content">
                    <h3 className="susrutha-way-card-title">{card.title}</h3>
                    <p className="susrutha-way-card-desc">{card.desc}</p>
                    <Link href={card.href} className="susrutha-way-card-link">
                      {card.linkText}
                    </Link>
                  </div>
                </div>
              );
            }

            return (
              <div className="susrutha-way-card susrutha-way-card-image" key={`img-${index}`}>
                <Image
                  src={card.src}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="susrutha-way-img"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
