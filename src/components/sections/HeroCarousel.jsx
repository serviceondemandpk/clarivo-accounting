"use client";

import { useEffect, useRef, useState } from "react";
import OptimizedImage from "@/components/ui/OptimizedImage";

const slideInterval = 6500;

export default function HeroCarousel({ slides: heroSlides }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const [progressCycle, setProgressCycle] = useState(0);
  const remainingTimeRef = useRef(slideInterval);
  const timerStartedAtRef = useRef(null);

  useEffect(() => {
    if (isPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    timerStartedAtRef.current = Date.now();
    const timer = window.setTimeout(() => {
      remainingTimeRef.current = slideInterval;
      timerStartedAtRef.current = null;
      setActiveIndex((index) => (index >= heroSlides.length - 1 ? heroSlides.length : index + 1));
      setProgressCycle((cycle) => cycle + 1);
    }, remainingTimeRef.current);

    return () => {
      window.clearTimeout(timer);
      if (timerStartedAtRef.current !== null) {
        remainingTimeRef.current = Math.max(0, remainingTimeRef.current - (Date.now() - timerStartedAtRef.current));
        timerStartedAtRef.current = null;
      }
    };
  }, [activeIndex, heroSlides.length, isPaused, progressCycle]);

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

  function selectSlide(index) {
    remainingTimeRef.current = slideInterval;
    timerStartedAtRef.current = null;
    setActiveIndex(index);
    setProgressCycle((cycle) => cycle + 1);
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
                className={`hero-carousel__image${index === activeIndex ? " hero-carousel__image--appearing" : ""}`}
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
              onClick={() => selectSlide(index)}
              type="button"
            >
              {index === activeIndex % heroSlides.length && <span aria-hidden="true" className="hero-carousel__progress" key={`${progressCycle}-${index}`} style={{ animationDuration: `${slideInterval}ms`, animationPlayState: isPaused ? "paused" : "running" }} />}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
