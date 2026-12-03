import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "../components/common/SiteShell";
import { completeSitemap, desktopNavigation, footerNavigation } from "../data/architecture";
import { buildRouteMetadata } from "../lib/seo";

export const metadata: Metadata = buildRouteMetadata({
  title: "Website Directory & Sitemap | Susrutha Ayurveda",
  description:
    "Browse all pages across Susrutha Ayurveda Hospital Kattakada and Kowdiar Clinic: treatments, conditions, specialist doctors, care packages, and appointment booking.",
  path: "/sitemap",
  noindex: true,
});

export default function SitemapPage() {
  return (
    <SiteShell>
      <section className="inner-hero">
        <nav className="inner-breadcrumb" aria-label="Breadcrumb">
          <span><Link href="/">Home</Link></span>
          <span><i aria-hidden="true">/</i><Link href="/sitemap">Sitemap</Link></span>
        </nav>
        <span className="eyebrow">Hospital Directory</span>
        <h1>Website Sitemap</h1>
        <p>Quick navigation directory for Susrutha Ayurveda Hospital &amp; Kowdiar Clinic pages, treatments, and clinical services.</p>
      </section>

      <section className="inner-section">
        <div className="inner-section-heading">
          <span className="eyebrow">1</span>
          <h2>Hospital &amp; Clinic Pages</h2>
        </div>
        <ul className="sitemap-tree">
          {completeSitemap.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
              {item.children ? (
                <ul>
                  {item.children.map((child) => (
                    <li key={child.href}><Link href={child.href}>{child.label}</Link></li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>
      </section>

      <section className="inner-section inner-split">
        <div className="inner-section-heading">
          <span className="eyebrow">2</span>
          <h2>Navigation Links</h2>
          <p>Main patient navigation categories across treatments, conditions, doctors, and hospital branches.</p>
        </div>
        <ul className="architecture-list">
          {desktopNavigation.map((item) => (
            <li key={item.label}>{item.label}{item.children ? `: ${item.children.map((child) => child.label).join(", ")}` : ""}</li>
          ))}
          {footerNavigation.map((column) => (
            <li key={column.title}>{column.title}: {column.links.map((link) => link.label).join(", ")}</li>
          ))}
        </ul>
      </section>
    </SiteShell>
  );
}
