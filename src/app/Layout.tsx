import { useEffect, useRef } from 'react';
import { Outlet, ScrollRestoration, useLocation } from 'react-router';
import { MotionConfig, useReducedMotion } from 'motion/react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

/** Lenis smooth scroll, off when the visitor asks for reduced motion. */
function useSmoothScroll() {
  const reduce = useReducedMotion();
  const lenis = useRef<Lenis | null>(null);

  useEffect(() => {
    if (reduce) return;
    const instance = new Lenis({ autoRaf: true, anchors: true });
    lenis.current = instance;
    return () => {
      instance.destroy();
      lenis.current = null;
    };
  }, [reduce]);

  return lenis;
}

export default function Layout() {
  const lenis = useSmoothScroll();
  const { pathname, hash } = useLocation();

  // Arriving on a page with a hash (e.g. "/#work" from a breadcrumb): glide to it.
  useEffect(() => {
    if (!hash) return;
    const id = requestAnimationFrame(() => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!target) return;
      if (lenis.current) lenis.current.scrollTo(target, { offset: -24 });
      else target.scrollIntoView();
    });
    return () => cancelAnimationFrame(id);
  }, [pathname, hash, lenis]);

  return (
    <MotionConfig reducedMotion="user">
      <Outlet />
      <ScrollRestoration />
    </MotionConfig>
  );
}
