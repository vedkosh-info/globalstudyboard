'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

function mark(node: ParentNode) {
  node.querySelectorAll('a[href]').forEach((anchor) => {
    if (!(anchor instanceof HTMLAnchorElement)) return;
    const href = anchor.getAttribute('href') ?? '';
    if (href.startsWith('/') || href.startsWith('https://www.globalstudyboard.com') || href.startsWith('https://globalstudyboard.com')) {
      anchor.setAttribute('data-google-vignette', 'false');
    }
  });
}

/**
 * Vignette ads open full-screen between page loads, including on the first
 * menu tap. Google's opt-out is this attribute on the anchor. Internal links
 * are marked as they appear, so a health vignette is not the menu.
 */
export default function VignetteOptOut() {
  const pathname = usePathname();

  useEffect(() => {
    mark(document);
    const observer = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (node instanceof HTMLAnchorElement) mark(node.parentElement ?? document);
          else if (node instanceof Element) mark(node);
        });
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
