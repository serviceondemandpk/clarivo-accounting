"use client";

import { useEffect, useRef, useState } from "react";
import OptimizedImage from "@/components/ui/OptimizedImage";
import SectionHeading from "@/components/ui/SectionHeading";
import MilestoneCard from "@/components/sections/MilestoneCard";

export default function AnnualPlan({ copy, milestones }) {
  const sectionRef = useRef(null);
  const [isPanelVisible, setIsPanelVisible] = useState(false);

  useEffect(() => {
    const panel = sectionRef.current;
    if (!panel || !window.IntersectionObserver) {
      setIsPanelVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsPanelVisible(true);
      } else {
        setIsPanelVisible(false);
      }
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.18 });

    observer.observe(panel);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={`annual-section section-dark${isPanelVisible ? " annual-section--entered" : ""}`}>
      <div className="container annual-section__content">
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} description={copy.description} dark />
        <div className="annual-panel" ref={sectionRef}>
          <OptimizedImage alt="Accounting office background" aria-hidden="true" className="annual-section__image" fill sizes="(max-width: 768px) calc(100vw - 2.5rem), 90vw" src="/images/clarivo-office-background.jpg" />
          <div aria-hidden="true" className="annual-section__overlay" />
          <ol className="year-grid">{milestones.map((item, index) => <MilestoneCard index={index} item={item} key={item.month} />)}</ol>
        </div>
      </div>
    </section>
  );
}
