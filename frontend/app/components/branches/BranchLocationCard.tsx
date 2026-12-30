import Image from "next/image";
import Link from "next/link";
import { BranchIcon, type BranchIconName } from "./BranchIcons";

export type Branch = {
  id: string;
  href: string;
  title: string;
  label: string;
  description: string;
  location: string;
  hours: string;
  phone: string;
  image: string;
  icon: BranchIconName;
  details: string[];
  doctors: string[];
  mapsHref: string;
  isBackendData?: boolean;
};

type BranchLocationCardProps = {
  branch: Branch;
};

export function BranchLocationCard({ branch }: BranchLocationCardProps) {
  const isExternalHref = /^https?:\/\//i.test(branch.href);

  const mediaContent = (
    <>
      <Image src={branch.image} alt={`${branch.title} care environment`} fill sizes="(max-width: 900px) 100vw, 50vw" />
      <span>{branch.label}</span>
    </>
  );

  return (
    <article
      className="branch-location-card"
      id={branch.id}
    >
      {isExternalHref ? (
        <a
          href={branch.href}
          target="_blank"
          rel="noopener noreferrer"
          className="branch-location-image"
          style={{ display: "block" }}
          aria-label={`View ${branch.title} branch details`}
        >
          {mediaContent}
        </a>
      ) : (
        <Link
          href={branch.href}
          className="branch-location-image"
          style={{ display: "block" }}
          aria-label={`View ${branch.title} branch details`}
        >
          {mediaContent}
        </Link>
      )}

      <div className="branch-location-body">
        <h3>
          {isExternalHref ? (
            <a href={branch.href} target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textDecoration: "none" }}>
              {branch.title}
            </a>
          ) : (
            <Link href={branch.href} style={{ color: "inherit", textDecoration: "none" }}>
              {branch.title}
            </Link>
          )}
        </h3>

        <p className="branch-location-address">
          <BranchIcon name="pin" />
          {branch.location}
        </p>

        <p className="branch-location-description">{branch.description}</p>

        <div className="branch-location-meta">
          <span>
            <BranchIcon name="clock" />
            {branch.hours}
          </span>
          {branch.phone ? (
            <a href={`tel:${branch.phone.replaceAll(" ", "")}`}>
              <BranchIcon name="phone" />
              {branch.phone}
            </a>
          ) : null}
        </div>

        <div className="branch-location-tags">
          {branch.details.map((detail) => (
            <span key={detail}>{detail}</span>
          ))}
        </div>

        {branch.doctors.length > 0 ? (
          <p className="branch-location-doctors">
            <BranchIcon name="check" />
            {branch.doctors.join(", ")}
          </p>
        ) : null}

        <div className="branch-location-actions">
          {isExternalHref ? (
            <a className="branches-button branches-button-primary" href={branch.href} target="_blank" rel="noopener noreferrer">
              View Branch
              <BranchIcon name="arrow" />
            </a>
          ) : (
            <Link className="branches-button branches-button-primary" href={branch.href}>
              View Branch
              <BranchIcon name="arrow" />
            </Link>
          )}
          {branch.mapsHref ? (
            <a className="branches-button branches-button-secondary" href={branch.mapsHref} target="_blank" rel="noopener noreferrer">
              Directions
              <BranchIcon name="arrow" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
