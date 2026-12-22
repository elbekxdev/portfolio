import { useEffect } from 'react';

/** [data-reveal] bloklarini skroll qilganda yumshoq ko'rsatadi. */
export function useReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const show = (el) => el.classList.remove('reveal-wait');
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // ekranga kirgan yoki tez skrollda yuqorida qolib ketgan bloklar
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
            show(entry.target);
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -40px 0px' },
    );

    const items = [...document.querySelectorAll('[data-reveal]')].filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight,
    );
    for (const el of items) {
      el.classList.add('reveal-wait');
      // o'tish animatsiyasi klass qo'yilgandan keyin yoqiladi
      requestAnimationFrame(() => el.classList.add('reveal-ready'));
      observer.observe(el);
    }

    const showAll = () => items.forEach(show);
    window.addEventListener('beforeprint', showAll);
    return () => {
      observer.disconnect();
      showAll();
      window.removeEventListener('beforeprint', showAll);
    };
  }, []);
}
