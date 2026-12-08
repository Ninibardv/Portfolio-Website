import { useEffect } from 'react';
import { Outlet, ScrollRestoration, useLocation } from 'react-router';
import { MotionConfig, useReducedMotion } from 'motion/react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { scrollToElement, setLenis } from './smoothScroll';

/** Lenis smooth scroll, off when the visitor asks for reduced motion. */
function useSmoothScroll() {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const instance = new Lenis({ autoRaf: true, anchors: true });
    setLenis(instance);
    return () => {
      instance.destroy();
      setLenis(null);
    };
  }, [reduce]);
}

export default function Layout() {
  useSmoothScroll();
  const { pathname, hash } = useLocation();

  // Arriving on a page with a hash (e.g. "/#work" from a breadcrumb): glide to it.
  useEffect(() => {
    if (!hash) return;
    const id = requestAnimationFrame(() => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) scrollToElement(target);
    });
    return () => cancelAnimationFrame(id);
  }, [pathname, hash]);

  return (
    <MotionConfig reducedMotion="user">
      <Outlet />
      <ScrollRestoration />
    </MotionConfig>
  );
}
