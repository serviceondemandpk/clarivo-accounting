import Link from "next/link";
import { site } from "@/config/site";
import Logo from "@/components/layout/Logo";

export default function Footer({ copy, services }) {
  return (
    <footer className="site-footer">
      <div className="container site-footer__main">
        <div className="site-footer__brand"><Logo ariaLabel={`${site.name} homepage`} /><p>{copy.description}</p></div>
        <div><p className="site-footer__heading">Services</p><div className="site-footer__links">{services.map((service) => <Link href={`/services/${service.slug}`} key={service.slug}>{service.title}</Link>)}</div></div>
        <div><p className="site-footer__heading">Clarivo</p><div className="site-footer__links"><Link href="/#about">Our approach</Link><Link href="/#industries">Industries we serve</Link><Link href="/#guides">Tax &amp; accounting guides</Link><Link href="/#faqs">Common questions</Link><a href="https://www.irs.gov/businesses/small-businesses-self-employed" rel="noopener noreferrer" target="_blank">IRS small business tax information</a></div></div>
        <div><p className="site-footer__heading">Get in touch</p><div className="site-footer__links"><Link href="/#contact">Request a callback</Link><a href={`tel:${site.contact.phone.replace(/[^+\d]/g, "")}`}>Call: {site.contact.phone}</a><a href={`mailto:${site.contact.email}`}>Email: {site.contact.email}</a><span>{site.contact.address}</span><Link href="/#plans">Plans &amp; pricing</Link><Link href="/#portal">Client workspace preview</Link></div></div>
      </div>
      <div className="container site-footer__bottom"><span>© {new Date().getFullYear()} {site.name}</span><span>{copy.note}</span></div>
      <div className="container border-t border-white/10 py-4">
        <nav aria-label="Legal information" className="site-footer__legal-links">
          <Link href="/privacy-policy">Privacy policy</Link>
          <Link href="/terms-of-service">Terms of use</Link>
        </nav>
      </div>
    </footer>
  );
}
