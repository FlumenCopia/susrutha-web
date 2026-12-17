"use client";

import Link from "next/link";
import { useEffect } from "react";
import { SiteShell } from "./components/common/SiteShell";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application runtime error:", error);
  }, [error]);

  return (
    <SiteShell>
      <section className="inner-hero">
        <span className="eyebrow">Temporary Service Notice</span>
        <h1>Something Went Wrong</h1>
        <p>
          We encountered a temporary interruption loading this page. You can retry immediately or return to our homepage.
        </p>
        <div className="hero-actions" style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
          <button type="button" className="btn btn-primary" onClick={() => reset()}>
            Try Again
          </button>
          <Link className="btn btn-secondary" href="/">
            Back to Home
          </Link>
          <Link className="btn btn-secondary" href="/contact-us">
            Contact Care Desk
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
