"use client";

import { useState } from "react";
import Link from "next/link";
import { services } from "@/data/home";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import OptimizedImage from "@/components/ui/OptimizedImage";

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = services[activeIndex];

  return (
    <section className="section-space section-paper" id="services">
      <div className="container">
        <div className="section-intro section-intro--split">
          <h2 className="font-display text-heading md:text-heading-tablet lg:text-heading-desktop text-ink">Pick what you need.<br /><span>Add the rest anytime.</span></h2>
          <p className="section-intro__aside">One accounting team can help keep your tax work, bookkeeping, and payroll organized together.</p>
        </div>
        <div className="services-showcase">
          <div className="service-list" aria-label="Clarivo accounting services">
            {services.map((service, index) => {
              const isActive = index === activeIndex;
              return (
                <div className={`service-row ${isActive ? "service-row--active" : ""}`} key={service.slug}>
                  <button aria-controls={`service-panel-${service.slug}`} aria-expanded={isActive} className="service-row__button" onClick={() => setActiveIndex(index)} type="button">
                    <span className="service-row__number">{service.number}</span><span className="service-row__title">{service.title}</span><span aria-hidden="true" className="service-row__toggle">{isActive ? "−" : "+"}</span>
                  </button>
                  {isActive && <div className="service-row__detail" id={`service-panel-${service.slug}`} role="tabpanel"><p>{service.description}</p><div className="service-tags">{service.details.map((detail) => <span key={detail}>{detail}</span>)}</div><Link className="service-row__link" href={`/services/${service.slug}`}>Explore this service <ArrowIcon /></Link></div>}
                </div>
              );
            })}
          </div>
          <div className="services-showcase__image"><OptimizedImage alt={`${activeService.title} support at Clarivo Accounting`} className="object-cover" fill sizes="(max-width: 1024px) 90vw, 44vw" src={activeService.image} /></div>
        </div>
      </div>
    </section>
  );
}
