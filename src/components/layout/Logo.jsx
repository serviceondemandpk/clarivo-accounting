import Link from "next/link";
import Image from "next/image";
import { site } from "@/config/site";

export default function Logo({ priority = false, ariaLabel = `${site.name} home` }) {
  return (
    <Link href="/" aria-label={ariaLabel} className="brand-logo">
      <Image alt="" aria-hidden="true" className="brand-logo__image brand-logo__image--dark" fill priority={priority} sizes="128px" src="/images/logo.png" />
      <Image alt="" aria-hidden="true" className="brand-logo__image brand-logo__image--light" fill priority={priority} sizes="128px" src="/images/LightLogo.png" />
    </Link>
  );
}
