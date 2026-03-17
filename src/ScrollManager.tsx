import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// Take over scroll restoration from the browser
if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

const STORAGE_KEY = (key: string) => `scroll_pos:${key}`;

export default function ScrollManager() {
  const { key } = useLocation();
  const navType = useNavigationType();

  // On navigation: scroll to top (PUSH) or restore saved position (POP)
  useEffect(() => {
    if (navType === 'POP') {
      const saved = sessionStorage.getItem(STORAGE_KEY(key));
      if (saved) {
        // rAF x2: first frame commits layout, second is safe to scroll
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            window.scrollTo({ top: parseInt(saved, 10), behavior: 'instant' });
          });
        });
      } else {
        window.scrollTo(0, 0);
      }
    } else {
      // PUSH or REPLACE → always start at the top
      window.scrollTo(0, 0);
    }
  }, [key, navType]);

  // Save scroll position when leaving the current page
  useEffect(() => {
    const save = () => sessionStorage.setItem(STORAGE_KEY(key), String(window.scrollY));
    // cleanup runs just before the next effect (i.e. when key changes = navigating away)
    return save;
  }, [key]);

  return null;
}
