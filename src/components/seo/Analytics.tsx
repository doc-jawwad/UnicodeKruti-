'use client';

import { useEffect } from 'react';
import { flushAnalyticsQueue } from '@/lib/analytics/track';

/**
 * Third-party analytics — injected only after idle / first interaction, always
 * with `async` so they never block parsing or contend with LCP.
 */
export default function Analytics() {
  const gaId = 'G-7T23Q589J0';
  const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID || 'xjq5psm0fo';

  useEffect(() => {
    let cancelled = false;
    let idleId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    let loaded = false;

    const loadAsyncScript = (src: string, id: string) => {
      if (document.getElementById(id)) return;
      const el = document.createElement('script');
      el.id = id;
      el.src = src;
      el.async = true;
      document.head.appendChild(el);
    };

    const enable = () => {
      if (cancelled || loaded) return;
      loaded = true; if ((window as Window & { gtag?: unknown }).gtag) flushAnalyticsQueue();

      if (clarityId) {
        // Official Clarity bootstrap — remote tag is loaded with async=true.
        type ClarityFn = ((...args: unknown[]) => void) & { q?: unknown[] };
        const w = window as Window & { clarity?: ClarityFn };
        if (!w.clarity) {
          const queue: unknown[] = [];
          const stub = ((...args: unknown[]) => {
            queue.push(args);
          }) as ClarityFn;
          stub.q = queue;
          w.clarity = stub;
        }
        loadAsyncScript(
          `https://www.clarity.ms/tag/${clarityId}`,
          'clarity-tag'
        );
      }

      if (gaId && !(window as Window & { gtag?: unknown }).gtag) {
        const g = window as Window & {
          dataLayer?: unknown[];
          // Typed loosely so the stub can accept Google's Arguments-object pattern.
          gtag?: (...args: unknown[]) => void;
        };
        g.dataLayer = g.dataLayer || [];
        // Google’s bootstrap: push the Arguments object, not a rest-params Array.
        // gtag.js only processes Arguments-object dataLayer entries; Array pushes
        // (from `...args` / webpack Array.from) never become /g/collect hits.
        g.gtag = function () {
          // eslint-disable-next-line prefer-rest-params -- must push Arguments, not an Array
          g.dataLayer!.push(arguments);
        };
        g.gtag('js', new Date());
        g.gtag('consent', 'default', { analytics_storage: 'granted' }); g.gtag('config', gaId);
        // Flush queued custom events only — do not send a second page_view.
        flushAnalyticsQueue();
        loadAsyncScript(
          `https://www.googletagmanager.com/gtag/js?id=${gaId}`,
          'ga4-tag'
        );
      }
    };

    const onInteract = () => enable();
    window.addEventListener('pointerdown', onInteract, {
      once: true,
      passive: true,
    });
    window.addEventListener('keydown', onInteract, { once: true });

    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(enable, { timeout: 5000 });
    } else {
      timeoutId = setTimeout(enable, 3000);
    }

    return () => {
      cancelled = true;
      window.removeEventListener('pointerdown', onInteract);
      window.removeEventListener('keydown', onInteract);
      if (
        idleId !== undefined &&
        typeof window.cancelIdleCallback === 'function'
      ) {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== undefined) clearTimeout(timeoutId);
    };
  }, [gaId, clarityId]);

  return null;
}
