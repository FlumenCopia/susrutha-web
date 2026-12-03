import React from "react";

type JsonLdProps = {
  data: Record<string, any> | Array<Record<string, any>> | null | undefined;
};

export function JsonLd({ data }: JsonLdProps) {
  if (!data) return null;

  // Safely escape '<' to prevent inline script breakout
  const json = JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
