"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { Globe, ChevronUp, FileText, MapPin, Phone, Mail } from "lucide-react";
import { getPublicBranches, getPublicSettings } from "@/app/services/api";

function formatExternalUrl(url?: string, fallback = "#"): string {
  if (!url || typeof url !== "string" || !url.trim()) return fallback;
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}


const navSections = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about-us" },
      { label: "Our Doctors", href: "/doctors" },
      { label: "Affiliations", href: "/affiliations" },
      { label: "Ayurveda Retreat", href: "/ayurveda-village" },
      { label: "Facilities", href: "/facilities" },
      { label: "Blogs & Articles", href: "/blogs" },
    ],
  },
  {
    title: "Treatments",
    links: [
      { label: "All Treatments", href: "/treatments" },
      { label: "Conditions We Treat", href: "/conditions" },
      { label: "Wellness Packages", href: "/packages" },
      { label: "International Patients", href: "/international-patients" },
      { label: "Book Appointment", href: "/appointment" },
    ],
  },
  {
    title: "Our Locations",
    links: [
      { label: "Kattakada Main Hospital", href: "/branches/kattakada" },
      { label: "Kowdiar City Clinic", href: "/branches/kowdiar" },
      { label: "Ayurveda Retreat", href: "/ayurveda-village" },
      { label: "Departments", href: "/departments" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Disclaimer", href: "/terms" },
      { label: "Contact Us", href: "/contact-us" },
    ],
  },
];

export function Footer() {
  const [mainBranchInfo, setMainBranchInfo] = useState<{
    name: string;
    street: string;
    city: string;
    pincode: string;
    phone: string;
    mobile: string;
  }>({
    name: "Kattakada Main Branch",
    street: "Vaidya Ratnam K.S. & V.S. Campus, Opposite Christian College, Kattakada-Killi Main Road",
    city: "Kattakada, Thiruvananthapuram",
    pincode: "695572",
    phone: "0471-2291027",
    mobile: "+91 96566 56736",
  });

  const [contactEmail, setContactEmail] = useState<string>("susruthaayurveda@gmail.com");
  const [socialLinks, setSocialLinks] = useState<{
    facebook: string;
    youtube: string;
    instagram: string;
    website: string;
  }>({
    facebook: "https://www.facebook.com/susruthaayurvedatvm",
    youtube: "https://www.youtube.com/@susruthaayurveda2026",
    instagram: "https://www.instagram.com/susruthaayurvedatvm/",
    website: "https://susruthaayurveda.com",
  });

  useEffect(() => {
    async function loadFooterData() {
      try {
        const [branches, settings] = await Promise.all([
          getPublicBranches(),
          getPublicSettings(),
        ]);

        if (Array.isArray(branches) && branches.length > 0) {
          const main = branches.find(
            (b: any) => b.isMainBranch === true || b.code === "KTK" || (b.type && b.type.includes("INPATIENT"))
          ) || branches[0];

          if (main) {
            setMainBranchInfo({
              name: main.name || "Kattakada Main Branch",
              street: typeof main.address === "object" ? main.address.street || "" : main.address || "",
              city: typeof main.address === "object" ? main.address.city || "" : "Thiruvananthapuram",
              pincode: typeof main.address === "object" ? main.address.pincode || "695572" : "695572",
              phone: main.contact?.phone?.[0] || "0471-2291027",
              mobile: main.contact?.phone?.[1] || main.contact?.emergencyPhone || "+91 96566 56736",
            });
          }
        }

        if (settings && typeof settings === "object") {
          const general = settings.GENERAL || settings.GENERAL_SETTINGS || {};
          const emailVal = general.email || general.mainEmail;
          if (emailVal) {
            setContactEmail(emailVal);
          }
          const social = settings.SOCIAL || {};
          setSocialLinks({
            facebook: "https://www.facebook.com/susruthaayurvedatvm",
            youtube: "https://www.youtube.com/@susruthaayurveda2026",
            instagram: formatExternalUrl(social.instagram, "https://www.instagram.com/susruthaayurvedatvm/"),
            website: formatExternalUrl(social.website, "https://susruthaayurveda.com"),
          });
        }
      } catch (err) {
        console.error("Failed to fetch footer data:", err);
      }
    }
    loadFooterData();
  }, []);

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="luxury-dark-footer" role="contentinfo">
      <div className="luxury-footer-container">
        {/* Main Multi-Column Top Section */}
        <div className="luxury-footer-grid">
          {/* Column 1: Contact & ONLY Main Branch Address */}
          <div className="luxury-footer-col-contact">
            <div className="luxury-footer-logo-wrap">
              <Image
                src="/images/susrutha-logo.webp"
                alt="Susrutha Ayurveda Logo"
                width={210}
                height={64}
                style={{ width: "auto", height: "46px", objectFit: "contain" }}
              />
            </div>

            {/* Main & Kowdiar Branch Location Info */}
            <div className="luxury-footer-location-info">
              <p className="luxury-footer-branch-name">
                {mainBranchInfo.name && mainBranchInfo.name.toLowerCase().includes("susrutha")
                  ? "Kattakada Hospital & Kowdiar Clinic"
                  : mainBranchInfo.name}
              </p>

              <div className="luxury-footer-address-row">
                <MapPin size={16} strokeWidth={1.8} className="luxury-footer-icon" />
                <p className="luxury-footer-address-text">
                  Kattakada Campus: Opp. Christian College, Trivandrum – 695572<br />
                  Kowdiar Clinic: Urban Heights, Opp. Income Tax Office – 695003
                </p>
              </div>

              <div className="luxury-footer-contact-lines">
                <div className="luxury-footer-contact-row">
                  <Phone size={15} strokeWidth={1.8} className="luxury-footer-icon" />
                  <div className="luxury-footer-contact-links">
                    <a href={`tel:${mainBranchInfo.phone.replaceAll(" ", "")}`}>Kattakada: {mainBranchInfo.phone}</a>
                    <span className="sep">•</span>
                    <a href={`tel:${mainBranchInfo.mobile.replaceAll(" ", "")}`}>{mainBranchInfo.mobile}</a>
                    <span className="sep">•</span>
                    <a href="tel:+918075433728">Kowdiar: +91 80754 33728</a>
                  </div>
                </div>

                <div className="luxury-footer-contact-row">
                  <Mail size={15} strokeWidth={1.8} className="luxury-footer-icon" />
                  <a href={`mailto:${contactEmail}`} className="luxury-footer-email-link">{contactEmail}</a>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Links Columns */}
          <div className="luxury-footer-nav-group">
            {navSections.map((sec) => (
              <nav className="luxury-footer-col-nav" key={sec.title} aria-label={sec.title}>
                <span className="luxury-footer-nav-heading">{sec.title}</span>
                {sec.links.map((link) => (
                  <Link
                    href={link.href}
                    key={link.label}
                    onClick={() => {
                      if (typeof window !== "undefined") {
                        if (link.href.startsWith("/branches#")) {
                          const hash = link.href.split("#")[1];
                          if (window.location.pathname === "/branches") {
                            const el = document.getElementById(hash);
                            if (el) {
                              el.scrollIntoView({ behavior: "smooth", block: "start" });
                            }
                          }
                        } else if (window.location.pathname === link.href) {
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }
                      }
                    }}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            ))}
          </div>

          {/* Grand Statement */}
          <div className="luxury-footer-col-statement">
            <p className="luxury-footer-heading">
              WE RESTORE BALANCE
              <br />
              &amp; INNER HARMONY
            </p>
            <p className="luxury-footer-desc">
              Relax your body and mind with authentic Ayurvedic therapies and classical healing designed to release stress, restore energy, and enhance overall well-being in a calm, soothing atmosphere.
            </p>
            <div className="luxury-footer-brochure-wrap">
              <a
                href="/images/susrutha-ayurveda-brochure.pdf"
                download="Susrutha-Ayurveda-Brochure.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="luxury-footer-brochure-btn"
                aria-label="Download Susrutha Ayurveda Brochure PDF"
              >
                <FileText size={16} strokeWidth={2} />
                <span>Hospital Brochure</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Social Icons & Copyright & Back to top */}
        <div className="luxury-footer-bottom">
          <div className="luxury-footer-socials" aria-label="Social media links">
            <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a href={socialLinks.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                <polygon points="10 15 15 12 10 9" />
              </svg>
            </a>
            <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a href={socialLinks.website} target="_blank" rel="noopener noreferrer" aria-label="Website">
              <Globe size={18} strokeWidth={1.75} />
            </a>
          </div>

          <div className="luxury-footer-bottom-right">
            <span className="luxury-footer-copyright">
              &copy; {new Date().getFullYear()} Susrutha Ayurveda Hospital. All Rights Reserved.
            </span>

            <button
              type="button"
              className="luxury-footer-top-btn"
              onClick={scrollToTop}
              aria-label="Back to top"
            >
              <ChevronUp size={18} strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
