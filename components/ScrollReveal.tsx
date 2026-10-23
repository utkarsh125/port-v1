'use client';

import {useEffect} from 'react';
import {usePathname} from 'next/navigation';

const targets = [
  '#main > header',
  '#main > section',
  '#main > footer',
  '#main > ul > li',
  '#main article > header',
  '#main article > footer',
  '[data-reveal-content] > *',
].join(',');

export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

    const elements = Array.from(document.querySelectorAll<HTMLElement>(targets));
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        (entry.target as HTMLElement).dataset.scrollReveal = 'visible';
        observer.unobserve(entry.target);
      }
    }, {rootMargin: '0px 0px -5% 0px', threshold: 0.01});

    for (const element of elements) {
      const bounds = element.getBoundingClientRect();
      if (bounds.top < window.innerHeight * 0.95 || bounds.bottom <= 0) continue;
      element.dataset.scrollReveal = 'pending';
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
      for (const element of elements) element.removeAttribute('data-scroll-reveal');
    };
  }, [pathname]);

  return null;
}
