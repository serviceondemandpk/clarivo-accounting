import Link from "next/link";
import { site } from "@/config/site";
import Logo from "@/components/layout/Logo";

const mobileNavigationLabels = {
  Services: "Browse services",
  Guides: "Explore guides",
  Pricing: "Tax and bookkeeping pricing",
  About: "About Clarivo",
};

export default function Header() {
  return (
    <header className="site-header">
      <div className="container">
        <div className="site-header__bar">
          <Logo priority />
          <nav aria-label="Main navigation" className="site-header__links">
            {site.navigation.map((item) => <Link href={item.href} key={item.label}>{item.label}</Link>)}
          </nav>
          <div className="site-header__actions"><Link className="button button-portal" href="/#portal">Client portal</Link><Link className="button button-primary" href="/contact-us">Book a call</Link></div>
          <details className="mobile-nav"><summary aria-label="Open navigation"><span /><span /></summary><nav aria-label="Mobile navigation">{site.navigation.map((item) => <Link href={item.href} key={item.label}>{mobileNavigationLabels[item.label] ?? item.label}</Link>)}<Link href="/#portal">Client portal</Link><Link className="button button-primary" href="/contact-us">Book a call</Link></nav></details>
        </div>
      </div>
    </header>
  );
}
