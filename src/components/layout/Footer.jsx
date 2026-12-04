import Link from "next/link";
import { site } from "@/config/site";
import Logo from "@/components/layout/Logo";

export default function Footer({ copy, services }) {
  return (
    <footer className="site-footer">
      <div className="container site-footer__main">
        <div className="site-footer__brand"><Logo ariaLabel={`${site.name} homepage`} /><p>{copy.description}</p></div>
        <div><p className="site-footer__heading">Services</p><div className="site-footer__links">{services.map((service) => <Link href={`/services/${service.slug}`} key={service.slug}>{service.title}</Link>)}</div></div>
        <div><p className="site-footer__heading">Clarivo</p><div className="site-footer__links"><Link href="/">Home</Link><Link href="/services">Services</Link><Link href="/about">About Clarivo</Link><Link href="/#industries">Who we serve</Link><Link href="/guides">Guides</Link><Link href="/#faqs">Frequently asked questions</Link><a href="https://www.irs.gov/businesses/small-businesses-self-employed" rel="noopener noreferrer" target="_blank">IRS small business tax information</a></div></div>
        <div><p className="site-footer__heading">Get in touch</p><div className="site-footer__links"><Link href="/contact-us">Contact us</Link><a href={`tel:${site.contact.phone.replace(/[^+\d]/g, "")}`}>Phone: {site.contact.phone}</a><a href={`mailto:${site.contact.email}`}>Email: {site.contact.email}</a><span>{site.contact.address}</span><Link href="/pricing">Pricing</Link></div></div>
      </div>
      <div className="container site-footer__bottom">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <div className="site-footer__bottom-meta">
          <span>{copy.note}</span>
          <nav aria-label="Legal information" className="site-footer__legal-links">
            <Link href="/privacy-policy">Privacy policy</Link>
            <Link href="/terms-of-service">Terms of use</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
