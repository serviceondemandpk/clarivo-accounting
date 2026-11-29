import Link from "next/link";
import { site } from "@/config/site";
import Logo from "@/components/layout/Logo";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__main">
        <div className="site-footer__brand"><Logo light /><p>A thoughtful accounting team for small businesses. Tax preparation, books, and payroll support in one place.</p></div>
        <div><p className="site-footer__heading">Services</p><div className="site-footer__links"><Link href="/services/tax-preparation">Tax preparation</Link><Link href="/services/small-business-bookkeeping">Bookkeeping</Link><Link href="/services/tax-planning">Tax planning</Link><Link href="/services/payroll-tax-compliance">Payroll support</Link></div></div>
        <div><p className="site-footer__heading">Clarivo</p><div className="site-footer__links"><Link href="/#about">About</Link><Link href="/#industries">Who we help</Link><Link href="/#guides">Guides</Link><Link href="/#faqs">FAQs</Link></div></div>
        <div><p className="site-footer__heading">Get in touch</p><div className="site-footer__links"><Link href="/#contact">Request a callback</Link><Link href="/#plans">Plans &amp; pricing</Link><Link href="/#portal">Client workspace preview</Link></div></div>
      </div>
      <div className="container site-footer__bottom"><span>© {new Date().getFullYear()} {site.name}</span><span>Tax and accounting support for U.S. individuals and businesses.</span></div>
      <div className="container border-t border-white/10 py-4">
        <nav aria-label="Legal information" className="site-footer__legal-links">
          <Link href="/privacy-policy">Privacy policy</Link>
          <Link href="/terms-of-service">Terms of use</Link>
        </nav>
      </div>
    </footer>
  );
}
