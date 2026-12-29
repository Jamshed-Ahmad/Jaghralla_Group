import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/navigation/Header';
import { FloatingContactActions } from '@/components/ui/FloatingContactActions';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

interface LayoutProps {
  children: ReactNode;
}

const SCROLL_STORAGE_PREFIX = 'jg_scroll:';

function readStoredScroll(key: string, memoryMap: Map<string, number>): number | undefined {
  const inMemory = memoryMap.get(key);
  if (typeof inMemory === 'number') return inMemory;
  try {
    const raw = sessionStorage.getItem(`${SCROLL_STORAGE_PREFIX}${key}`);
    if (raw !== null) {
      const parsed = Number(raw);
      if (Number.isFinite(parsed)) return parsed;
    }
  } catch {
    // Ignore storage access errors
  }
  return undefined;
}

function writeStoredScroll(key: string, y: number, memoryMap: Map<string, number>): void {
  memoryMap.set(key, y);
  try {
    sessionStorage.setItem(`${SCROLL_STORAGE_PREFIX}${key}`, String(y));
  } catch {
    // Ignore storage access errors
  }
}

export function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const navigationType = useNavigationType();
  const scrollPositionsRef = useRef<Map<string, number>>(new Map());
  const activeKeyRef = useRef<string>(location.key);
  const prevPathnameRef = useRef<string>(location.pathname);
  const isRestoringRef = useRef<boolean>(false);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      const previous = window.history.scrollRestoration;
      window.history.scrollRestoration = 'manual';
      return () => {
        window.history.scrollRestoration = previous;
      };
    }
    return undefined;
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (isRestoringRef.current) return;
      writeStoredScroll(activeKeyRef.current, window.scrollY, scrollPositionsRef.current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useIsomorphicLayoutEffect(() => {
    const { key, pathname, hash } = location;
    const prevPathname = prevPathnameRef.current;
    prevPathnameRef.current = pathname;

    let rafId: number | undefined;
    let timerId: number | undefined;

    const releaseRestoration = () => {
      isRestoringRef.current = false;
      if (rafId !== undefined) cancelAnimationFrame(rafId);
      if (timerId !== undefined) window.clearTimeout(timerId);
      window.removeEventListener('wheel', releaseRestoration);
      window.removeEventListener('touchstart', releaseRestoration);
      window.removeEventListener('pointerdown', releaseRestoration);
      window.removeEventListener('keydown', releaseRestoration);
    };

    if (navigationType === 'POP') {
      isRestoringRef.current = true;
      activeKeyRef.current = key;
      const savedY = readStoredScroll(key, scrollPositionsRef.current) ?? 0;

      const applyScroll = () => {
        window.scrollTo({ top: savedY, left: 0, behavior: 'instant' });
      };

      applyScroll();

      window.addEventListener('wheel', releaseRestoration, { passive: true, once: true });
      window.addEventListener('touchstart', releaseRestoration, { passive: true, once: true });
      window.addEventListener('pointerdown', releaseRestoration, { passive: true, once: true });
      window.addEventListener('keydown', releaseRestoration, { once: true });

      rafId = requestAnimationFrame(() => {
        if (Math.abs(window.scrollY - savedY) > 2) {
          applyScroll();
        }
        timerId = window.setTimeout(() => {
          if (Math.abs(window.scrollY - savedY) > 2) {
            applyScroll();
          }
          releaseRestoration();
        }, 80);
      });

      return releaseRestoration;
    }

    if (navigationType === 'REPLACE' && pathname === prevPathname) {
      activeKeyRef.current = key;
      writeStoredScroll(key, window.scrollY, scrollPositionsRef.current);
      return undefined;
    }

    isRestoringRef.current = true;
    activeKeyRef.current = key;

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'instant' });
        writeStoredScroll(key, window.scrollY, scrollPositionsRef.current);
        rafId = requestAnimationFrame(() => {
          isRestoringRef.current = false;
        });
        return () => {
          isRestoringRef.current = false;
          if (rafId !== undefined) cancelAnimationFrame(rafId);
        };
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    writeStoredScroll(key, 0, scrollPositionsRef.current);
    rafId = requestAnimationFrame(() => {
      isRestoringRef.current = false;
    });

    return () => {
      isRestoringRef.current = false;
      if (rafId !== undefined) cancelAnimationFrame(rafId);
    };
  }, [location.key, location.pathname, location.hash, navigationType]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F2EFE8] text-[#171A1B]">
      <Header />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <FloatingContactActions />
    </div>
  );
}
