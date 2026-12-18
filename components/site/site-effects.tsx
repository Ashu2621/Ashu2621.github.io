'use client';

import { useEffect } from 'react';

/**
 * Page-wide motion: scroll reveals, header progress bar, active nav link,
 * and a cursor spotlight on elements marked with data-spotlight.
 * Everything is skipped for prefers-reduced-motion, and content stays
 * visible if this script never runs.
 */
export function SiteEffects() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    root.classList.add('fx-ready');

    // Reveal on scroll.
    const revealEls = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    let revealIo: IntersectionObserver | null = null;
    if (reduce || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-in'));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-in');
              io.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
      );
      revealEls.forEach((el) => io.observe(el));
      revealIo = io;
    }

    // Scroll progress (0..1) exposed as a CSS variable.
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = root.scrollHeight - window.innerHeight;
        root.style.setProperty('--scroll', String(max > 0 ? Math.min(1, window.scrollY / max) : 0));
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // Highlight the nav link for the section in view.
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.site-header nav a'));
    const sections = links
      .map((link) => {
        const href = link.getAttribute('href') ?? '';
        return href.startsWith('#') ? document.getElementById(href.slice(1)) : null;
      })
      .filter((section): section is HTMLElement => section !== null);
    const navIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((link) => {
            link.toggleAttribute('data-active', link.getAttribute('href') === `#${entry.target.id}`);
          });
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((section) => navIo.observe(section));

    // Cursor spotlight.
    const cleanups: Array<() => void> = [];
    if (finePointer && !reduce) {
      document.querySelectorAll<HTMLElement>('[data-spotlight]').forEach((el) => {
        const move = (event: PointerEvent) => {
          const rect = el.getBoundingClientRect();
          el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
          el.style.setProperty('--my', `${event.clientY - rect.top}px`);
        };
        el.addEventListener('pointermove', move);
        cleanups.push(() => el.removeEventListener('pointermove', move));
      });
    }

    return () => {
      revealIo?.disconnect();
      navIo.disconnect();
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  return null;
}
