import { useEffect, useLayoutEffect, useRef } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router';
import { MotionConfig, useReducedMotion } from 'motion/react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { getLenis, scrollToElement, setLenis } from './smoothScroll';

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

/** Jump (no glide) and stop any Lenis momentum carried over from the last page. */
function jumpTo(y: number) {
  const lenis = getLenis();
  if (lenis) {
    // Lenis caches the page height; re-measure so the old page's limit doesn't clamp y.
    lenis.resize();
    lenis.scrollTo(y, { immediate: true, force: true });
  }
  else window.scrollTo(0, y);
}

const STORE = 'scroll-positions';
const positions: Record<string, number> = JSON.parse(sessionStorage.getItem(STORE) ?? '{}');

/**
 * New page → top. Back/forward → where you were on that page.
 * Replaces react-router's <ScrollRestoration />, which Lenis's own scroll
 * state overrides when a link is clicked mid-scroll.
 */
function useScrollMemory() {
  const location = useLocation();
  const navType = useNavigationType();
  // The entry scroll positions are saved against. Switched in the layout
  // effect, before the jump, so the jump's own scroll event can't overwrite
  // the page we just left.
  const current = useRef(location.key);

  useEffect(() => {
    history.scrollRestoration = 'manual';
    const save = () => {
      positions[current.current] = window.scrollY;
    };
    const persist = () => sessionStorage.setItem(STORE, JSON.stringify(positions));
    window.addEventListener('scroll', save, { passive: true });
    window.addEventListener('pagehide', persist);
    return () => {
      window.removeEventListener('scroll', save);
      window.removeEventListener('pagehide', persist);
    };
  }, []);

  // After the new page has rendered, before paint.
  useLayoutEffect(() => {
    current.current = location.key;
    const id = decodeURIComponent(location.hash.slice(1));
    if (navType === 'POP') {
      jumpTo(positions[location.key] ?? 0);
    } else if (id) {
      // e.g. "/#work" from the menu: glide to it from the top.
      jumpTo(0);
      requestAnimationFrame(() => {
        const target = document.getElementById(id);
        if (target) scrollToElement(target);
      });
    } else {
      jumpTo(0);
    }
  }, [location.key, location.hash, navType]);
}

export default function Layout() {
  useSmoothScroll();
  useScrollMemory();

  return (
    <MotionConfig reducedMotion="user">
      <Outlet />
    </MotionConfig>
  );
}
