"use client";

import { useEffect, useState } from "react";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { heroSlides } from "@/data/home";

const slideInterval = 6500;

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isResetting, setIsResetting] = useState(false);

  useEffect(() => {
    if (isPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        setActiveIndex((index) => (index >= heroSlides.length - 1 ? heroSlides.length : index + 1));
      }
    }, slideInterval);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  useEffect(() => {
    if (!isResetting) return undefined;
    const frame = window.requestAnimationFrame(() => setIsResetting(false));
    return () => window.cancelAnimationFrame(frame);
  }, [isResetting]);

  function handleTrackTransitionEnd() {
    if (activeIndex === heroSlides.length) {
      setIsResetting(true);
      setActiveIndex(0);
    }
  }

  const renderedSlides = [...heroSlides, { ...heroSlides[0], isLoopClone: true }];

  return (
    <>
      <div aria-label="Featured Clarivo Accounting images" aria-roledescription="carousel" className="hero-carousel" role="region">
        <div
          className="hero-carousel__track"
          onTransitionEnd={handleTrackTransitionEnd}
          style={{
            transform: `translate3d(-${(activeIndex / renderedSlides.length) * 100}%, 0, 0)`,
            transition: isResetting ? "none" : undefined,
            width: `${renderedSlides.length * 100}%`,
          }}
        >
          {renderedSlides.map((slide, index) => (
            <div className="hero-carousel__slide" key={`${slide.image}-${index}`} style={{ width: `${100 / renderedSlides.length}%` }}>
              <OptimizedImage
                alt={index === activeIndex && !slide.isLoopClone ? slide.alt : ""}
                aria-hidden={index !== activeIndex || slide.isLoopClone}
                className="hero-carousel__image"
                fill
                loading="eager"
                priority={index === 0}
                sizes="100vw"
                src={slide.image}
              />
            </div>
          ))}
        </div>
      </div>
      <div
        aria-label="Slideshow controls"
        className="hero-carousel__controls"
        onFocus={() => setIsPaused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false);
        }}
        role="group"
      >
        <div className="hero-carousel__indicators">
          {heroSlides.map((slide, index) => (
            <button
              aria-current={index === activeIndex % heroSlides.length ? "true" : undefined}
              aria-label={`Show image ${index + 1} of ${heroSlides.length}`}
              className="hero-carousel__indicator"
              key={slide.image}
              onClick={() => setActiveIndex(index)}
              type="button"
            />
          ))}
        </div>
        <button
          aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
          className="hero-carousel__pause"
          onClick={() => setIsPaused((paused) => !paused)}
          type="button"
        >
          {isPaused ? <span aria-hidden="true">▶</span> : <span aria-hidden="true">Ⅱ</span>}
        </button>
      </div>
    </>
  );
}
