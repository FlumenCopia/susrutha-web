"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar, User, CheckCircle2, ChevronRight, Share2, Bookmark } from "lucide-react";
import { getImageDisplayUrl } from "@/app/services/api";

type BlogDetailPageViewProps = {
  post: any;
  slug: string;
};

const INLINE_TOKEN_REGEX =
  /!\[([^\]]*)\]\(([^)\n]+?)(?:\s+"[^"]*")?\)|\[([^\]]+)\]\(([^)\n]+?)(?:\s+"[^"]*")?\)|\*\*\*((?:(?!\*\*\*).)+?)\*\*\*|\*\*((?:(?!\*\*).)+?)\*\*|__((?:(?!__).)+?)__|\*([^*\s\n](?:[^*\n]*?[^*\s\n])?)\*|\b_([^_\s\n](?:[^_\n]*?[^_\s\n])?)_\b|`([^`\n]+)`/g;

const HEADING_REGEX = /^\s*(#{1,6})\s+(.+?)\s*#*$/;
const HR_REGEX = /^\s*(?:---+|___+|\*\*\*+)\s*$/;
const STANDALONE_IMAGE_REGEX = /^\s*!\[([^\]]*)\]\(([^)\n]+?)(?:\s+"[^"]*")?\)\s*$/;
const BLOCKQUOTE_REGEX = /^\s*>\s?(.*)$/;
const UNORDERED_LIST_REGEX = /^\s*[-*•]\s+(.+)$/;
const ORDERED_LIST_REGEX = /^\s*\d+[.)]\s+(.+)$/;

function isSafeLinkUrl(rawUrl: string): boolean {
  const url = rawUrl.trim();
  if (!url || url.startsWith("//")) return false;
  if (url.startsWith("/") || url.startsWith("#")) return true;
  if (/^(https?:|mailto:|tel:)/i.test(url)) return true;
  return !/^[a-z][a-z0-9+.-]*:/i.test(url);
}

function isSafeImageUrl(rawUrl: string): boolean {
  const url = rawUrl.trim();
  if (!url || url.startsWith("//")) return false;
  if (url.startsWith("/")) return true;
  if (/^https?:/i.test(url)) return true;
  return !/^[a-z][a-z0-9+.-]*:/i.test(url);
}

function renderWrappedInline(
  rawInner: string,
  tag: "strong" | "em" | "strong-em",
  key: string,
  fullMatch: string
): ReactNode {
  const trimmed = rawInner.trim();
  if (!trimmed) return fullMatch;

  const leadingSpace = rawInner.match(/^\s+/)?.[0] ?? "";
  const trailingSpace = rawInner.match(/\s+$/)?.[0] ?? "";
  const innerNodes = renderInlineMarkdown(trimmed, `${key}-in`);

  const wrapped =
    tag === "strong" ? (
      <strong>{innerNodes}</strong>
    ) : tag === "em" ? (
      <em>{innerNodes}</em>
    ) : (
      <strong>
        <em>{innerNodes}</em>
      </strong>
    );

  if (!leadingSpace && !trailingSpace) {
    return <span key={key}>{wrapped}</span>;
  }

  return (
    <span key={key}>
      {leadingSpace}
      {wrapped}
      {trailingSpace}
    </span>
  );
}

function renderInlineMarkdown(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const regex = new RegExp(INLINE_TOKEN_REGEX.source, "g");
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let tokenIdx = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const tokenKey = `${keyPrefix}-${tokenIdx++}`;
    const [
      fullMatch,
      imgAlt,
      imgUrl,
      linkLabel,
      linkUrl,
      boldItalicText,
      boldStarText,
      boldUnderText,
      italicStarText,
      italicUnderText,
      codeText,
    ] = match;

    if (imgUrl !== undefined) {
      if (isSafeImageUrl(imgUrl)) {
        const resolvedSrc = getImageDisplayUrl(imgUrl.trim());
        nodes.push(
          <img
            key={tokenKey}
            src={resolvedSrc}
            alt={(imgAlt || "").trim()}
            className="blog-detail-inline-img"
            loading="lazy"
          />
        );
      } else {
        nodes.push(fullMatch);
      }
    } else if (linkUrl !== undefined && linkLabel !== undefined) {
      const cleanedUrl = linkUrl.trim();
      if (isSafeLinkUrl(cleanedUrl)) {
        const isExternal = /^https?:\/\//i.test(cleanedUrl);
        nodes.push(
          <a
            key={tokenKey}
            href={cleanedUrl}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
          >
            {renderInlineMarkdown(linkLabel, `${tokenKey}-lnk`)}
          </a>
        );
      } else {
        nodes.push(fullMatch);
      }
    } else if (boldItalicText !== undefined) {
      nodes.push(renderWrappedInline(boldItalicText, "strong-em", tokenKey, fullMatch));
    } else if (boldStarText !== undefined) {
      nodes.push(renderWrappedInline(boldStarText, "strong", tokenKey, fullMatch));
    } else if (boldUnderText !== undefined) {
      nodes.push(renderWrappedInline(boldUnderText, "strong", tokenKey, fullMatch));
    } else if (italicStarText !== undefined) {
      nodes.push(renderWrappedInline(italicStarText, "em", tokenKey, fullMatch));
    } else if (italicUnderText !== undefined) {
      nodes.push(renderWrappedInline(italicUnderText, "em", tokenKey, fullMatch));
    } else if (codeText !== undefined) {
      nodes.push(<code key={tokenKey}>{codeText}</code>);
    } else {
      nodes.push(fullMatch);
    }

    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

function isSpecialBlockLine(line: string): boolean {
  return (
    HR_REGEX.test(line) ||
    HEADING_REGEX.test(line) ||
    STANDALONE_IMAGE_REGEX.test(line) ||
    BLOCKQUOTE_REGEX.test(line) ||
    UNORDERED_LIST_REGEX.test(line) ||
    ORDERED_LIST_REGEX.test(line)
  );
}

function renderArticleMarkdown(raw: string, keyPrefix: string): ReactNode[] {
  const normalized = raw.replace(/\r\n?/g, "\n");
  const lines = normalized.split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  let blockIdx = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) {
      i += 1;
      continue;
    }

    const blockKey = `${keyPrefix}-blk-${blockIdx++}`;

    if (HR_REGEX.test(line)) {
      blocks.push(<hr key={blockKey} className="blog-detail-divider" />);
      i += 1;
      continue;
    }

    const headingMatch = line.match(HEADING_REGEX);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const headingNodes = renderInlineMarkdown(headingMatch[2], `${blockKey}-h`);
      if (level <= 2) {
        blocks.push(<h2 key={blockKey}>{headingNodes}</h2>);
      } else if (level === 3) {
        blocks.push(<h3 key={blockKey}>{headingNodes}</h3>);
      } else {
        blocks.push(<h4 key={blockKey}>{headingNodes}</h4>);
      }
      i += 1;
      continue;
    }

    const imageMatch = line.match(STANDALONE_IMAGE_REGEX);
    if (imageMatch && isSafeImageUrl(imageMatch[2])) {
      const resolvedSrc = getImageDisplayUrl(imageMatch[2].trim());
      blocks.push(
        <figure key={blockKey} className="blog-detail-inline-figure">
          <img
            src={resolvedSrc}
            alt={(imageMatch[1] || "").trim()}
            className="blog-detail-inline-img"
            loading="lazy"
          />
        </figure>
      );
      i += 1;
      continue;
    }

    if (BLOCKQUOTE_REGEX.test(line)) {
      const quoteLines: string[] = [];
      while (i < lines.length) {
        const quoteMatch = lines[i].match(BLOCKQUOTE_REGEX);
        if (!quoteMatch) break;
        quoteLines.push(quoteMatch[1]);
        i += 1;
      }
      blocks.push(
        <blockquote key={blockKey}>
          {quoteLines.map((qLine, qIdx) => (
            <span key={`${blockKey}-q-${qIdx}`}>
              {qIdx > 0 ? <br /> : null}
              {renderInlineMarkdown(qLine, `${blockKey}-qi-${qIdx}`)}
            </span>
          ))}
        </blockquote>
      );
      continue;
    }

    if (UNORDERED_LIST_REGEX.test(line)) {
      const items: string[] = [];
      while (i < lines.length) {
        const itemMatch = lines[i].match(UNORDERED_LIST_REGEX);
        if (!itemMatch) break;
        items.push(itemMatch[1]);
        i += 1;
      }
      blocks.push(
        <ul key={blockKey}>
          {items.map((item, itemIdx) => (
            <li key={`${blockKey}-li-${itemIdx}`}>
              {renderInlineMarkdown(item, `${blockKey}-lii-${itemIdx}`)}
            </li>
          ))}
        </ul>
      );
      continue;
    }

    if (ORDERED_LIST_REGEX.test(line)) {
      const items: string[] = [];
      while (i < lines.length) {
        const itemMatch = lines[i].match(ORDERED_LIST_REGEX);
        if (!itemMatch) break;
        items.push(itemMatch[1]);
        i += 1;
      }
      blocks.push(
        <ol key={blockKey}>
          {items.map((item, itemIdx) => (
            <li key={`${blockKey}-oli-${itemIdx}`}>
              {renderInlineMarkdown(item, `${blockKey}-olii-${itemIdx}`)}
            </li>
          ))}
        </ol>
      );
      continue;
    }

    const paragraphLines: string[] = [];
    while (i < lines.length && lines[i].trim() && !isSpecialBlockLine(lines[i])) {
      paragraphLines.push(lines[i]);
      i += 1;
    }

    if (paragraphLines.length > 0) {
      blocks.push(
        <p key={blockKey}>
          {paragraphLines.map((pLine, pIdx) => (
            <span key={`${blockKey}-p-${pIdx}`}>
              {pIdx > 0 ? <br /> : null}
              {renderInlineMarkdown(pLine, `${blockKey}-pi-${pIdx}`)}
            </span>
          ))}
        </p>
      );
    }
  }

  return blocks;
}

export function BlogDetailPageView({ post, slug }: BlogDetailPageViewProps) {
  const title = post.title || post.name || "Ayurvedic Health & Clinical Insights";
  const category = post.category || "Ayurvedic Research & Clinical Insights";
  const author = post.authorName || (typeof post.author === "object" ? post.author?.name : post.author) || "Susrutha Clinical Editorial Team";
  const authorRole = post.authorRole || "Susrutha Institute of Ayurvedic Sciences";
  const dateStr = post.publishedAt || post.createdAt
    ? new Date(post.publishedAt || post.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    : "Recent Article";
  const readTime = post.readTimeMinutes ? `${post.readTimeMinutes} min read` : "5 min read";
  const heroImage = getImageDisplayUrl(post.coverImage || post.image) || "/images/banner_holistic_health.jpg";
  const summary = post.summary || post.meta || post.excerpt || "";
  const content = post.content || summary;
  const renderedSummary = summary ? renderArticleMarkdown(String(summary), "summary") : [];
  const renderedContent = content ? renderArticleMarkdown(String(content), "body") : [];

  return (
    <div className="blog-detail-page-wrapper">
      {/* Luxury Cinematic Hero Banner */}
      <section className="blog-detail-hero-banner">
        <div className="blog-detail-hero-bg">
          <Image
            src={heroImage}
            alt={title}
            fill
            sizes="100vw"
            priority
            className="blog-detail-hero-img"
          />
          <div className="blog-detail-hero-overlay" />
        </div>

        <div className="blog-detail-hero-content">
          {/* Breadcrumb Navigation */}
          <nav className="blog-detail-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={13} />
            <Link href="/blogs">Blogs</Link>
            <ChevronRight size={13} />
            <span>{category}</span>
          </nav>

          {/* Main Title */}
          <h1 className="blog-detail-title">{title}</h1>

          {/* Author & Meta Row */}
          <div className="blog-detail-meta-row">
            <div className="blog-detail-author-info">
              <div className="blog-detail-author-avatar">
                <User size={18} />
              </div>


              <div>
                <span className="blog-detail-author-name">{author}</span>
                <span className="blog-detail-author-role">{authorRole}</span>
              </div>
            </div>

            <div className="blog-detail-meta-pills">
              <span className="blog-detail-meta-pill">
                <Calendar size={14} />
                <span>{dateStr}</span>
              </span>
              <span className="blog-detail-meta-pill">
                <Clock size={14} />
                <span>{readTime}</span>
              </span>
              <span className="blog-detail-verified-pill">
                <CheckCircle2 size={14} />
                <span>Peer Reviewed</span>
              </span>
            </div>
          </div>
        </div>
      </section>










      {/* Main Editorial Content Container */}
      <div className="blog-detail-body-container">
        <div className="blog-detail-layout-grid">
          {/* Article Main Text Column */}
          <article className="blog-detail-article-column">
            {summary && summary !== content ? (
              <div className="blog-detail-lead-summary">
                {renderedSummary}
              </div>
            ) : null}

            <div className="blog-detail-content-rich">
              {renderedContent}
            </div>

            {/* Tags Row */}
            {post.tags && Array.isArray(post.tags) && post.tags.length > 0 ? (
              <div className="blog-detail-tags-section">
                <span className="blog-detail-tags-label">Related Topics:</span>
                <div className="blog-detail-tags-track">
                  {post.tags.map((tag: string, idx: number) => (
                    <span key={idx} className="blog-detail-tag-item">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}

            {/* Back to blogs link */}
            <div className="blog-detail-back-bar">
              <Link href="/blogs" className="blog-detail-back-btn">
                <ArrowLeft size={16} />
                <span>Back to All Blogs & Insights</span>
              </Link>
            </div>
          </article>

          {/* Right Sticky Consultation Sidebar */}
          <aside className="blog-detail-sidebar-column">
            <div className="blog-detail-cta-card">
              <div className="blog-detail-cta-accent" />
              <span className="blog-detail-cta-eyebrow">PERSONALIZED MEDICAL CARE</span>
              <h3>Consult Senior Ayurvedic Specialists</h3>
              <p>
                Get classical holistic assessment, customized herbal prescriptions, and personalized Panchakarma healing plans tailored to your medical condition.
              </p>
              <Link href="/appointment" className="blog-detail-cta-btn">
                <span>Book Consultation</span>
              </Link>
              <div className="blog-detail-cta-guarantee">
                <CheckCircle2 size={14} />
                <span>In-person & Online Video Consultations</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
