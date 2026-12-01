import Link from "next/link";
import CallbackForm from "@/components/forms/CallbackForm";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { site } from "@/config/site";

export default function Contact({ actions, copy, services }) {
  return (
    <section className="contact-banner" id="contact">
      <OptimizedImage alt="A warm office ready for a business consultation" className="contact-banner__image" fill sizes="100vw" src="/images/clarivo-office-background.jpg" />
      <div aria-hidden="true" className="contact-banner__overlay" />
      <div className="container contact-banner__content">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h2 className="font-display text-heading md:text-heading-tablet lg:text-heading-desktop">{copy.title[0]}<br /><span>{copy.title[1]}</span></h2>
        <p className="contact-banner__description">{copy.description}</p>
        <div className="contact-banner__actions"><Link className="button button-outline-light" href="#services">{actions.explore}</Link><details className="callback-disclosure" id="callback-form"><summary className="button button-paper">{actions.request} <ArrowIcon /></summary><div className="callback-disclosure__panel"><CallbackForm services={services} /></div></details></div>
        <address className="contact-banner__details"><a href={`tel:${site.contact.phone.replace(/[^+\d]/g, "")}`}>{site.contact.phone}</a><a href={`mailto:${site.contact.email}`}>{site.contact.email}</a><span>{site.contact.address}</span></address>
      </div>
    </section>
  );
}
