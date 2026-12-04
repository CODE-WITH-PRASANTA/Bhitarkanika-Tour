import React, { useEffect, useState } from "react";
import "./NarrowCreek.css";
import EnquireNow from "../../Components/EnquireNow/EnquireNow";

import narrowCreekOne from "../../assets/narrowcreek-1.png";
import narrowCreekTwo from "../../assets/narrowcreek-2.png";
import narrowCreekThree from "../../assets/narrowcreek-3.png";
import narrowCreekFour from "../../assets/narrowcreek-4.png";
import narrowCreekFive from "../../assets/narrowcreek-5.png";
import narrowCreekSix from "../../assets/narrowcreek-6.png";

// ============================================
// WHATSAPP SETTINGS
// ============================================

const WHATSAPP_NUMBER = "918328982394";
const WHATSAPP_DISPLAY = "+91 83289 82394";
const GENERAL_MESSAGE =
  "Hello Bhitarkanika Boat Booking! I would like to know about narrow creek safari availability and today's tide timings.";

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
    className="NarrowCreek__icon"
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
    className="NarrowCreek__waIcon"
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
    src: narrowCreekOne,
    title: "Tidal Creek Stilt Root Channel",
    location: "Suajore Narrow Creek Passage",
    category: "Creek Safari",
  },
  {
    src: narrowCreekTwo,
    title: "Dense Canopy Waterway Navigation",
    location: "Dangmal Interior Water Corridor",
    category: "Mangrove Labyrinth",
  },
  {
    src: narrowCreekThree,
    title: "Mudflat Kingfisher Perch",
    location: "Khola Minor Branch Creek",
    category: "Avian Spotting",
  },
  {
    src: narrowCreekFour,
    title: "Low-Wake Creek Cruise",
    location: "Bhitarkanika Backwater Shallows",
    category: "Eco Cruising",
  },
  {
    src: narrowCreekFive,
    title: "Basking Estuarine Giant at Water Edge",
    location: "Suajore Muddy Cut",
    category: "Reptile Sighting",
  },
  {
    src: narrowCreekSix,
    title: "Golden Hour High-Tide Creek Run",
    location: "Delta Core Mangrove Narrows",
    category: "Sunset Passage",
  },
];

const navTabs = [
  { id: "creek-safari", label: "Narrow Creek Safaris" },
  { id: "tide-navigation", label: "Tide & Creek Navigation" },
  { id: "book-safari", label: "Book Creek Safari" },
  { id: "creek-gallery", label: "Creek Safari Gallery" },
];

const heroStats = [
  { value: "3 – 3.5 hrs", label: "Creek Safari Slot" },
  { value: "Oct – Feb", label: "Best Safari Season" },
  { value: "18 Seater", label: "Authorized Boats" },
  { value: "Suajore", label: "Core Creek Route" },
];

const creekPackages = [
  {
    tag: "SIGNATURE EXPEDITION",
    title: "Suajore Tidal Creek Safari",
    route:
      "Khola Jetty → Suajore Creek Narrows → Dangmal Forest Bend → Return",
    duration: "3 to 3.5 Hours (Tide Synchronized)",
    highlights:
      "Navigate narrow waterways arched by Rhizophora canopies, spot camouflaged saltwater crocodiles at eye level, kingfishers, and mudskippers.",
    capacity: "18 Seater Authorized Low-Wake Boat",
  },
  {
    tag: "PHOTOGRAPHY FOCUS",
    title: "Early Dawn Silent Creek Cruise",
    route:
      "Khola Ghat → Interior Mangrove Feeder Creeks → Shallow Mudflat Spits",
    duration: "3 to 3.5 Hours (Morning Slot)",
    highlights:
      "Silent, low-RPM maneuvering through mirror-calm backwaters for unobstructed photography of 8 kingfisher species, raptors, and morning basking giants.",
    capacity: "18 Seater Boat with Master Helmsman & Naturalist",
  },
  {
    tag: "DEEP DELTA EXPLORATION",
    title: "Backwater Estuary & Island Channels",
    route:
      "Jaynagar Jetty → Brahmani Delta Feeder Channels → Habalikhati Creek Approach",
    duration: "Full Day / 6–7 Hours (High Tide Dependent)",
    highlights:
      "Extensive journey into secluded saltwater channels, coastal delta shallows, and pristine mangrove habitats inaccessible to large ferries.",
    capacity: "18 Seater Authorized Marine Cruiser",
  },
];

const creekFAQs = [
  {
    q: "Why are narrow creek safaris unique in Bhitarkanika?",
    a: "Unlike wide main rivers, narrow tidal creeks wind intimately beneath interlocking mangrove canopies. These protected waterways offer close encounters with wildlife, sheltered waters, and quiet conditions that allow boats to glide near basking crocodiles and feeding waders without causing disruption.",
  },
  {
    q: "How do tidal water levels dictate narrow creek boat navigation?",
    a: "Tides are the heartbeat of Bhitarkanika's creek network. During rising and high tides, water fills narrow feeder channels, allowing safari boats to cruise beneath dense canopies. Low and receding tides expose muddy riverbanks where estuarine crocodiles and mudskippers bask under direct sunlight.",
  },
  {
    q: "Are the safari boats safe inside shallow and tight creek bends?",
    a: "All 18-seater vessels operated by Bhitarkanika Boat Booking feature rigid, high-walled safety gunwales, certified low-noise propulsion engines, fire extinguishers, first-aid kits, licensed helmsmen skilled in tidal navigation, forest eco-guides, and mandatory life jackets for all passengers.",
  },
  {
    q: "Which jetty provides the best access for narrow creek expeditions?",
    a: "Khola Jetty Terminal is the ideal departure ghat for narrow creek exploration, placing visitors directly into the Suajore and Dangmal creek waterways where mangrove density and wildlife activity are concentrated.",
  },
  {
    q: "What is the best season for exploring the interior creeks?",
    a: "The ideal months are October through February when temperatures are mild, morning mists clear into bright sunshine, and migratory birds join resident species. The core sanctuary remains closed annually from May 1 to July 31 for the crocodile breeding cycle.",
  },
];

// ============================================
// COMPONENT
// ============================================

const NarrowCreek = () => {
  const [activeTab, setActiveTab] = useState("creek-safari");
  const [activeImage, setActiveImage] = useState(null);
  const [faqIndex, setFaqIndex] = useState(0);

  const scrollToTop = () => {
    document.getElementById("narrow-creek-services")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);

    if (tabId === "tide-navigation") {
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
    <section className="NarrowCreek" id="narrow-creek-services">
      <div className="NarrowCreek__layout">
        {/* MAIN CONTENT */}
        <main className="NarrowCreek__main" key={activeTab}>
          {/* 1. NARROW CREEK SAFARI */}
          {activeTab === "creek-safari" && (
            <div className="NarrowCreek__viewPane">
              <div className="NarrowCreek__eyebrow">
                <span className="NarrowCreek__eyebrowLine" />
                <span>BHITARKANIKA BOAT BOOKING • TIDAL CREEK EXPEDITIONS</span>
              </div>

              <h1 className="NarrowCreek__pageTitle">
                Narrow Creek Safaris{" "}
                <span>Through Living Mangrove Canopies.</span>
              </h1>

              <p className="NarrowCreek__lead">
                Venture deep into the quiet interior arteries of Bhitarkanika
                National Park aboard authorized 18-seater boats with
                Bhitarkanika Boat Booking. Cruise past exposed silt banks, glide
                beneath natural arches of stilt roots, and observe estuarine
                crocodiles, kingfishers, and monitor lizards along winding
                backwater channels.
              </p>

              <figure className="NarrowCreek__heroFigure">
                <img
                  className="NarrowCreek__heroImage"
                  src={narrowCreekOne}
                  alt="Authorized safari boat navigating through the narrow mangrove creeks of Bhitarkanika"
                />

                <span className="NarrowCreek__heroChip">
                  <Icon name="pin" /> Khola · Chandbali
                </span>

                <figcaption className="NarrowCreek__heroCaption">
                  <span className="NarrowCreek__heroCaptionDot" />
                  <span>
                    Bhitarkanika Boat Booking • 18-Seater Low-Wake Fleet &amp;
                    Naturalist Guides
                  </span>
                </figcaption>
              </figure>

              <div className="NarrowCreek__stats">
                {heroStats.map((stat) => (
                  <div key={stat.label} className="NarrowCreek__stat">
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>

              {/* HIGHLIGHT PILLARS */}
              <div className="NarrowCreek__featureGrid">
                <div className="NarrowCreek__specBox">
                  <span className="NarrowCreek__specNum">01</span>
                  <h3>Tide-Synchronized Cruising</h3>
                  <p>
                    Departures (3 to 3.5 hrs) calculated with daily high and
                    mid-tides to ensure safe depth and optimal access through
                    secluded mangrove creek branches.
                  </p>
                </div>

                <div className="NarrowCreek__specBox">
                  <span className="NarrowCreek__specNum">02</span>
                  <h3>Close-Range Encounters</h3>
                  <p>
                    Tight channel bends place you within safe viewing distance
                    of basking saltwater crocodiles, foraging mudskippers, and
                    nesting waterfowl.
                  </p>
                </div>

                <div className="NarrowCreek__specBox">
                  <span className="NarrowCreek__specNum">03</span>
                  <h3>Low-Wake Propulsion</h3>
                  <p>
                    Specially fitted 18-seater quiet motors reduce water wake and
                    engine sound, protecting fragile stilt root banks while
                    ensuring calm wildlife watching.
                  </p>
                </div>
              </div>

              {/* PACKAGES */}
              <div className="NarrowCreek__packageSection">
                <div className="NarrowCreek__subHeader">
                  <span>CURATED WATERWAY EXPEDITIONS</span>
                  <h2>Signature Narrow Creek Itineraries</h2>
                </div>

                <div className="NarrowCreek__packageGrid">
                  {creekPackages.map((pkg) => (
                    <div key={pkg.title} className="NarrowCreek__packageCard">
                      <span className="NarrowCreek__packageTag">{pkg.tag}</span>
                      <h3>{pkg.title}</h3>
                      <p className="NarrowCreek__packageRoute">
                        <strong>Route:</strong> {pkg.route}
                      </p>
                      <div className="NarrowCreek__packageMeta">
                        <span>
                          <Icon name="clock" /> {pkg.duration}
                        </span>
                        <span>
                          <Icon name="users" /> {pkg.capacity}
                        </span>
                      </div>
                      <p className="NarrowCreek__packageDesc">
                        {pkg.highlights}
                      </p>

                      <div className="NarrowCreek__packageActions">
                        <button
                          type="button"
                          className="NarrowCreek__pkgBtn"
                          onClick={handleBookPackage}
                        >
                          Book This Creek Safari ↗
                        </button>

                        <WhatsAppLink
                          className="NarrowCreek__pkgBtn NarrowCreek__pkgBtn--wa"
                          message={`Hello Bhitarkanika Boat Booking! I'm interested in the "${pkg.title}". Please share availability and pricing.`}
                        >
                          <WaIcon /> Ask on WhatsApp
                        </WhatsAppLink>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="NarrowCreek__actionBanner">
                <div>
                  <h3>
                    Ready to Explore the Mangrove Narrows with Bhitarkanika Boat
                    Booking?
                  </h3>
                  <p>
                    Pre-reserve 18-seater low-wake boats to align with daily
                    tidal depths and secure certified Forest Department
                    eco-guides (Oct – Feb).
                  </p>
                </div>

                <div className="NarrowCreek__bannerActions">
                  <button
                    type="button"
                    className="NarrowCreek__btnPrimary"
                    onClick={() => handleTabChange("book-safari")}
                  >
                    Reserve Creek Boat ↗
                  </button>
                  <WhatsAppLink className="NarrowCreek__btnWhatsApp">
                    <WaIcon /> Chat on WhatsApp
                  </WhatsAppLink>
                </div>
              </div>
            </div>
          )}

          {/* 2. TIDE & CREEK NAVIGATION GUIDE */}
          {activeTab === "tide-navigation" && (
            <div className="NarrowCreek__viewPane">
              <div className="NarrowCreek__eyebrow">
                <span className="NarrowCreek__eyebrowLine" />
                <span>FIELD HYDROLOGY &amp; PASSAGE LOGISTICS</span>
              </div>

              <h1 className="NarrowCreek__pageTitle">
                Everything Required <span>To Navigate the Narrow Creeks.</span>
              </h1>

              <p className="NarrowCreek__lead">
                Learn how semidiurnal lunar tides shape boat accessibility,
                wildlife spotting windows, and safety rules across the backwater
                channels of Bhitarkanika.
              </p>

              <div className="NarrowCreek__planAccordion">
                {creekFAQs.map((item, index) => {
                  const isOpen = faqIndex === index;

                  return (
                    <div
                      key={item.q}
                      className={`NarrowCreek__planItem ${
                        isOpen ? "is-open" : ""
                      }`}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        className="NarrowCreek__planTrigger"
                        onClick={() => setFaqIndex(isOpen ? -1 : index)}
                      >
                        <span className="NarrowCreek__planIndex">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="NarrowCreek__planQuestion">
                          {item.q}
                        </span>
                        <span className="NarrowCreek__planToggle">
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>

                      {isOpen && (
                        <p className="NarrowCreek__planAnswer">{item.a}</p>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="NarrowCreek__routeBox">
                <h3>Key Narrow Creek Corridors &amp; Navigation Rules</h3>

                <ul>
                  <li>
                    <strong>Suajore Creek Channel:</strong> The primary narrow
                    waterway meandering from Khola toward Dangmal, known for
                    towering Rhizophora stands and prime crocodile basking mud
                    shelves.
                  </li>

                  <li>
                    <strong>Dangmal Inner Feeder Creeks:</strong> Shallow
                    freshwater-influenced branches offering habitat for 8
                    species of kingfishers and water monitor lizards.
                  </li>

                  <li>
                    <strong>Safety &amp; Environmental Directives:</strong> Keep
                    arms and hands inside the 18-seater boat gunwales at all
                    times. Touching trailing mangrove branches, shouting, and
                    plastic disposal are strictly prohibited by the Forest
                    Department.
                  </li>
                </ul>

                <p className="NarrowCreek__routeNote">
                  <strong>Annual Breeding Closure:</strong> The interior creek
                  network and main sanctuary routes are strictly closed every
                  year from <strong>May 1 to July 31</strong> during the
                  saltwater crocodile nesting cycle. Best season: Oct – Feb.
                </p>
              </div>

              <div className="NarrowCreek__actionBanner">
                <div>
                  <h3>Need Real-Time Tide Information for Your Travel Date?</h3>
                  <p>
                    Speak directly with dock operators at Bhitarkanika Boat
                    Booking for updated high-tide departure charts and custom
                    18-seater photography charters.
                  </p>
                </div>

                <div className="NarrowCreek__bannerActions">
                  <button
                    type="button"
                    className="NarrowCreek__btnPrimary"
                    onClick={() => handleTabChange("book-safari")}
                  >
                    Check Tide Schedules ↗
                  </button>
                  <WhatsAppLink
                    className="NarrowCreek__btnWhatsApp"
                    message="Hello Bhitarkanika Boat Booking! I would like today's tide timings for narrow creek safaris."
                  >
                    <WaIcon /> Chat on WhatsApp
                  </WhatsAppLink>
                </div>
              </div>
            </div>
          )}

          {/* 3. BOOK CREEK SAFARI */}
          {activeTab === "book-safari" && (
            <div className="NarrowCreek__viewPane">
              <div className="NarrowCreek__eyebrow">
                <span className="NarrowCreek__eyebrowLine" />
                <span>BHITARKANIKA BOAT BOOKING • EXPEDITION REGISTRATION</span>
              </div>

              <h1 className="NarrowCreek__pageTitle">
                Reserve Your Narrow <span>Creek Boat Safari.</span>
              </h1>

              <p className="NarrowCreek__lead">
                Submit your expected safari dates and group details.
                Bhitarkanika Boat Booking will verify water depth, manage Forest
                Department permit manifests, and allocate an experienced
                18-seater boat helmsman for your voyage.
              </p>

              <EnquireNow isInline={true} />
            </div>
          )}

          {/* 4. GALLERY */}
          {activeTab === "creek-gallery" && (
            <div className="NarrowCreek__viewPane">
              <div className="NarrowCreek__eyebrow">
                <span className="NarrowCreek__eyebrowLine" />
                <span>BHITARKANIKA BOAT BOOKING • FIELD GALLERY</span>
              </div>

              <h1 className="NarrowCreek__pageTitle">
                Glimpses from the <span>Mangrove Waterways.</span>
              </h1>

              <p className="NarrowCreek__lead">
                Explore photographs captured along the winding creeks and
                backwater channels of Bhitarkanika. Click any photograph to view
                it enlarged with details.
              </p>

              <div className="NarrowCreek__galleryPageGrid">
                {galleryImages.map((img, index) => (
                  <button
                    key={`${img.title}-${index}`}
                    type="button"
                    className="NarrowCreek__galleryPageCard"
                    onClick={() => setActiveImage(index)}
                    aria-label={`View ${img.title}`}
                  >
                    <img src={img.src} alt={img.title} loading="lazy" />

                    <span className="NarrowCreek__galleryCardOverlay">
                      <span>{img.category}</span>
                      <span className="NarrowCreek__galleryCardTitle">
                        {img.title}
                      </span>
                      <span className="NarrowCreek__galleryLocation">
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
        <aside className="NarrowCreek__sidebar">
          {/* NAVIGATION */}
          <div className="NarrowCreek__sideBox">
            <div className="NarrowCreek__sideTitle">
              <span />
              <h2>Explore Safari Desk</h2>
            </div>

            <nav
              className="NarrowCreek__serviceNav"
              aria-label="Explore narrow creek safari navigation"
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
                    <span className="NarrowCreek__navArrow">↗</span>
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* SUPPORT CARD → WHATSAPP */}
          <div className="NarrowCreek__supportCard">
            <div className="NarrowCreek__supportIcon" aria-hidden="true">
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

            <div className="NarrowCreek__supportHeading">
              <span>BHITARKANIKA BOAT BOOKING</span>
              <h3>Need Tide Guidance?</h3>
            </div>

            <p>
              Tidal levels dictate narrow creek water depth and crocodile basking
              quality. Speak with our dock managers for today's tide timetable
              and 18-seater boat availability.
            </p>

            <WhatsAppLink className="NarrowCreek__supportWa">
              <span className="NarrowCreek__waBadge">
                <WaIcon />
              </span>
              <span className="NarrowCreek__waText">
                <strong>Connect with Jetty Desk</strong>
                <small>Chat on WhatsApp · {WHATSAPP_DISPLAY}</small>
              </span>
              <span className="NarrowCreek__waArrow" aria-hidden="true">
                ↗
              </span>
            </WhatsAppLink>
          </div>

          {/* QUICK LINKS */}
          <div className="NarrowCreek__sideBox NarrowCreek__downloads">
            <div className="NarrowCreek__sideTitle">
              <span />
              <h2>Sanctuary Quick Links</h2>
            </div>

            <div className="NarrowCreek__downloadGrid">
              <button
                type="button"
                className={activeTab === "creek-safari" ? "is-active-btn" : ""}
                onClick={() => handleTabChange("creek-safari")}
              >
                <span className="NarrowCreek__downloadIcon">01</span>
                <strong>Creek Fleet</strong>
                <small>View craft options ↗</small>
              </button>

              <button
                type="button"
                className={
                  activeTab === "tide-navigation" ? "is-active-btn" : ""
                }
                onClick={() => handleTabChange("tide-navigation")}
              >
                <span className="NarrowCreek__downloadIcon">02</span>
                <strong>Tide Guide</strong>
                <small>View navigation rules ↗</small>
              </button>
            </div>
          </div>

          {/* CONTACT INFO */}
          <div className="NarrowCreek__sideBox NarrowCreek__contactBox">
            <div className="NarrowCreek__sideTitle">
              <span />
              <h2>Bhitarkanika Boat Booking</h2>
            </div>

            <div className="NarrowCreek__contactInfo">
              <span className="NarrowCreek__contactInfoIcon">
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

            <div className="NarrowCreek__contactInfo">
              <span className="NarrowCreek__contactInfoIcon NarrowCreek__contactInfoIcon--wa">
                <WaIcon />
              </span>
              <div>
                <strong>Boat Service WhatsApp</strong>
                <WhatsAppLink>{WHATSAPP_DISPLAY}</WhatsAppLink>
              </div>
            </div>

            <div className="NarrowCreek__contactInfo">
              <span className="NarrowCreek__contactInfoIcon">
                <Icon name="mail" />
              </span>
              <div>
                <strong>Official Inquiries</strong>
                <a href="mailto:safari@bhitarakanikaboatservice.com">
                  safari@bhitarakanikaboatservice.com
                </a>
              </div>
            </div>

            <div className="NarrowCreek__contactInfo">
              <span className="NarrowCreek__contactInfoIcon">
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
          className="NarrowCreek__lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Narrow creek photograph viewer"
          onClick={() => setActiveImage(null)}
        >
          <div
            className="NarrowCreek__lightboxBox"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="NarrowCreek__lightboxClose"
              aria-label="Close image viewer"
              onClick={() => setActiveImage(null)}
            >
              ✕
            </button>

            <img
              src={galleryImages[activeImage].src}
              alt={galleryImages[activeImage].title}
            />

            <div className="NarrowCreek__lightboxCaption">
              <div>
                <span>{galleryImages[activeImage].category}</span>
                <h3>{galleryImages[activeImage].title}</h3>
                <small>
                  <Icon name="pin" /> {galleryImages[activeImage].location}
                </small>
              </div>

              <span className="NarrowCreek__lightboxCount">
                {String(activeImage + 1).padStart(2, "0")} /{" "}
                {String(galleryImages.length).padStart(2, "0")}
              </span>
            </div>

            <div className="NarrowCreek__lightboxControls">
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
                className="NarrowCreek__lightboxWa"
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

export default NarrowCreek;