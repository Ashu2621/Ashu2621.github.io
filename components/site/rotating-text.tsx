'use client';

import { useEffect, useState } from 'react';

/** Cycles through words with a slide-up transition. Purely decorative: pair it with visually hidden text. */
export function RotatingText({ words, interval = 2600 }: { words: string[]; interval?: number }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (words.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % words.length), interval);
    return () => window.clearInterval(timer);
  }, [words.length, interval]);

  return (
    <span className="rotator" aria-hidden="true">
      <span key={index} className="rotator-word">
        {words[index]}
      </span>
    </span>
  );
}
