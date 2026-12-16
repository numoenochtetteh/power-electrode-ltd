import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";

export function PageHero({ image, imageAlt, imagePosition, eyebrow, title, description, actions }) {
  return (
    <section className="pe-sub">
      <img src={image} alt={imageAlt} style={{ objectPosition: imagePosition }} fetchPriority="high" />
      <div className="pe-wrap">
        <p className="pe-label">{eyebrow}</p>
        <h1>{title}<span>.</span></h1>
        <p className="pe-lead">{description}</p>
        <div className="pe-actions">
          {actions.map(({ label, href, variant, icon }) => (
            <Link key={href} href={href} className={variant === "secondary" ? "pe-btn pe-outline" : "pe-btn"}>
              {label}{icon === "phone" ? <Phone size={16} /> : <ArrowUpRight size={18} />}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
