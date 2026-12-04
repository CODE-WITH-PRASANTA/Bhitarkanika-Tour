import React, { useEffect, useState } from "react";
import "./OliveRidleyTurtles.css";
import EnquireNow from "../../Components/EnquireNow/EnquireNow";

import turtleImgOne from "../../assets/oliveturtle-1.png";
import turtleImgTwo from "../../assets/oliveturtle-2.png";
import turtleImgThree from "../../assets/oliveturtle-3.png";
import turtleImgFour from "../../assets/oliveturtle-4.png";
import turtleImgFive from "../../assets/oliveturtle-5.png";
import turtleImgSix from "../../assets/oliveturtle-6.png";

// ============================================
// WHATSAPP SETTINGS
// ============================================

const WHATSAPP_NUMBER = "918328982394";
const WHATSAPP_DISPLAY = "+91 83289 82394";
const GENERAL_MESSAGE =
  "Hello Bhitarkanika Boat Booking! I would like to know about Olive Ridley turtle marine safari availability and tide timings.";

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
    className="OliveRidleyTurtles__icon"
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
    className="OliveRidleyTurtles__waIcon"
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
    src: turtleImgOne,
    title: "Mass Nesting Phenomenon (Arribada)",
    location: "Gahirmatha Marine Sanctuary Beach",
    category: "Mass Nesting",
  },
  {
    src: turtleImgTwo,
    title: "Olive Ridley Mating Flotilla in Coastal Waters",
    location: "Ekakulanasi Coastal Shelf",
    category: "Offshore Mating",
  },
  {
    src: turtleImgThree,
    title: "Hatchlings Emerging Under Starlight",
    location: "Nasi-II Island Sandspit",
    category: "Hatchling Emergence",
  },
  {
    src: turtleImgFour,
    title: "Marine Cruising Along Coastal Estuaries",
    location: "Baitarani & Dhamra Estuary Confluence",
    category: "Marine Corridor",
  },
  {
    src: turtleImgFive,
    title: "Seaward Crawl Across Coastal Sandbars",
    location: "Habalikhati Beach Reserve",
    category: "Shoreline Transit",
  },
  {
    src: turtleImgSix,
    title: "Coast Guard & Forest Patrol Outpost",
    location: "Babubali Island Base",
    category: "Conservation Watch",
  },
];

const navTabs = [
  { id: "turtle-expedition", label: "Marine Turtle Expeditions" },
  { id: "arribada-guide", label: "Arribada & Season Guide" },
  { id: "book-safari", label: "Book Turtle Safari" },
  { id: "turtle-gallery", label: "Marine Turtle Gallery" },
];

const heroStats = [
  { value: "Arribada", label: "World's Largest Rookery" },
  { value: "Nov – Mar", label: "Mating & Nesting Window" },
  { value: "18 Seater", label: "Authorized Vessels" },
  { value: "3 – 3.5 hrs", label: "Creek & Estuary Slot" },
];

const turtlePackages = [
  {
    tag: "WORLD LARGEST ROOKERY",
    title: "Gahirmatha Marine Sanctuary Cruise",
    route:
      "Jaynagar Jetty → Patasala River → Dhamra Mouth → Gahirmatha Marine Edge",
    duration: "Full Day / 6 to 7 Hours (Tide & Weather Dependent)",
    highlights:
      "Cruise authorized marine buffers adjacent to Gahirmatha, observe offshore mating pairs, coastal dolphins, and estuarine shorebirds.",
    capacity: "18 Seater Seaworthy Vessel",
  },
  {
    tag: "ISLAND & COASTAL RUN",
    title: "Habalikhati Beach & Marine Trail",
    route:
      "Jaynagar Gate → Outer Creek Corridors → Habalikhati Forest Ghat → Coastal Beach Walk",
    duration: "Full Day / 6 Hours",
    highlights:
      "Explore the outer coastal perimeter of Bhitarkanika where marine turtles approach coastal sand dunes, backed by ancient Casuarina and mangrove belts.",
    capacity: "18 Seater Marine Cruiser + Forest Escort",
  },
  {
    tag: "CONSERVATION WATCH",
    title: "Hukitola & Estuary Pelican Trail",
    route:
      "Jaynagar Jetty → Jamboo Creek → Hukitola Historical Island → Estuary Sandbars",
    duration: "Full Day / 7 Hours",
    highlights:
      "Navigate coastal channels where pelicans, sea eagles, and marine turtles converge near the historic British masonry rainwater storehouse.",
    capacity: "18 Seater Marine Charter with Eco-Guide",
  },
];

const turtleFAQs = [
  {
    q: "What makes Gahirmatha and Bhitarkanika globally renowned for Olive Ridley Turtles?",
    a: "Gahirmatha Beach, bordering the Bhitarkanika mangrove delta, is the world's largest rookery for Olive Ridley sea turtles (Lepidochelys olivacea). Hundreds of thousands of females emerge synchronously onto sandy barrier islands to lay eggs in a mass nesting event known as 'Arribada' (Spanish for arrival).",
  },
  {
    q: "When is the optimal season to witness the Olive Ridley phenomenon?",
    a: "Mating pairs begin congregating in offshore shallow coastal waters from November through January. The synchronized mass nesting (Arribada) typically occurs between late January and March, followed by massive hatchling emergences approximately 45 to 55 days later in March and April.",
  },
  {
    q: "Are boats allowed to land directly on Gahirmatha mass nesting beaches?",
    a: "No. Gahirmatha Marine Sanctuary is a strictly protected zero-landing reserve enforced by the Odisha Forest Department and Indian Coast Guard to prevent nest trampling and artificial light disorientation. Bhitarkanika Boat Booking operates authorized seaworthy cruises along permitted marine waters and adjacent coastal points like Habalikhati.",
  },
  {
    q: "Which departure jetty is best for coastal marine turtle expeditions?",
    a: "Jaynagar Jetty and designated coastal approaches serve as key departure points for expeditions heading toward the outer coastal channels, with core creek safaris operating in 3 to 3.5 hrs slots from Khola and Jaynagar.",
  },
  {
    q: "What safety equipment and navigation measures are implemented on board?",
    a: "All 18-seater vessels operated by Bhitarkanika Boat Booking are seaworthy marine-certified crafts equipped with offshore marine lifejackets, GPS units, ring buoys, fire extinguishers, first-aid kits, licensed marine helmsmen, and Forest Department certified naturalists.",
  },
];

// ============================================
// COMPONENT
// ============================================

const OliveRidleyTurtles = () => {
  const [activeTab, setActiveTab] = useState("turtle-expedition");
  const [activeImage, setActiveImage] = useState(null);
  const [faqIndex, setFaqIndex] = useState(0);

  const scrollToTop = () => {
    document.getElementById("olive-ridley-turtles")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);

    if (tabId === "arribada-guide") {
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
    <section className="OliveRidleyTurtles" id="olive-ridley-turtles">
      <div className="OliveRidleyTurtles__layout">
        {/* MAIN CONTENT */}
        <main className="OliveRidleyTurtles__main" key={activeTab}>
          {/* 1. MARINE TURTLE EXPEDITIONS */}
          {activeTab === "turtle-expedition" && (
            <div className="OliveRidleyTurtles__viewPane">
              <div className="OliveRidleyTurtles__eyebrow">
                <span className="OliveRidleyTurtles__eyebrowLine" />
                <span>
                  BHITARKANIKA BOAT BOOKING • GAHIRMATHA MARINE SANCTUARY
                </span>
              </div>

              <h1 className="OliveRidleyTurtles__pageTitle">
                Olive Ridley Sea Turtles{" "}
                <span>&amp; Coastal Marine Expeditions.</span>
              </h1>

              <p className="OliveRidleyTurtles__lead">
                Witness one of the Earth's greatest marine wildlife spectacles
                aboard authorized 18-seater marine vessels by Bhitarkanika Boat
                Booking. Cruise from the mangrove estuaries toward the open
                coastal shelf of Gahirmatha, where hundreds of thousands of Olive
                Ridley sea turtles migrate thousands of miles across the Indian
                Ocean to breed and nest along Odisha's shoreline.
              </p>

              <figure className="OliveRidleyTurtles__heroFigure">
                <img
                  className="OliveRidleyTurtles__heroImage"
                  src={turtleImgOne}
                  alt="Olive Ridley sea turtle nesting on the beaches of Gahirmatha Marine Sanctuary"
                />

                <span className="OliveRidleyTurtles__heroChip">
                  <Icon name="pin" /> Khola · Chandbali
                </span>

                <figcaption className="OliveRidleyTurtles__heroCaption">
                  <span className="OliveRidleyTurtles__heroCaptionDot" />
                  <span>
                    Bhitarkanika Boat Booking • 18-Seater Cruisers &amp; Forest
                    Eco-Naturalists
                  </span>
                </figcaption>
              </figure>

              <div className="OliveRidleyTurtles__stats">
                {heroStats.map((stat) => (
                  <div key={stat.label} className="OliveRidleyTurtles__stat">
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>

              {/* HIGHLIGHT PILLARS */}
              <div className="OliveRidleyTurtles__featureGrid">
                <div className="OliveRidleyTurtles__specBox">
                  <span className="OliveRidleyTurtles__specNum">01</span>
                  <h3>World's Premier Rookery</h3>
                  <p>
                    Gahirmatha hosts over half a million nesting Olive Ridley sea
                    turtles annually, establishing it as the largest arribada
                    ground on the globe.
                  </p>
                </div>

                <div className="OliveRidleyTurtles__specBox">
                  <span className="OliveRidleyTurtles__specNum">02</span>
                  <h3>Offshore Flotilla Sightings</h3>
                  <p>
                    During winter months, authorized cruises observe vast
                    offshore mating aggregations floating peacefully near river
                    mouth confluences.
                  </p>
                </div>

                <div className="OliveRidleyTurtles__specBox">
                  <span className="OliveRidleyTurtles__specNum">03</span>
                  <h3>Strict Conservation Fleet</h3>
                  <p>
                    18-seater marine crafts outfitted with propeller guards,
                    compliant low-impact engines, fire extinguishers, first-aid
                    kits, and navigational GPS under Forest Department protocols.
                  </p>
                </div>
              </div>

              {/* EXPEDITION PACKAGES */}
              <div className="OliveRidleyTurtles__packageSection">
                <div className="OliveRidleyTurtles__subHeader">
                  <span>CURATED COASTAL VOYAGES</span>
                  <h2>Signature Marine Turtle Itineraries</h2>
                </div>

                <div className="OliveRidleyTurtles__packageGrid">
                  {turtlePackages.map((pkg) => (
                    <div
                      key={pkg.title}
                      className="OliveRidleyTurtles__packageCard"
                    >
                      <span className="OliveRidleyTurtles__packageTag">
                        {pkg.tag}
                      </span>
                      <h3>{pkg.title}</h3>
                      <p className="OliveRidleyTurtles__packageRoute">
                        <strong>Route:</strong> {pkg.route}
                      </p>
                      <div className="OliveRidleyTurtles__packageMeta">
                        <span>
                          <Icon name="clock" /> {pkg.duration}
                        </span>
                        <span>
                          <Icon name="users" /> {pkg.capacity}
                        </span>
                      </div>
                      <p className="OliveRidleyTurtles__packageDesc">
                        {pkg.highlights}
                      </p>

                      <div className="OliveRidleyTurtles__packageActions">
                        <button
                          type="button"
                          className="OliveRidleyTurtles__pkgBtn"
                          onClick={handleBookPackage}
                        >
                          Book This Marine Safari ↗
                        </button>

                        <WhatsAppLink
                          className="OliveRidleyTurtles__pkgBtn OliveRidleyTurtles__pkgBtn--wa"
                          message={`Hello Bhitarkanika Boat Booking! I'm interested in the "${pkg.title}". Please share availability and pricing.`}
                        >
                          <WaIcon /> Ask on WhatsApp
                        </WhatsAppLink>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="OliveRidleyTurtles__actionBanner">
                <div>
                  <h3>
                    Plan an Olive Ridley Marine Cruise with Bhitarkanika Boat
                    Booking
                  </h3>
                  <p>
                    Pre-reserve authorized 18-seater seaworthy vessels with
                    coordinated maritime permits and certified marine spotters
                    (Oct – Feb peak season).
                  </p>
                </div>

                <div className="OliveRidleyTurtles__bannerActions">
                  <button
                    type="button"
                    className="OliveRidleyTurtles__btnPrimary"
                    onClick={() => handleTabChange("book-safari")}
                  >
                    Reserve Marine Safari ↗
                  </button>
                  <WhatsAppLink className="OliveRidleyTurtles__btnWhatsApp">
                    <WaIcon /> Chat on WhatsApp
                  </WhatsAppLink>
                </div>
              </div>
            </div>
          )}

          {/* 2. ARRIBADA & SEASON GUIDE */}
          {activeTab === "arribada-guide" && (
            <div className="OliveRidleyTurtles__viewPane">
              <div className="OliveRidleyTurtles__eyebrow">
                <span className="OliveRidleyTurtles__eyebrowLine" />
                <span>MARINE REPTILE ECOLOGY &amp; TIMETABLES</span>
              </div>

              <h1 className="OliveRidleyTurtles__pageTitle">
                Everything Required <span>To Understand the Arribada.</span>
              </h1>

              <p className="OliveRidleyTurtles__lead">
                Explore the biological migratory cycle of Olive Ridley sea
                turtles, lunar nesting correlations, sanctuary boundary rules,
                and visitor guidelines.
              </p>

              <div className="OliveRidleyTurtles__planAccordion">
                {turtleFAQs.map((item, index) => {
                  const isOpen = faqIndex === index;

                  return (
                    <div
                      key={item.q}
                      className={`OliveRidleyTurtles__planItem ${
                        isOpen ? "is-open" : ""
                      }`}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        className="OliveRidleyTurtles__planTrigger"
                        onClick={() => setFaqIndex(isOpen ? -1 : index)}
                      >
                        <span className="OliveRidleyTurtles__planIndex">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="OliveRidleyTurtles__planQuestion">
                          {item.q}
                        </span>
                        <span className="OliveRidleyTurtles__planToggle">
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>

                      {isOpen && (
                        <p className="OliveRidleyTurtles__planAnswer">
                          {item.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="OliveRidleyTurtles__routeBox">
                <h3>Key Marine Zones &amp; Strict Ecological Guidelines</h3>

                <ul>
                  <li>
                    <strong>Gahirmatha Marine Sanctuary Waters:</strong>{" "}
                    Encompasses the coastal waters from the mouth of the Dhamra
                    River south to the Mahanadi River mouth. Strict motorized
                    fishing bans are enforced by the Coast Guard to protect
                    migrating turtles.
                  </li>

                  <li>
                    <strong>Nasi-I &amp; Nasi-II Sandspit Islands:</strong>{" "}
                    Narrow isolated sandbars where the dense mass nesting
                    Arribada occurs under strong offshore winds and specific
                    lunar moon phases.
                  </li>

                  <li>
                    <strong>Artificial Lighting &amp; Drone Bans:</strong> Bright
                    white flashlights, camera strobes, and aerial drones are
                    strictly outlawed near nesting and hatching beaches, as
                    disorientation leads hatchlings away from the ocean.
                  </li>
                </ul>

                <p className="OliveRidleyTurtles__routeNote">
                  <strong>Strict Sanctuary Regulation:</strong> Disembarking onto
                  core nesting islands is strictly prohibited under the Wildlife
                  Protection Act. All tours conducted by Bhitarkanika Boat
                  Booking adhere to Forest Department maritime perimeter
                  guidelines.
                </p>
              </div>

              <div className="OliveRidleyTurtles__actionBanner">
                <div>
                  <h3>
                    Have Photography, Scientific or Educational Group Queries?
                  </h3>
                  <p>
                    Speak with our marine tour coordinators at Bhitarkanika Boat
                    Booking for customized 18-seater charters and certified
                    naturalist escorts.
                  </p>
                </div>

                <div className="OliveRidleyTurtles__bannerActions">
                  <button
                    type="button"
                    className="OliveRidleyTurtles__btnPrimary"
                    onClick={() => handleTabChange("book-safari")}
                  >
                    Send Marine Inquiry ↗
                  </button>
                  <WhatsAppLink
                    className="OliveRidleyTurtles__btnWhatsApp"
                    message="Hello Bhitarkanika Boat Booking! I have a question about Olive Ridley marine safari availability and timing."
                  >
                    <WaIcon /> Chat on WhatsApp
                  </WhatsAppLink>
                </div>
              </div>
            </div>
          )}

          {/* 3. BOOK TURTLE SAFARI */}
          {activeTab === "book-safari" && (
            <div className="OliveRidleyTurtles__viewPane">
              <div className="OliveRidleyTurtles__eyebrow">
                <span className="OliveRidleyTurtles__eyebrowLine" />
                <span>BHITARKANIKA BOAT BOOKING • EXPEDITION REGISTRATION</span>
              </div>

              <h1 className="OliveRidleyTurtles__pageTitle">
                Reserve Your Marine <span>Turtle Boat Expedition.</span>
              </h1>

              <p className="OliveRidleyTurtles__lead">
                Submit your target travel dates and party details. Bhitarkanika
                Boat Booking will verify weather conditions, handle Forest
                Department marine manifests, and assign an authorized 18-seater
                vessel for your journey.
              </p>

              <EnquireNow isInline={true} />
            </div>
          )}

          {/* 4. GALLERY */}
          {activeTab === "turtle-gallery" && (
            <div className="OliveRidleyTurtles__viewPane">
              <div className="OliveRidleyTurtles__eyebrow">
                <span className="OliveRidleyTurtles__eyebrowLine" />
                <span>BHITARKANIKA BOAT BOOKING • MARINE ARCHIVE</span>
              </div>

              <h1 className="OliveRidleyTurtles__pageTitle">
                Portraits of the <span>Ocean Voyagers.</span>
              </h1>

              <p className="OliveRidleyTurtles__lead">
                Browse photographs documenting Olive Ridley sea turtles along the
                marine shallows, estuary mouths, and sandbanks of Bhitarkanika
                and Gahirmatha. Click any image to view details in full screen.
              </p>

              <div className="OliveRidleyTurtles__galleryPageGrid">
                {galleryImages.map((img, index) => (
                  <button
                    key={`${img.title}-${index}`}
                    type="button"
                    className="OliveRidleyTurtles__galleryPageCard"
                    onClick={() => setActiveImage(index)}
                    aria-label={`View ${img.title}`}
                  >
                    <img src={img.src} alt={img.title} loading="lazy" />

                    <span className="OliveRidleyTurtles__galleryCardOverlay">
                      <span>{img.category}</span>
                      <span className="OliveRidleyTurtles__galleryCardTitle">
                        {img.title}
                      </span>
                      <span className="OliveRidleyTurtles__galleryLocation">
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
        <aside className="OliveRidleyTurtles__sidebar">
          {/* NAVIGATION */}
          <div className="OliveRidleyTurtles__sideBox">
            <div className="OliveRidleyTurtles__sideTitle">
              <span />
              <h2>Explore Marine Desk</h2>
            </div>

            <nav
              className="OliveRidleyTurtles__serviceNav"
              aria-label="Explore marine turtle safari navigation"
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
                    <span className="OliveRidleyTurtles__navArrow">↗</span>
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* SUPPORT CARD → WHATSAPP */}
          <div className="OliveRidleyTurtles__supportCard">
            <div className="OliveRidleyTurtles__supportIcon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"
                  fill="currentColor"
                />
              </svg>
            </div>

            <div className="OliveRidleyTurtles__supportHeading">
              <span>BHITARKANIKA BOAT BOOKING</span>
              <h3>Need Marine Advice?</h3>
            </div>

            <p>
              Coastal tides and sea conditions directly govern 18-seater marine
              departures. Speak with our dock managers for today's weather
              forecasts and permit assistance.
            </p>

            <WhatsAppLink className="OliveRidleyTurtles__supportWa">
              <span className="OliveRidleyTurtles__waBadge">
                <WaIcon />
              </span>
              <span className="OliveRidleyTurtles__waText">
                <strong>Connect with Marine Desk</strong>
                <small>Chat on WhatsApp · {WHATSAPP_DISPLAY}</small>
              </span>
              <span className="OliveRidleyTurtles__waArrow" aria-hidden="true">
                ↗
              </span>
            </WhatsAppLink>
          </div>

          {/* QUICK LINKS */}
          <div className="OliveRidleyTurtles__sideBox OliveRidleyTurtles__downloads">
            <div className="OliveRidleyTurtles__sideTitle">
              <span />
              <h2>Sanctuary Quick Links</h2>
            </div>

            <div className="OliveRidleyTurtles__downloadGrid">
              <button
                type="button"
                className={
                  activeTab === "turtle-expedition" ? "is-active-btn" : ""
                }
                onClick={() => handleTabChange("turtle-expedition")}
              >
                <span className="OliveRidleyTurtles__downloadIcon">01</span>
                <strong>Marine Fleet</strong>
                <small>View cruisers ↗</small>
              </button>

              <button
                type="button"
                className={
                  activeTab === "arribada-guide" ? "is-active-btn" : ""
                }
                onClick={() => handleTabChange("arribada-guide")}
              >
                <span className="OliveRidleyTurtles__downloadIcon">02</span>
                <strong>Arribada Guide</strong>
                <small>View timings ↗</small>
              </button>
            </div>
          </div>

          {/* CONTACT INFO */}
          <div className="OliveRidleyTurtles__sideBox OliveRidleyTurtles__contactBox">
            <div className="OliveRidleyTurtles__sideTitle">
              <span />
              <h2>Bhitarkanika Boat Booking</h2>
            </div>

            <div className="OliveRidleyTurtles__contactInfo">
              <span className="OliveRidleyTurtles__contactInfoIcon">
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

            <div className="OliveRidleyTurtles__contactInfo">
              <span className="OliveRidleyTurtles__contactInfoIcon OliveRidleyTurtles__contactInfoIcon--wa">
                <WaIcon />
              </span>
              <div>
                <strong>Boat Service WhatsApp</strong>
                <WhatsAppLink>{WHATSAPP_DISPLAY}</WhatsAppLink>
              </div>
            </div>

            <div className="OliveRidleyTurtles__contactInfo">
              <span className="OliveRidleyTurtles__contactInfoIcon">
                <Icon name="mail" />
              </span>
              <div>
                <strong>Official Marine Inquiries</strong>
                <a href="mailto:safari@bhitarakanikaboatservice.com">
                  safari@bhitarakanikaboatservice.com
                </a>
              </div>
            </div>

            <div className="OliveRidleyTurtles__contactInfo">
              <span className="OliveRidleyTurtles__contactInfoIcon">
                <Icon name="clock" />
              </span>
              <div>
                <strong>Marine Gate Operating Hours</strong>
                <p>6:30 AM to 5:00 PM (Maritime Clearance Strictly Enforced)</p>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* FULLSCREEN LIGHTBOX */}
      {activeImage !== null && (
        <div
          className="OliveRidleyTurtles__lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Olive Ridley turtle photograph viewer"
          onClick={() => setActiveImage(null)}
        >
          <div
            className="OliveRidleyTurtles__lightboxBox"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="OliveRidleyTurtles__lightboxClose"
              aria-label="Close image viewer"
              onClick={() => setActiveImage(null)}
            >
              ✕
            </button>

            <img
              src={galleryImages[activeImage].src}
              alt={galleryImages[activeImage].title}
            />

            <div className="OliveRidleyTurtles__lightboxCaption">
              <div>
                <span>{galleryImages[activeImage].category}</span>
                <h3>{galleryImages[activeImage].title}</h3>
                <small>
                  <Icon name="pin" /> {galleryImages[activeImage].location}
                </small>
              </div>

              <span className="OliveRidleyTurtles__lightboxCount">
                {String(activeImage + 1).padStart(2, "0")} /{" "}
                {String(galleryImages.length).padStart(2, "0")}
              </span>
            </div>

            <div className="OliveRidleyTurtles__lightboxControls">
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
                className="OliveRidleyTurtles__lightboxWa"
                message={`Hello Bhitarkanika Boat Booking! I liked "${galleryImages[activeImage].title}" (${galleryImages[activeImage].location}). Can I book a marine safari to this area?`}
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

export default OliveRidleyTurtles;