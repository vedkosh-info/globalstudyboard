'use client';

import { useEffect, useState } from 'react';
import { ChevronUp, Menu, MessageSquarePlus } from 'lucide-react';
import FeedbackButton from '@/components/FeedbackButton';

const GOOGLE_URL = 'https://www.google.com/preferences/source?q=globalstudyboard.com';
const SCROLL_SHOW = 300;

/**
 * Quick links, always visible in the bottom-right corner — no group button to
 * open first (same design as BharatBoard's dock, December 2026). Each is an
 * icon only: faded at rest so it stays out of the way of the content, fully
 * visible on hover, keyboard focus or tap, with a light halo so the lines read
 * over any background (styles/globals.css, `.gsb-dock-item`). The 44px box is
 * the touch target; the name is in the sr-only text and the hover tooltip.
 *  - Back to top: only once the page is scrolled, and only here, so there is
 *    never a second up-arrow.
 *  - Feedback: opens the feedback window; "Report an issue" is its other tab.
 *  - Menu: below 1024px only, where the header shows the menu button; opens
 *    the same mobile menu.
 *  - Prefer on Google: desktop only.
 * Recent pages and Tools were removed from the dock (owner, December 2026):
 * recent pages is a collapsed "Recently viewed" section in the footer, and
 * Tools stays in the header, the strip under it, the menu and the footer.
 * The Android app link lives in the strip, the menu and the footer too.
 */
export default function FabDock() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      setScrolled(window.scrollY > SCROLL_SHOW);
      ticking = false;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);


  return (
    <nav aria-label="Quick links" className="gsb-dock no-print">
      {scrolled && (
        <button
          type="button"
          className="gsb-dock-item"
          title="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <ChevronUp size={26} strokeWidth={2.25} aria-hidden="true" />
          <span className="sr-only">Back to top</span>
        </button>
      )}
      <button
        type="button"
        className="gsb-dock-item gsb-dock-mobile"
        title="Menu"
        aria-controls="mobile-menu-panel"
        onClick={() => document.dispatchEvent(new CustomEvent('gsb:openMobileMenu'))}
      >
        <Menu size={22} strokeWidth={2.25} aria-hidden="true" />
        <span className="sr-only">Open menu</span>
      </button>
      <FeedbackButton kind="suggestion" className="gsb-dock-item" title="Share feedback or report an issue">
        <MessageSquarePlus size={23} strokeWidth={2} aria-hidden="true" />
        <span className="sr-only">Share feedback or report an issue</span>
      </FeedbackButton>
      {/* Desktop only. */}
      <a
        href={GOOGLE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="gsb-dock-item gsb-dock-desktop"
        title="Prefer GlobalStudyBoard on Google"
      >
        <span className="gsb-dock-g" aria-hidden="true">G</span>
        <span className="sr-only">Prefer GlobalStudyBoard on Google (opens in a new tab)</span>
      </a>
    </nav>
  );
}
