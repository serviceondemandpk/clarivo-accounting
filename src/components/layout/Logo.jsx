import Link from "next/link";
import Image from "next/image";
import { site } from "@/config/site";

export default function Logo({ priority = false, ariaLabel = `${site.name} home` }) {
  return (
    <Link href="/" aria-label={ariaLabel} className="brand-logo">
      <Image alt="Clarivo Accounting logo" aria-hidden="true" className="brand-logo__image" height={682} priority={priority} src="/images/logo.png" width={2048} />
    </Link>
  );
}
