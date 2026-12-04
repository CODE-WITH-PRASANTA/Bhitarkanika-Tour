import React, { useEffect, useRef, useState } from "react";
import "./AboutkanikaTour.css";
import aboutImg1 from "../../assets/aboutpage-1.png";
import aboutImg2 from "../../assets/aboutpage-2.png";

/* ---------- Animated counter hook ---------- */
const useCounter = (end, start, duration = 2200) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime = null;
    let frame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      setCount(Math.floor(eased * end));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [end, start, duration]);

  return count;
};

const Counter = ({ end, suffix = "", start }) => {
  const value = useCounter(end, start);
  return (
    <>
      {value}
      {suffix}
    </>
  );
};

/* ---------- Icons ---------- */
const BoatIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M3 14h18l-2.5 4.5h-13L3 14Z" />
    <path d="M7 14V9h10v5M12 9V5" />
    <path d="M3 21.5c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1" />
  </svg>
);

const UsersIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" />
    <path d="M16 4.8a3.5 3.5 0 0 1 0 6.4M17.5 14.4c2.4.7 4 2.800 4 5.600" />
  </svg>
);

const PinIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 21.5S5 15.2 5 10a7 7 0 0 1 14 0c0 5.2-7 11.5-7 11.5Z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);

/* ---------- Decorative leaf (background) ---------- */
const Leaf = ({ className }) => (
  <svg
    className={`AboutkanikaTour__leaf ${className}`}
    viewBox="0 0 100 150"
    aria-hidden="true"
  >
    <path
      className="AboutkanikaTour__leaf-body"
      d="M50 4C88 34 96 92 50 146C4 92 12 34 50 4Z"
    />
    <path
      className="AboutkanikaTour__leaf-vein"
      d="M50 14V146M50 52L72 34M50 52L28 34M50 84L76 64M50 84L24 64M50 114L70 98M50 114L30 98"
    />
  </svg>
);

const features = [
  "Boat Safari",
  "Saltwater Crocodile",
  "Gahirmatha & Habalikhati",
  "Mangrove Forest",
  "White Crocodile",
  "Kingfisher Bird",
];

const AboutkanikaTour = () => {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`AboutkanikaTour ${inView ? "AboutkanikaTour--visible" : ""}`}
    >
      {/* ---------- BACKGROUND DECOR ---------- */}
      <div className="AboutkanikaTour__bg" aria-hidden="true">
        <span className="AboutkanikaTour__bg-glow AboutkanikaTour__bg-glow--one" />
        <span className="AboutkanikaTour__bg-glow AboutkanikaTour__bg-glow--two" />
        <span className="AboutkanikaTour__bg-dots" />

        <Leaf className="AboutkanikaTour__leaf--one" />
        <Leaf className="AboutkanikaTour__leaf--two" />
        <Leaf className="AboutkanikaTour__leaf--three" />
        <Leaf className="AboutkanikaTour__leaf--four" />
        <Leaf className="AboutkanikaTour__leaf--five" />
        <Leaf className="AboutkanikaTour__leaf--six" />
        <Leaf className="AboutkanikaTour__leaf--seven" />
      </div>

      <div className="AboutkanikaTour__container">
        {/* ---------- LEFT : ARCH COLLAGE ---------- */}
        <div className="AboutkanikaTour__visual">
          <span className="AboutkanikaTour__halo" aria-hidden="true" />
          <span className="AboutkanikaTour__arch-line" aria-hidden="true" />
          <span className="AboutkanikaTour__dots" aria-hidden="true" />

          {/* main arch image */}
          <figure className="AboutkanikaTour__arch">
            <img
              src={aboutImg1}
              alt="Bhitarkanika mangrove boat safari"
              loading="lazy"
            />
          </figure>

          {/* second image */}
          <figure className="AboutkanikaTour__mini">
            <img
              src={aboutImg2}
              alt="Spotted deer in Bhitarkanika"
              loading="lazy"
            />
            <figcaption>Spotted Deer</figcaption>
          </figure>

          {/* rotating stamp */}
          <div className="AboutkanikaTour__stamp" aria-hidden="true">
            <svg className="AboutkanikaTour__stamp-text" viewBox="0 0 120 120">
              <defs>
                <path
                  id="AboutkanikaTourCircle"
                  d="M60 60m-45 0a45 45 0 1 1 90 0a45 45 0 1 1-90 0"
                />
              </defs>
              <text>
                <textPath href="#AboutkanikaTourCircle" textLength="278">
                  EXPLORE BHITARKANIKA • BOAT SAFARI •
                </textPath>
              </text>
            </svg>
            <span className="AboutkanikaTour__stamp-icon">
              <BoatIcon />
            </span>
          </div>

          {/* location chip */}
          <div className="AboutkanikaTour__chip">
            <span className="AboutkanikaTour__chip-icon">
              <PinIcon />
            </span>
            Bhitarkanika, Odisha
          </div>

          {/* experience card */}
          <div className="AboutkanikaTour__years">
            <strong>
              <Counter end={25} start={inView} />
            </strong>
            <span>
              Years Of
              <br />
              Experience
            </span>
          </div>

          {/* clients card */}
          <div className="AboutkanikaTour__clients">
            <span className="AboutkanikaTour__clients-icon">
              <UsersIcon />
            </span>
            <span className="AboutkanikaTour__clients-text">
              <strong>
                <Counter end={5000} suffix="+" start={inView} />
              </strong>
              <span>Happy Clients</span>
            </span>
          </div>
        </div>

        {/* ---------- RIGHT : CONTENT ---------- */}
        <div className="AboutkanikaTour__content">
          <span className="AboutkanikaTour__eyebrow AboutkanikaTour__reveal AboutkanikaTour__delay-1">
            Bhitarkanika Boat Service
          </span>

          <h2 className="AboutkanikaTour__title AboutkanikaTour__reveal AboutkanikaTour__delay-2">
            We Provide The Best{" "}
            <span className="AboutkanikaTour__title-accent">Bhitarkanika</span>{" "}
            Tour &amp; Boat Services.
          </h2>

          <p className="AboutkanikaTour__text AboutkanikaTour__reveal AboutkanikaTour__delay-3">
            Discover the breathtaking beauty of Bhitarkanika, Odisha, with
            Bhitarkanika Boat Service. Cruise through winding mangrove
            waterways and explore a remarkable habitat known for its saltwater
            crocodiles, spotted deer and diverse birdlife. Every journey is a
            chance to connect with nature and take home unforgettable memories.
          </p>

          <ul className="AboutkanikaTour__features AboutkanikaTour__reveal AboutkanikaTour__delay-4">
            {features.map((item) => (
              <li key={item} className="AboutkanikaTour__feature">
                {item}
              </li>
            ))}
          </ul>

          <div className="AboutkanikaTour__actions AboutkanikaTour__reveal AboutkanikaTour__delay-5">
           
            <a
              href="tel:+918328982394"
              className="AboutkanikaTour__btn AboutkanikaTour__btn--outline"
            >
              +91 832 898 2394
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutkanikaTour;