import Image from "next/image";
import Link from "next/link";
import { BlogSectionHeader } from "./BlogSectionHeader";

const blogAuthors = [
  {
    name: "Susrutha Clinical Team",
    role: "Senior BAMS & MD Ayurvedic Physicians",
    image: "/images/doctors-ayurveda-mortar-hero.webp",
  },
];

export function AuthorSection() {
  return (
    <section className="blog-premium-authors" aria-labelledby="authors-title">
      <BlogSectionHeader eyebrow="Editorial Voices" title="Insights from physicians, researchers, and care guides." titleId="authors-title" />
      <div className="blog-premium-author-grid">
        {blogAuthors.map((author) => (
          <article className="blog-premium-author-card" key={author.name}>
            <Image src={author.image} alt={author.name} width={220} height={260} />
            <div>
              <h3>{author.name}</h3>
              <p>{author.role}</p>
              <span>
                <Link href="/doctors" aria-label={`Consult ${author.name} physicians`}>Consult Doctors</Link>
                <Link href="/blogs" aria-label={`Browse all articles by ${author.name}`}>All Articles</Link>
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
