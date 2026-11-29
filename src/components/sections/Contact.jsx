import Link from "next/link";
import CallbackForm from "@/components/forms/CallbackForm";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import OptimizedImage from "@/components/ui/OptimizedImage";

export default function Contact() {
  return (
    <section className="contact-banner" id="contact">
      <OptimizedImage alt="A warm office ready for a business consultation" className="contact-banner__image" fill sizes="100vw" src="/images/clarivo-office-background.jpg" />
      <div aria-hidden="true" className="contact-banner__overlay" />
      <div className="container contact-banner__content">
        <p className="eyebrow">A clearer next step starts here</p>
        <h2 className="font-display text-heading md:text-heading-tablet lg:text-heading-desktop">Talk through your tax<br /><span>and accounting needs</span></h2>
        <p className="contact-banner__description">Tell us what you are looking for. Our team will call you back to discuss the next step.</p>
        <div className="contact-banner__actions"><Link className="button button-outline-light" href="#services">Explore services</Link><details className="callback-disclosure" id="callback-form"><summary className="button button-paper">Request a callback <ArrowIcon /></summary><div className="callback-disclosure__panel"><CallbackForm /></div></details></div>
      </div>
    </section>
  );
}
