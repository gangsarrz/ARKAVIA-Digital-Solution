'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { HeroAndHighlights } from '../components/home/HeroAndHighlights';
import { ServiceDeck } from '../components/home/ServiceDeck';
import { PricingAndComparison } from '../components/home/PricingAndComparison';
import { CustomAndProcess } from '../components/home/CustomAndProcess';
import { KineticRhythm } from '../components/home/KineticRhythm';
import { PartnersPortfolioFaq } from '../components/home/PartnersPortfolioFaq';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // 1. Hero staggered entrance
        gsap.from('.hero-animate', {
          y: 36,
          opacity: 0,
          duration: 0.78,
          stagger: 0.06,
          ease: 'power4.out',
          clearProps: 'transform,opacity',
        });

        // 2. Scrubbed parallax on 3 angled hero showcase cards
        gsap.to('.hero-card-1', {
          y: -26,
          rotation: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-card-2',
            start: 'top 80%',
            end: 'bottom top',
            scrub: 1,
          },
        });
        gsap.to('.hero-card-2', {
          y: -44,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-card-2',
            start: 'top 80%',
            end: 'bottom top',
            scrub: 1,
          },
        });
        gsap.to('.hero-card-3', {
          y: -18,
          rotation: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-card-2',
            start: 'top 80%',
            end: 'bottom top',
            scrub: 1,
          },
        });

        // 3. Metric count-up once on scroll
        const metrics = gsap.utils.toArray<HTMLElement>('.metric-count');
        metrics.forEach((el) => {
          const target = Number(el.dataset.target || 0);
          ScrollTrigger.create({
            trigger: el,
            start: 'top 92%',
            once: true,
            onEnter: () => {
              const obj = { val: 0 };
              gsap.to(obj, {
                val: target,
                duration: 1.05,
                ease: 'power3.out',
                onUpdate: () => {
                  const prefix = el.dataset.prefix || '';
                  const suffix = el.dataset.suffix || '';
                  el.textContent = `${prefix}${Math.round(obj.val)}${suffix}`;
                },
                onComplete: () => {
                  const prefix = el.dataset.prefix || '';
                  const suffix = el.dataset.suffix || '';
                  el.textContent = `${prefix}${target}${suffix}`;
                },
              });
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef}>
      <HeroAndHighlights />
      <ServiceDeck />
      <PricingAndComparison />
      <KineticRhythm />
      <CustomAndProcess />
      <PartnersPortfolioFaq />
    </div>
  );
}
