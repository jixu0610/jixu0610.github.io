'use client';
import { useEffect } from 'react';

/**
 * Injected into <head> to prevent theme flash on load.
 * Reads `theme` from localStorage and sets data-theme on <html>.
 */
export default function ThemeScript() {
  // This runs only on mount on the client, no SSR needed
  useEffect(() => {
    // nothing — the inline script below handles it
  }, []);

  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `(function(){try{var s=window.localStorage.getItem('theme');var r=(s==='light'||s==='dark')?s:(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.dataset.theme=r;document.documentElement.style.colorScheme=r;}catch(e){}})();`,
      }}
    />
  );
}
