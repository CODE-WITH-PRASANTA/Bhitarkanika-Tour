import React, { useEffect, useState } from "react";
import "./WhiteCrocodile.css";
import EnquireNow from "../../Components/EnquireNow/EnquireNow";

import whiteCrocOne from "../../assets/white-crocodile-1.png";
import whiteCrocTwo from "../../assets/white-crocodile-2.png";
import whiteCrocThree from "../../assets/white-crocodile-3.png";
import whiteCrocFour from "../../assets/white-crocodile-4.png";
import whiteCrocFive from "../../assets/white-crocodile-5.png";
import whiteCrocSix from "../../assets/white-crocodile-6.png";

// ============================================
// WHATSAPP SETTINGS
// ============================================

const WHATSAPP_NUMBER = "918328982394";
const WHATSAPP_DISPLAY = "+91 83289 82394";
const GENERAL_MESSAGE =
  "Hello Bhitarkanika Boat Booking! I would like to know about white crocodile safari availability and today's tide timings.";

const whatsappLink = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

// ============================================
// ICONS
// ============================================

const ICONS = {
  pin: (
    <>
      <path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 20a6 6 0 0 1 12 0" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M17 14.5a5 5 0 0 1 4 5.5" />
    </>
  ),
};

const Icon = ({ name }) => (
  <svg
    className="WhiteCrocodile__icon"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {ICONS[name]}
  </svg>
);

const WaIcon = () => (
  <svg
    className="WhiteCrocodile__waIcon"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M20.52 3.48A11.86 11.86 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.6 5.95L0 24l6.3-1.65a11.9 11.9 0 0 0 5.74 1.46h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.43-8.43zM12.05 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.87 9.87 0 0 1-1.52-5.27c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.45 9.9-9.9 9.9zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z" />
  </svg>
);

const WhatsAppLink = ({ message = GENERAL_MESSAGE, className, children }) => (
  <a
    className={className}
    href={whatsappLink(message)}
    target="_blank"
    rel="noopener noreferrer"
  >
    {children}
  </a>
);

// ============================================
// DATA
// ============================================

const galleryImages = [
  {
    src: whiteCrocOne,
    title: "Rare Leucistic White Crocodile Basking",
    location: "Dangmal Research Enclosure",
    category: "Gori & Offspring Lineage",
  },
  {
    src: whiteCrocTwo,
    title: "Albino Estuarine Hatchling Pool",
    location: "Captive Rearing Facility",
    category: "Conservation Hub",
  },
  {
    src: whiteCrocThree,
    title: "White Crocodile on Riverbed Mudflat",
    location: "Dangmal Core Tidal Bank",
    category: "Estuarine Sighting",
  },
  {
    src: whiteCrocFour,
    title: "Sub-Adult Leucistic Estuarine Crocodile",
    location: "Suajore Tidal Channel",
    category: "Wild Bloodline",
  },
  {
    src: whiteCrocFive,
    title: "Gori Memorial Research Exhibit",
    location: "Dangmal Wildlife Interpretation Centre",
    category: "Sanctuary Legend",
  },
  {
    src: whiteCrocSix,
    title: "Pale Morph Basking in Direct Sun",
    location: "Bhitarkanika Freshwater Pool",
    category: "Delta Bio-Reserve",
  },
];

const navTabs = [
  { id: "white-croc-safari", label: "White Crocodile Safaris" },
  { id: "leucism-guide", label: "Gori & Genetics Guide" },
  { id: "book-safari", label: "Book Crocodile Safari" },
  { id: "white-croc-gallery", label: "White Croc Gallery" },
];

const heroStats = [
  { value: "Leucistic", label: "Rare Pale Morph" },
  { value: "3 – 3.5 hrs", label: "Safari Slot" },
  { value: "Oct – Feb", label: "Best Safari Season" },
  { value: "18 Seater", label: "Authorized Boats" },
];

const safariPackages = [
  {
    tag: "SIGNATURE TOUR",
    title: "Dangmal Research & White Croc Expedition",
    route:
      "Khola Jetty → Dangmal Island Pier → Captive Breeding Facility → Suajore Creek",
    duration: "3 to 3.5 Hours",
    highlights:
      "Exclusive guided viewing of captive and wild leucistic (white) estuarine crocodiles, offspring of the famous 'Gori', museum tour, and creek cruising.",
    capacity: "18 Seater Authorized Boat",
  },
  {
    tag: "CONSERVATION FOCUS",
    title: "Captive Rearing & Hatchery Trail",
    route:
      "Khola Ghat → Dangmal Interpretive Centre → Incubation Pools → Core Glades",
    duration: "3 to 3.5 Hours",
    highlights:
      "In-depth educational walkthrough of the Forest Department's egg incubation programs, white morph conservation biology, and white croc enclosure.",
    capacity: "18 Seater Eco-Boat + Certified Forest Naturalist",
  },
  {
    tag: "DELTA WILD TRACK",
    title: "Core Creek Pale-Morph Expedition",
    route: "Khola Gate → Dangmal Creek → Core Tidal Mudflats → Return",
    duration: "Full Day / 6 Hours (Tide Synchronized)",
    highlights:
      "Track free-roaming wild sub-adults and pale-morph saltwater crocodiles along exposed mudflats during low-tide basking hours.",
    capacity: "18 Seater High-Stability Safari Cruiser",
  },
];

const whiteCrocFAQs = [
  {
    q: "Why does Bhitarkanika have rare white saltwater crocodiles?",
    a: "Bhitarkanika is world-renowned for housing leucistic (hypomelanistic) saltwater crocodiles (Crocodylus porosus). Unlike pure albinos with pink eyes, these rare crocodiles possess reduced melanin producing an ivory-white or pale cream hide with normal dark eyes.",
  },
  {
    q: "Who was 'Gori' and why is she famous in Bhitarkanika?",
    a: "Gori was India's first celebrated captive-reared female white crocodile, hatched in 1975 under the Forest Department's crocodile conservation project in Dangmal. She lived to be over 40 years old, became a global conservation icon, and her lineage is preserved at the research center.",
  },
  {
    q: "Can white crocodiles be seen in the wild creeks as well as enclosures?",
    a: "Yes. While visitors can reliably observe white crocodiles inside the specialized open-air research enclosures at Dangmal, occasional wild-born sub-adult white and pale-phase crocodiles are spotted along the mudflats of Dangmal and Suajore creeks.",
  },
  {
    q: "How does Bhitarkanika Boat Booking arrange this tour?",
    a: "Bhitarkanika Boat Booking provides authorized 18-seater safari crafts departing from Khola Jetty that cruise through core estuarine creeks directly to the Dangmal Forest pier, with dedicated time allocated for the white crocodile facility and nature trails.",
  },
  {
    q: "When is the best season to plan a white crocodile tour?",
    a: "The prime window is from October through February when clear skies encourage long basking sessions on exposed riverbanks. Note that the core park remains closed annually from May 1 to July 31 for the crocodile breeding season.",
  },
];

// ============================================
// COMPONENT
// ============================================

const WhiteCrocodile = () => {
  const [activeTab, setActiveTab] = useState("white-croc-safari");
  const [activeImage, setActiveImage] = useState(null);
  const [faqIndex, setFaqIndex] = useState(0);

  const scrollToTop = () => {
    document.getElementById("white-crocodile")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);

    if (tabId === "leucism-guide") {
      setFaqIndex(0);
    }

    scrollToTop();
  };

  const handleBookPackage = () => {
    handleTabChange("book-safari");
  };

  useEffect(() => {
    if (activeImage === null) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveImage(null);
      }
      if (event.key === "ArrowRight") {
        setActiveImage((current) => (current + 1) % galleryImages.length);
      }
      if (event.key === "ArrowLeft") {
        setActiveImage(
          (current) =>
            (current - 1 + galleryImages.length) % galleryImages.length
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeImage]);

  return (
    <section className="WhiteCrocodile" id="white-crocodile">
      <div className="WhiteCrocodile__layout">
        {/* MAIN CONTENT */}
        <main className="WhiteCrocodile__main" key={activeTab}>
          {/* 1. SAFARI OVERVIEW */}
          {activeTab === "white-croc-safari" && (
            <div className="WhiteCrocodile__viewPane">
              <div className="WhiteCrocodile__eyebrow">
                <span className="WhiteCrocodile__eyebrowLine" />
                <span>BHITARKANIKA BOAT BOOKING • RARE ESTUARINE EXPEDITION</span>
              </div>

              <h1 className="WhiteCrocodile__pageTitle">
                Rare White Crocodiles{" "}
                <span>of Bhitarkanika National Park.</span>
              </h1>

              <p className="WhiteCrocodile__lead">
                Discover one of nature’s rarest wonders aboard authorized
                18-seater cruisers by Bhitarkanika Boat Booking. Journey through
                the tidal mangrove rivers to Dangmal, home to the world's most
                famous genetic lineage of leucistic saltwater crocodiles—including
                the legacy of the legendary white crocodile "Gori" and her
                descendants.
              </p>

              <figure className="WhiteCrocodile__heroFigure">
                <img
                  className="WhiteCrocodile__heroImage"
                  src={whiteCrocOne}
                  alt="Rare leucistic white saltwater crocodile basking in Bhitarkanika"
                />

                <span className="WhiteCrocodile__heroChip">
                  <Icon name="pin" /> Khola · Chandbali
                </span>

                <figcaption className="WhiteCrocodile__heroCaption">
                  <span className="WhiteCrocodile__heroCaptionDot" />
                  <span>
                    Bhitarkanika Boat Booking • 18-Seater Cruisers &amp;
                    Captive Rearing Tours
                  </span>
                </figcaption>
              </figure>

              <div className="WhiteCrocodile__stats">
                {heroStats.map((stat) => (
                  <div key={stat.label} className="WhiteCrocodile__stat">
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>

              {/* HIGHLIGHT PILLARS */}
              <div className="WhiteCrocodile__featureGrid">
                <div className="WhiteCrocodile__specBox">
                  <span className="WhiteCrocodile__specNum">01</span>
                  <h3>Leucistic Wonder</h3>
                  <p>
                    Unlike total albinos, Bhitarkanika's white crocodiles have a
                    natural ivory-pale pigmentation with dark pigmented eyes,
                    making them an evolutionary marvel.
                  </p>
                </div>

                <div className="WhiteCrocodile__specBox">
                  <span className="WhiteCrocodile__specNum">02</span>
                  <h3>Dangmal Breeding Center</h3>
                  <p>
                    Up-close access to open breeding ponds where white
                    crocodiles and hatchlings are preserved and monitored by the
                    Odisha Forest Department.
                  </p>
                </div>

                <div className="WhiteCrocodile__specBox">
                  <span className="WhiteCrocodile__specNum">03</span>
                  <h3>River &amp; Enclosure Tour</h3>
                  <p>
                    Combines 3 to 3.5 hrs scenic boat safaris through
                    crocodile-rich creeks with walking tours through Dangmal's
                    interpretive center and watchtower.
                  </p>
                </div>
              </div>

              {/* SAFARI PACKAGES */}
              <div className="WhiteCrocodile__packageSection">
                <div className="WhiteCrocodile__subHeader">
                  <span>EXPEDITIONS BY BHITARKANIKA BOAT BOOKING</span>
                  <h2>Curated White Crocodile Safari Routes</h2>
                </div>

                <div className="WhiteCrocodile__packageGrid">
                  {safariPackages.map((pkg) => (
                    <div
                      key={pkg.title}
                      className="WhiteCrocodile__packageCard"
                    >
                      <span className="WhiteCrocodile__packageTag">
                        {pkg.tag}
                      </span>
                      <h3>{pkg.title}</h3>
                      <p className="WhiteCrocodile__packageRoute">
                        <strong>Route:</strong> {pkg.route}
                      </p>
                      <div className="WhiteCrocodile__packageMeta">
                        <span>
                          <Icon name="clock" /> {pkg.duration}
                        </span>
                        <span>
                          <Icon name="users" /> {pkg.capacity}
                        </span>
                      </div>
                      <p className="WhiteCrocodile__packageDesc">
                        {pkg.highlights}
                      </p>

                      <div className="WhiteCrocodile__packageActions">
                        <button
                          type="button"
                          className="WhiteCrocodile__pkgBtn"
                          onClick={handleBookPackage}
                        >
                          Book This Safari ↗
                        </button>

                        <WhatsAppLink
                          className="WhiteCrocodile__pkgBtn WhiteCrocodile__pkgBtn--wa"
                          message={`Hello Bhitarkanika Boat Booking! I'm interested in the "${pkg.title}". Please share availability and pricing.`}
                        >
                          <WaIcon /> Ask on WhatsApp
                        </WhatsAppLink>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="WhiteCrocodile__actionBanner">
                <div>
                  <h3>
                    Ready to Witness the White Crocodiles with Bhitarkanika Boat
                    Booking?
                  </h3>
                  <p>
                    Pre-reserve your 18-seater safari vessel from Khola Jetty to
                    guarantee preferred gate manifest clearances, prime tide
                    timings, and expert forest guide allocation (Oct – Feb).
                  </p>
                </div>

                <div className="WhiteCrocodile__bannerActions">
                  <button
                    type="button"
                    className="WhiteCrocodile__btnPrimary"
                    onClick={() => handleTabChange("book-safari")}
                  >
                    Reserve Safari Boat ↗
                  </button>
                  <WhatsAppLink className="WhiteCrocodile__btnWhatsApp">
                    <WaIcon /> Chat on WhatsApp
                  </WhatsAppLink>
                </div>
              </div>
            </div>
          )}

          {/* 2. LEUCISM & GENETICS GUIDE */}
          {activeTab === "leucism-guide" && (
            <div className="WhiteCrocodile__viewPane">
              <div className="WhiteCrocodile__eyebrow">
                <span className="WhiteCrocodile__eyebrowLine" />
                <span>GENETICS, HISTORY &amp; CONSERVATION</span>
              </div>

              <h1 className="WhiteCrocodile__pageTitle">
                Everything Required{" "}
                <span>To Understand the White Crocodile.</span>
              </h1>

              <p className="WhiteCrocodile__lead">
                Explore the conservation history of Gori, the difference between
                albinism and leucism, and guidelines for visiting the breeding
                pools and tidal mudflats.
              </p>

              <div className="WhiteCrocodile__planAccordion">
                {whiteCrocFAQs.map((item, index) => {
                  const isOpen = faqIndex === index;

                  return (
                    <div
                      key={item.q}
                      className={`WhiteCrocodile__planItem ${
                        isOpen ? "is-open" : ""
                      }`}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        className="WhiteCrocodile__planTrigger"
                        onClick={() => setFaqIndex(isOpen ? -1 : index)}
                      >
                        <span className="WhiteCrocodile__planIndex">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="WhiteCrocodile__planQuestion">
                          {item.q}
                        </span>
                        <span className="WhiteCrocodile__planToggle">
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>

                      {isOpen && (
                        <p className="WhiteCrocodile__planAnswer">{item.a}</p>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="WhiteCrocodile__routeBox">
                <h3>Sighting Points &amp; Habitat Highlights</h3>

                <ul>
                  <li>
                    <strong>Dangmal Dedicated White Croc Enclosure:</strong> The
                    primary location housing living descendants of Gori,
                    protected from territorial wild bulls.
                  </li>

                  <li>
                    <strong>Dangmal to Suajore Confluence:</strong> Brackish
                    mangrove riverbanks where rare wild pale-phase estuarine
                    crocodiles occasionally haul out during mid-day low tides.
                  </li>

                  <li>
                    <strong>Interpretation Museum &amp; Skeletal Display:</strong>{" "}
                    Houses the preserved history, skull specimens, and archival
                    records of Bhitarkanika's world-record estuarine reptiles.
                  </li>
                </ul>

                <p className="WhiteCrocodile__routeNote">
                  <strong>Breeding Season Advisory:</strong> The sanctuary
                  remains strictly closed to tourists every year between{" "}
                  <strong>May 1 and July 31</strong> during the nesting season.
                  Advance bookings are advised for peak season (Oct – Feb).
                </p>
              </div>

              <div className="WhiteCrocodile__actionBanner">
                <div>
                  <h3>Planning a Research, Student or Family Tour?</h3>
                  <p>
                    Speak with our dock managers at Bhitarkanika Boat Booking for
                    custom 18-seater safari departures synchronized with low-tide
                    basking periods.
                  </p>
                </div>

                <div className="WhiteCrocodile__bannerActions">
                  <button
                    type="button"
                    className="WhiteCrocodile__btnPrimary"
                    onClick={() => handleTabChange("book-safari")}
                  >
                    Send Safari Inquiry ↗
                  </button>
                  <WhatsAppLink
                    className="WhiteCrocodile__btnWhatsApp"
                    message="Hello Bhitarkanika Boat Booking! I have a question about white crocodile tour availability and timing."
                  >
                    <WaIcon /> Chat on WhatsApp
                  </WhatsAppLink>
                </div>
              </div>
            </div>
          )}

          {/* 3. BOOK CROCODILE SAFARI */}
          {activeTab === "book-safari" && (
            <div className="WhiteCrocodile__viewPane">
              <div className="WhiteCrocodile__eyebrow">
                <span className="WhiteCrocodile__eyebrowLine" />
                <span>BHITARKANIKA BOAT BOOKING • EXPEDITION REGISTRATION</span>
              </div>

              <h1 className="WhiteCrocodile__pageTitle">
                Reserve Your White <span>Crocodile Boat Safari.</span>
              </h1>

              <p className="WhiteCrocodile__lead">
                Submit your expected travel dates and party details.
                Bhitarkanika Boat Booking will coordinate forest gate entry
                clearances, verify daily tide windows, and confirm your
                dedicated 18-seater safari vessel.
              </p>

              <EnquireNow isInline={true} />
            </div>
          )}

          {/* 4. GALLERY */}
          {activeTab === "white-croc-gallery" && (
            <div className="WhiteCrocodile__viewPane">
              <div className="WhiteCrocodile__eyebrow">
                <span className="WhiteCrocodile__eyebrowLine" />
                <span>BHITARKANIKA BOAT BOOKING • FIELD GALLERY</span>
              </div>

              <h1 className="WhiteCrocodile__pageTitle">
                Portraits of the <span>Leucistic Giants.</span>
              </h1>

              <p className="WhiteCrocodile__lead">
                Browse photographs of white crocodiles captured during expeditions
                to the captive research center and wild mangrove creeks of
                Bhitarkanika. Click any photograph to view full-screen details.
              </p>

              <div className="WhiteCrocodile__galleryPageGrid">
                {galleryImages.map((img, index) => (
                  <button
                    key={`${img.title}-${index}`}
                    type="button"
                    className="WhiteCrocodile__galleryPageCard"
                    onClick={() => setActiveImage(index)}
                    aria-label={`View ${img.title}`}
                  >
                    <img src={img.src} alt={img.title} loading="lazy" />

                    <span className="WhiteCrocodile__galleryCardOverlay">
                      <span>{img.category}</span>
                      <span className="WhiteCrocodile__galleryCardTitle">
                        {img.title}
                      </span>
                      <span className="WhiteCrocodile__galleryLocation">
                        <Icon name="pin" /> {img.location}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </main>

        {/* RIGHT SIDEBAR */}
        <aside className="WhiteCrocodile__sidebar">
          {/* NAVIGATION */}
          <div className="WhiteCrocodile__sideBox">
            <div className="WhiteCrocodile__sideTitle">
              <span />
              <h2>Explore Safari Desk</h2>
            </div>

            <nav
              className="WhiteCrocodile__serviceNav"
              aria-label="Explore white crocodile services"
            >
              {navTabs.map((tab) => {
                const isSelected = activeTab === tab.id;

                return (
                  <button
                    key={tab.id}
                    type="button"
                    className={isSelected ? "is-highlighted" : ""}
                    aria-current={isSelected ? "page" : undefined}
                    onClick={() => handleTabChange(tab.id)}
                  >
                    <span className="WhiteCrocodile__navArrow">↗</span>
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* SUPPORT CARD → WHATSAPP */}
          <div className="WhiteCrocodile__supportCard">
            <div className="WhiteCrocodile__supportIcon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 13v-2a7 7 0 0 1 14 0v2"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <rect
                  x="3.5"
                  y="11"
                  width="4"
                  height="7"
                  rx="1.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <rect
                  x="16.5"
                  y="11"
                  width="4"
                  height="7"
                  rx="1.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <path
                  d="M18 18c0 2-2 3-5 3h-1"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div className="WhiteCrocodile__supportHeading">
              <span>BHITARKANIKA BOAT BOOKING</span>
              <h3>Need Safari Advice?</h3>
            </div>

            <p>
              Tidal levels and sunny hours directly control crocodile basking
              visibility. Speak with our dock managers for today's tide tables
              and 18-seater boat availability.
            </p>

            <WhatsAppLink className="WhiteCrocodile__supportWa">
              <span className="WhiteCrocodile__waBadge">
                <WaIcon />
              </span>
              <span className="WhiteCrocodile__waText">
                <strong>Connect with Jetty Desk</strong>
                <small>Chat on WhatsApp · {WHATSAPP_DISPLAY}</small>
              </span>
              <span className="WhiteCrocodile__waArrow" aria-hidden="true">
                ↗
              </span>
            </WhatsAppLink>
          </div>

          {/* QUICK LINKS */}
          <div className="WhiteCrocodile__sideBox WhiteCrocodile__downloads">
            <div className="WhiteCrocodile__sideTitle">
              <span />
              <h2>Sanctuary Quick Links</h2>
            </div>

            <div className="WhiteCrocodile__downloadGrid">
              <button
                type="button"
                className={
                  activeTab === "white-croc-safari" ? "is-active-btn" : ""
                }
                onClick={() => handleTabChange("white-croc-safari")}
              >
                <span className="WhiteCrocodile__downloadIcon">01</span>
                <strong>Crocodile Safaris</strong>
                <small>View boat tours ↗</small>
              </button>

              <button
                type="button"
                className={activeTab === "leucism-guide" ? "is-active-btn" : ""}
                onClick={() => handleTabChange("leucism-guide")}
              >
                <span className="WhiteCrocodile__downloadIcon">02</span>
                <strong>Gori &amp; Genetics</strong>
                <small>Read field guide ↗</small>
              </button>
            </div>
          </div>

          {/* CONTACT INFO */}
          <div className="WhiteCrocodile__sideBox WhiteCrocodile__contactBox">
            <div className="WhiteCrocodile__sideTitle">
              <span />
              <h2>Bhitarkanika Boat Booking</h2>
            </div>

            <div className="WhiteCrocodile__contactInfo">
              <span className="WhiteCrocodile__contactInfoIcon">
                <Icon name="pin" />
              </span>
              <div>
                <strong>Primary Jetty Location</strong>
                <p>
                  Khola Entry Ghat, Rajnagar Block, Kendrapara District, Odisha
                  754225
                </p>
              </div>
            </div>

            <div className="WhiteCrocodile__contactInfo">
              <span className="WhiteCrocodile__contactInfoIcon WhiteCrocodile__contactInfoIcon--wa">
                <WaIcon />
              </span>
              <div>
                <strong>Boat Service WhatsApp</strong>
                <WhatsAppLink>{WHATSAPP_DISPLAY}</WhatsAppLink>
              </div>
            </div>

            <div className="WhiteCrocodile__contactInfo">
              <span className="WhiteCrocodile__contactInfoIcon">
                <Icon name="mail" />
              </span>
              <div>
                <strong>Official Bookings &amp; Inquiries</strong>
                <a href="mailto:safari@bhitarakanikaboatservice.com">
                  safari@bhitarakanikaboatservice.com
                </a>
              </div>
            </div>

            <div className="WhiteCrocodile__contactInfo">
              <span className="WhiteCrocodile__contactInfoIcon">
                <Icon name="clock" />
              </span>
              <div>
                <strong>Forest Gate Operating Hours</strong>
                <p>6:30 AM to 5:00 PM (Sunset Closure Strictly Enforced)</p>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* FULLSCREEN LIGHTBOX */}
      {activeImage !== null && (
        <div
          className="WhiteCrocodile__lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="White crocodile photograph viewer"
          onClick={() => setActiveImage(null)}
        >
          <div
            className="WhiteCrocodile__lightboxBox"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="WhiteCrocodile__lightboxClose"
              aria-label="Close image viewer"
              onClick={() => setActiveImage(null)}
            >
              ✕
            </button>

            <img
              src={galleryImages[activeImage].src}
              alt={galleryImages[activeImage].title}
            />

            <div className="WhiteCrocodile__lightboxCaption">
              <div>
                <span>{galleryImages[activeImage].category}</span>
                <h3>{galleryImages[activeImage].title}</h3>
                <small>
                  <Icon name="pin" /> {galleryImages[activeImage].location}
                </small>
              </div>

              <span className="WhiteCrocodile__lightboxCount">
                {String(activeImage + 1).padStart(2, "0")} /{" "}
                {String(galleryImages.length).padStart(2, "0")}
              </span>
            </div>

            <div className="WhiteCrocodile__lightboxControls">
              <button
                type="button"
                onClick={() =>
                  setActiveImage(
                    (activeImage - 1 + galleryImages.length) %
                      galleryImages.length
                  )
                }
                aria-label="Previous photograph"
              >
                ← Previous
              </button>

              <WhatsAppLink
                className="WhiteCrocodile__lightboxWa"
                message={`Hello Bhitarkanika Boat Booking! I liked "${galleryImages[activeImage].title}" (${galleryImages[activeImage].location}). Can I book a safari to this area?`}
              >
                <WaIcon /> Book this area
              </WhatsAppLink>

              <button
                type="button"
                onClick={() =>
                  setActiveImage((activeImage + 1) % galleryImages.length)
                }
                aria-label="Next photograph"
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default WhiteCrocodile;