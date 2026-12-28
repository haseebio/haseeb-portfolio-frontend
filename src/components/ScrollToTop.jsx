// src/components/ScrollToTop.jsx
import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// Scroll to top on new navigation. On back/forward (POP) leave the position
// to the browser so returning from a project page lands where the visitor was.
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const navType = useNavigationType();

  useEffect(() => {
    if (navType === 'POP' || hash) return;
    window.scrollTo(0, 0);
  }, [pathname, hash, navType]);

  return null;
}