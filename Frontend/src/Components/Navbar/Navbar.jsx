import React, { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  ChevronDown,
  Headset,
  ArrowUpRight,
  Menu,
  X,
  Compass,
} from "lucide-react";

import logo from "../../assets/mlogo.png";
import "./Navbar.css";

const services = [
  { title: "Boat Safari Service", path: "/services/boat-service" },
  { title: "Migratory Birds Point", path: "/services/migratory-birds-point" },
  { title: "Saltwater Crocodiles", path: "/services/saltwater-crocodiles" },
  { title: "Mangrove Forests", path: "/services/mangrove-forests" },
  { title: "Sky Walk", path: "/services/sky-walk" },
  { title: "Deer", path: "/services/deer" },
  { title: "White Crocodile (Gori)", path: "/services/white-crocodile" },
  { title: "Jungle Trekking", path: "/services/jungle-trekking" },
  { title: "Museum", path: "/services/museum" },
  { title: "Narrow Creek", path: "/services/narrow-creek" },
  { title: "Olive Ridley Turtles", path: "/services/olive-ridley-turtles" },
  { title: "Sea Food", path: "/services/sea-food" },
  {
    title: "Hunting Tower",
    subtitle: "Built by the Kanika Royal Family",
    path: "/services/hunting-tower",
  },
];

const links = [
  { title: "Home", path: "/", end: true },
  { title: "About", path: "/about" },
  { title: "Gallery", path: "/gallery" },
  { title: "Blog", path: "/blog" },
  { title: "FAQ", path: "/faq" },
  { title: "Contact Us", path: "/contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock background scroll on mobile when drawer is open + close on Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setServicesOpen(false);
      }
    };

    if (menuOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    setServicesOpen(false);
  };

  const handleToggleMenu = () => {
    setMenuOpen((prev) => {
      const next = !prev;
      if (!next) {
        setServicesOpen(false);
      }
      return next;
    });
  };

  return (
    <header className={`navbar ${isScrolled ? "is-scrolled" : ""}`}>
      <div className="navbar-container">
        {/* Logo (left corner) */}
        <Link
          to="/"
          className="navbar-logo"
          onClick={closeMenu}
          aria-label="Bhitarkanika Boat Service Home"
        >
          <img
            src={logo}
            alt="Bhitarkanika Boat Service"
            className="navbar-logo-image"
          />
        </Link>

        {/* Navigation */}
        <nav
          className={`navbar-navigation ${
            menuOpen ? "navbar-navigation-open" : ""
          }`}
          aria-label="Main navigation"
        >
          <div className="navbar-links">
            {links.slice(0, 2).map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.end}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `navbar-link ${isActive ? "navbar-link-active" : ""}`
                }
              >
                {link.title}
              </NavLink>
            ))}

            {/* Highlighted Services Dropdown */}
            <div
              className={`navbar-services ${
                servicesOpen ? "navbar-services-open" : ""
              }`}
              onMouseEnter={() => {
                if (window.matchMedia("(min-width: 993px)").matches) {
                  setServicesOpen(true);
                }
              }}
              onMouseLeave={() => {
                if (window.matchMedia("(min-width: 993px)").matches) {
                  setServicesOpen(false);
                }
              }}
            >
              <button
                type="button"
                className={`navbar-services-trigger ${
                  servicesOpen ? "is-active" : ""
                }`}
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => setServicesOpen((prev) => !prev)}
              >
                <Compass size={15} className="navbar-explore-icon" />
                <span>Explore Bhitarkanika</span>
                <ChevronDown size={15} className="navbar-chevron" />
              </button>

              <div className="navbar-services-dropdown">
                <div className="navbar-dropdown-heading">
                  <span className="navbar-dropdown-label">
                    EXPLORE BHITARKANIKA
                  </span>
                  <h3>Our Services</h3>
                </div>

                <div className="navbar-services-list">
                  {services.map((service) => (
                    <Link
                      key={service.path}
                      to={service.path}
                      className="navbar-service-link"
                      onClick={closeMenu}
                    >
                      <span className="navbar-service-text">
                        <span className="navbar-service-title">
                          {service.title}
                        </span>

                        {service.subtitle && (
                          <span className="navbar-service-subtitle">
                            {service.subtitle}
                          </span>
                        )}
                      </span>

                      <ArrowUpRight
                        size={14}
                        className="navbar-service-arrow"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {links.slice(2).map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `navbar-link ${isActive ? "navbar-link-active" : ""}`
                }
              >
                {link.title}
              </NavLink>
            ))}

            {/* Mobile Actions in Drawer */}
            <div className="navbar-mobile-actions">
              <a
                href="tel:+918328982394"
                className="navbar-support navbar-support--mobile"
                aria-label="Call our 24/7 support hotline"
              >
                <span className="navbar-support-icon">
                  <Headset size={22} strokeWidth={1.7} />
                </span>
                <span className="navbar-support-text">
                  <span className="navbar-support-label">24/7 Hotline</span>
                  <span className="navbar-support-number">
                    +91 832 898 2394
                  </span>
                </span>
              </a>

              <Link
                to="/contact"
                className="navbar-book-button navbar-book-button--mobile"
                onClick={closeMenu}
              >
                <span>Book Your Boat</span>
                <span className="navbar-book-icon">
                  <ArrowUpRight size={18} />
                </span>
              </Link>
            </div>
          </div>
        </nav>

        {/* Right Side */}
        <div className="navbar-right">
          <a
            href="tel:+918328982394"
            className="navbar-support"
            aria-label="Call our 24/7 support hotline"
          >
            <span className="navbar-support-icon">
              <Headset size={27} strokeWidth={1.7} />
            </span>

            <span className="navbar-support-text">
              <span className="navbar-support-label">24/7 Hotline</span>
              <span className="navbar-support-number">
                +91 832 898 2394
              </span>
            </span>
          </a>

          <Link
            to="/contact"
            className="navbar-book-button"
            onClick={closeMenu}
          >
            <span>Book Your Boat</span>
            <span className="navbar-book-icon">
              <ArrowUpRight size={18} />
            </span>
          </Link>
        </div>

        {/* Mobile Menu / Close Button */}
        <button
          type="button"
          className={`navbar-mobile-toggle ${menuOpen ? "is-open" : ""}`}
          onClick={handleToggleMenu}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
    </header>
  );
};

export default Navbar;