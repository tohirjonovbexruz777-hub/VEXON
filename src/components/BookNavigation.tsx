import { useEffect } from 'react';
import { useRouterState } from '@tanstack/react-router';

/**
 * Coordinates content entrances without touching attributes React owns:
 * entrances run through the Web Animations API, so hydration never sees a
 * mutated class or data attribute.
 */
export function BookNavigation() {
  const pathname = useRouterState({ select: s => s.location.pathname });
  useEffect(() => {
    document.body.classList.remove('page-arriving');
    const frame = requestAnimationFrame(() => document.body.classList.add('page-arriving'));
    return () => cancelAnimationFrame(frame);
  }, [pathname]);
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches) return;
    const seen = new WeakSet<Element>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        observer.unobserve(el);
        const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
        const index = Math.max(0, siblings.indexOf(el));
        el.animate(
          [
            { opacity: 0.35, transform: 'perspective(1200px) translateY(22px) rotateX(4deg)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 750, delay: (index % 3) * 80, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' },
        );
      }
    }, { threshold: 0.08 });
    const scan = () => {
      document.querySelectorAll('main .panel, main h1, main h2, main .workspace-heading, main .public-page-hero p').forEach(el => {
        if (el.closest('.reveal') || seen.has(el)) return;
        seen.add(el);
        observer.observe(el);
      });
    };
    const frame = requestAnimationFrame(scan);
    const updates = new MutationObserver(scan);
    updates.observe(document.body, { childList: true, subtree: true });
    const stop = () => {
      if (reduced.matches) {
        observer.disconnect();
        updates.disconnect();
      }
    };
    reduced.addEventListener('change', stop);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      updates.disconnect();
      reduced.removeEventListener('change', stop);
    };
  }, [pathname]);
  return null;
}
