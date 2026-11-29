import Link from "next/link";
import { site } from "@/config/site";

export default function Logo({ light = false }) {
  return (
    <Link href="/" aria-label={`${site.name} home`} className={`brand-logo ${light ? "brand-logo--light" : ""}`}>
      <span className="brand-logo__mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" /><path d="M16 9.5c-.9-.9-1.9-1.3-3.2-1.3a4 4 0 1 0 0 8c1.3 0 2.3-.4 3.2-1.3" /></svg></span>
      <span>{site.shortName.toLowerCase()}</span>
    </Link>
  );
}
