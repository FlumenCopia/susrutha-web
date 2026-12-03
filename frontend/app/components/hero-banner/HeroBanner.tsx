"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import "./hero-banner.css";

interface HeroBannerProps {
  giantTitle?: string;
  subtitle?: string;
  buttonText?: string;
  buttonLink?: string;
  imageSrc?: string;
  videoSrc?: string;
}

export function HeroBanner({
  giantTitle = "Susrutha Ayurveda",
  subtitle = "Authentic Kerala Ayurveda Hospital & Panchakarma Clinic in Kowdiar and Kattakada, Thiruvananthapuram. Physician-led Panchakarma, spine & disc bulge care, joint therapy, and stroke rehabilitation.",
  buttonText = "BOOK AN APPOINTMENT",
  buttonLink = "/appointment",
  imageSrc = "/images/hero-courtyard-ayurveda-v2.webp",
  videoSrc = "/bannervideo.mp4",
}: HeroBannerProps) {
  const [fallbackImg, setFallbackImg] = useState(imageSrc);
  const [videoError, setVideoError] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;
      videoRef.current
        .play()
        .then(() => {
          setVideoPlaying(true);
        })
        .catch(() => {
          // Poster fallback remains visible if autoplay is blocked
        });
    }
  }, []);

  return (
    <section className="hero-banner-root ayora-hero-root">
      <div className="ayora-hero-card">
        {/* Background Media */}
        <div className="ayora-hero-media">
          <Image
            src={fallbackImg}
            alt="Susrutha Ayurveda Hospital & Panchakarma Clinic in Kowdiar and Kattakada, Thiruvananthapuram"
            fill
            priority
            sizes="100vw"
            className={`ayora-hero-img ${videoPlaying ? "fade-out" : "active"}`}
            style={{ objectFit: "cover" }}
            onError={() => setFallbackImg("/images/about-susrutha-wellness.webp")}
          />
          {videoSrc && !videoError && (
            <video
              ref={videoRef}
              src={videoSrc}
              className="ayora-hero-video"
              autoPlay
              loop
              muted
              playsInline
              preload="none"
              poster={fallbackImg}
              onPlay={() => setVideoPlaying(true)}
              onLoadedData={() => {
                setVideoPlaying(true);
                videoRef.current?.play().catch(() => {});
              }}
              onError={() => setVideoError(true)}
            >
              <source src={videoSrc} type="video/mp4" />
            </video>
          )}
        </div>

        {/* Soft Transparent Dark Gradient Overlay */}
        <div className="ayora-hero-overlay" />

        {/* Hero Main Content */}
        <div className="ayora-hero-content">
          {/* Tagline Subtitle Box */}
          <div className="ayora-hero-subtitle-box">
            <p className="ayora-hero-subtitle">{subtitle}</p>
          </div>

          {/* Bottom Giant Serif Title */}
          <div className="ayora-hero-title-box">
            <h1 className="ayora-hero-giant-title">
              {giantTitle}
              <span className="sr-only">
                {" "}
                &mdash; Best Ayurvedic Hospital &amp; Panchakarma Clinic in Kowdiar, Thiruvananthapuram, Kerala
              </span>
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
}
