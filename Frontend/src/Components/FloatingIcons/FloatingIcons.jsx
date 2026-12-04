import React, { useEffect, useRef, useState } from "react";
import "./FloatingIcons.css";

/* ---------------------------------
   Contact number
--------------------------------- */
const CONTACT = {
  display: "+91 832 898 2394",
  tel: "+918328982394",
  wa: "918328982394",
};

const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hello! I would like to get more information."
);

const CALL_HREF = `tel:${CONTACT.tel}`;
const WHATSAPP_HREF = `https://wa.me/${CONTACT.wa}?text=${WHATSAPP_MESSAGE}`;

/* Show the scroll-to-top button after this many px */
const SHOW_AFTER = 300;

/* ---------------------------------
   Icons
--------------------------------- */
const PhoneIcon = () => (
  <svg
    className="FloatingIcons__svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 0 0-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg
    className="FloatingIcons__svg FloatingIcons__svg--wa"
    viewBox="0 0 32 32"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M16.002 3C8.832 3 3 8.832 3 16.002c0 2.293.6 4.53 1.738 6.498L3 29l6.678-1.752A12.94 12.94 0 0 0 16.002 29C23.17 29 29 23.17 29 16.002 29 8.832 23.17 3 16.002 3zm0 23.79a10.74 10.74 0 0 1-5.482-1.5l-.393-.234-3.963 1.04 1.058-3.863-.256-.408a10.74 10.74 0 0 1-1.652-5.823c0-5.948 4.84-10.788 10.788-10.788 2.882 0 5.59 1.123 7.628 3.162a10.72 10.72 0 0 1 3.16 7.626c0 5.948-4.84 10.788-10.788 10.788zm5.918-8.084c-.324-.162-1.918-.946-2.215-1.054-.297-.108-.513-.162-.73.162-.216.324-.837 1.054-1.026 1.27-.189.216-.378.243-.702.081-.324-.162-1.368-.504-2.606-1.608-.963-.86-1.614-1.922-1.803-2.246-.189-.324-.02-.499.142-.66.146-.146.324-.378.486-.567.162-.189.216-.324.324-.54.108-.216.054-.405-.027-.567-.081-.162-.73-1.756-1-2.404-.263-.632-.53-.546-.73-.556l-.622-.011c-.216 0-.567.081-.864.405-.297.324-1.134 1.108-1.134 2.702 0 1.594 1.161 3.134 1.323 3.35.162.216 2.285 3.49 5.535 4.893.773.334 1.377.533 1.848.682.777.247 1.484.212 2.043.129.623-.093 1.918-.784 2.188-1.541.27-.757.27-1.406.189-1.541-.081-.135-.297-.216-.621-.378z" />
  </svg>
);

const ArrowUpIcon = () => (
  <svg
    className="FloatingIcons__svg FloatingIcons__svg--arrow"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="12" y1="19" x2="12" y2="5" />
    <polyline points="5 12 12 5 19 12" />
  </svg>
);

/* ---------------------------------
   Helpers
--------------------------------- */
const isPageScroller = (el) =>
  !el ||
  el === window ||
  el === document ||
  el === document.documentElement ||
  el === document.body;

/* Reads scroll position of either the window or a custom scroll container */
const getMetrics = (el) => {
  if (isPageScroller(el)) {
    const doc = document.documentElement;
    const body = document.body;
    const top = window.scrollY || doc.scrollTop || body.scrollTop || 0;
    const height = Math.max(doc.scrollHeight, body.scrollHeight);
    return { top, max: height - window.innerHeight };
  }
  return { top: el.scrollTop, max: el.scrollHeight - el.clientHeight };
};

/* Only treat big containers as "the page scroller" (ignores sliders, textareas, etc.) */
const isMainScroller = (el) =>
  el.scrollHeight - el.clientHeight > 200 &&
  el.clientHeight >= window.innerHeight * 0.5;

/* Smooth ease in/out */
const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/* Finds every element that is currently scrolled down */
const getScrolledElements = (preferred) => {
  const list = new Set();

  const pageEl = document.scrollingElement || document.documentElement;
  list.add(pageEl);
  list.add(document.documentElement);
  list.add(document.body);

  if (preferred) list.add(preferred);

  document.querySelectorAll("body *").forEach((el) => {
    if (el.scrollTop > 0) list.add(el);
  });

  return Array.from(list).filter((el) => el && el.scrollTop > 0);
};

/* ---------------------------------
   Component
--------------------------------- */
const FloatingIcons = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  /* The element that is actually scrolling (null = window) */
  const scrollerRef = useRef(null);

  /* Running scroll-to-top animation (frame id + cleanup) */
  const animRef = useRef({ frame: 0, stop: null });

  /* Scroll visibility (works for window AND inner containers) */
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const { top } = getMetrics(scrollerRef.current);
      setShowScrollTop(top > SHOW_AFTER);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const handleScroll = (event) => {
      const target = event.target;

      if (isPageScroller(target)) {
        scrollerRef.current = null;
      } else if (target instanceof Element && isMainScroller(target)) {
        scrollerRef.current = target;
      } else {
        return; // small inner scroller, ignore
      }

      schedule();
    };

    update();

    /* capture = true catches scroll events from ANY container */
    document.addEventListener("scroll", handleScroll, {
      passive: true,
      capture: true,
    });
    window.addEventListener("resize", schedule);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      document.removeEventListener("scroll", handleScroll, { capture: true });
      window.removeEventListener("resize", schedule);
      if (animRef.current.stop) animRef.current.stop();
    };
  }, []);

  /* Bottom -> top smooth scroll */
  const scrollToTop = () => {
    /* Stop any animation already running */
    if (animRef.current.stop) animRef.current.stop();

    /* If the site uses Lenis smooth-scroll, let it handle the scroll */
    if (window.lenis && typeof window.lenis.scrollTo === "function") {
      window.lenis.scrollTo(0, { duration: 1.2 });
      return;
    }

    const elements = getScrolledElements(scrollerRef.current);
    if (!elements.length) return;

    const starts = elements.map((el) => el.scrollTop);
    const farthest = Math.max(...starts);

    /* Respect "reduce motion" -> jump instantly */
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    /* Disable CSS scroll-behavior while we animate, so it can't fight us */
    const html = document.documentElement;
    const body = document.body;
    const prevHtml = html.style.scrollBehavior;
    const prevBody = body.style.scrollBehavior;
    html.style.scrollBehavior = "auto";
    body.style.scrollBehavior = "auto";

    const setPosition = (ratio) => {
      elements.forEach((el, i) => {
        const value = Math.round(starts[i] * (1 - ratio));
        if (el === html || el === body || el === document.scrollingElement) {
          window.scrollTo(0, value);
        }
        el.scrollTop = value;
      });
    };

    let cancelled = false;

    const cleanup = () => {
      cancelled = true;
      cancelAnimationFrame(animRef.current.frame);
      window.removeEventListener("wheel", cleanup);
      window.removeEventListener("touchstart", cleanup);
      window.removeEventListener("keydown", cleanup);
      html.style.scrollBehavior = prevHtml;
      body.style.scrollBehavior = prevBody;
      animRef.current.stop = null;
    };

    animRef.current.stop = cleanup;

    if (reduceMotion) {
      setPosition(1);
      cleanup();
      return;
    }

    /* Longer pages take a bit longer, between 0.5s and 1.4s */
    const duration = Math.min(1400, Math.max(500, farthest * 0.25));
    const startTime = performance.now();

    /* If the user scrolls or touches during the animation, stop it */
    window.addEventListener("wheel", cleanup, { passive: true });
    window.addEventListener("touchstart", cleanup, { passive: true });
    window.addEventListener("keydown", cleanup);

    const step = (now) => {
      if (cancelled) return;

      const t = Math.min(1, (now - startTime) / duration);
      setPosition(easeInOutCubic(t));

      if (t < 1) {
        animRef.current.frame = requestAnimationFrame(step);
      } else {
        cleanup();
      }
    };

    animRef.current.frame = requestAnimationFrame(step);
  };

  return (
    <aside className="FloatingIcons" aria-label="Floating quick actions">
      {/* Scroll to top (transparent background, only arrow) */}
      <div
        className={`FloatingIcons__item FloatingIcons__item--scroll ${
          showScrollTop ? "FloatingIcons__item--visible" : ""
        }`}
      >
        <button
          type="button"
          className="FloatingIcons__btn FloatingIcons__btn--scroll"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          tabIndex={showScrollTop ? 0 : -1}
        >
          <ArrowUpIcon />
        </button>
      </div>

      {/* Call */}
      <div
        className="FloatingIcons__item FloatingIcons__item--call"
        style={{ "--enter": 1 }}
      >
        <a
          href={CALL_HREF}
          className="FloatingIcons__btn FloatingIcons__btn--call"
          aria-label={`Call ${CONTACT.display}`}
        >
          <PhoneIcon />
        </a>
      </div>

      {/* WhatsApp */}
      <div
        className="FloatingIcons__item FloatingIcons__item--whatsapp"
        style={{ "--enter": 2 }}
      >
        <a
          href={WHATSAPP_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className="FloatingIcons__btn FloatingIcons__btn--whatsapp"
          aria-label={`Chat on WhatsApp ${CONTACT.display}`}
        >
          <WhatsAppIcon />
        </a>
      </div>
    </aside>
  );
};

export default FloatingIcons;