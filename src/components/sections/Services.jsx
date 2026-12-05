"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { specializedServiceLinks } from "@/data/mock/home";

export default function Services({ copy, services }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState(null);
  const activeService = services[activeIndex];
  const previousService = previousIndex === null ? null : services[previousIndex];

  function selectService(index) {
    if (index === activeIndex) return;
    setPreviousIndex(activeIndex);
    setActiveIndex(index);
  }

  return (
    <section className="section-space section-paper services-section" id="services">
      <div className="container">
        <div className="section-intro section-intro--split">
          <h2 className="section-title text-ink">{copy.title[0]}<br /><span>{copy.title[1]}</span></h2>
          <p className="section-intro__aside">{copy.description}</p>
        </div>
        <div className="services-showcase">
          <div className="service-list" aria-label="Clarivo accounting services">
            {services.map((service, index) => {
              const isActive = index === activeIndex;
              return (
                <div className={`service-row ${isActive ? "service-row--active" : ""}`} key={service.slug} onMouseEnter={() => selectService(index)}>
                  <button aria-controls={`service-panel-${service.slug}`} aria-expanded={isActive} className="service-row__button" onClick={() => selectService(index)} onFocus={() => selectService(index)} type="button">
                    <span className="service-row__number">{service.number}</span><span className="service-row__title">{service.title}</span>
                  </button>
                  <div aria-hidden={!isActive} className={`service-row__detail-clip ${isActive ? "service-row__detail-clip--active" : ""}`} id={`service-panel-${service.slug}`} inert={!isActive} role="tabpanel">
                    <div className="service-row__detail"><p>{service.description}</p><div className="service-tags">{service.details.map((detail) => <span key={detail}>{detail}</span>)}</div><Link className="service-row__link" href={`/services/${service.slug}`}>Learn about {service.title} <ArrowIcon /></Link></div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="services-showcase__image">
            {previousService && previousIndex !== activeIndex && <div aria-hidden="true" className="services-showcase__image-layer services-showcase__image-layer--previous" key={previousService.slug}><OptimizedImage alt={`${previousService.title} support at Clarivo Accounting LLC`} className="object-cover" fill sizes="(max-width: 1024px) 90vw, 44vw" src={previousService.image} /></div>}
            <div className="services-showcase__image-layer services-showcase__image-layer--current" key={activeService.slug}><OptimizedImage alt={`${activeService.title} support at Clarivo Accounting LLC`} className="object-cover" fill sizes="(max-width: 1024px) 90vw, 44vw" src={activeService.image} /></div>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-ink/10 pt-6">
          <span className="font-mono text-[.6875rem] font-medium uppercase tracking-eyebrow text-muted">Specialized services</span>
          {specializedServiceLinks.map((item) => (
            <Link className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-3.5 py-1.5 text-xs font-medium text-ink transition hover:border-forest hover:text-forest" href={`/services/${item.slug}`} key={item.slug}>
              {item.label} <ArrowIcon className="h-3.5 w-3.5" />
            </Link>
          ))}
          <Link className="sm:ml-auto inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:underline" href="/services">
            View all 8 services <ArrowIcon className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
