import React, { useEffect, useState } from "react";
import "./HuntingTower.css";
import EnquireNow from "../../Components/EnquireNow/EnquireNow";

import huntingTowerImgOne from "../../assets/hunting-tower-1.png";
import huntingTowerImgTwo from "../../assets/hunting-tower-2.png";
import huntingTowerImgThree from "../../assets/hunting-tower-3.png";
import huntingTowerImgFour from "../../assets/hunting-tower-4.png";
import huntingTowerImgFive from "../../assets/hunting-tower-5.png";
import huntingTowerImgSix from "../../assets/hunting-tower-6.png";

// ============================================
// WHATSAPP SETTINGS
// ============================================

const WHATSAPP_NUMBER = "918328982394";
const WHATSAPP_DISPLAY = "+91 83289 82394";
const GENERAL_MESSAGE =
  "Hello Bhitarkanika Boat Booking! I would like to know about the Hunting Tower heritage tour availability and today's tide timings.";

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
    className="HuntingTower__icon"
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
    className="HuntingTower__waIcon"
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
    src: huntingTowerImgOne,
    title: "Ancient Royal Hunting Tower (Shikar Gah)",
    location: "Dangmal Core Forest Reserve",
    category: "Heritage Monument",
  },
  {
    src: huntingTowerImgTwo,
    title: "Kanika King Archival Masonry Ruins",
    location: "Old Royal Forest Circuit",
    category: "Historical Architecture",
  },
  {
    src: huntingTowerImgThree,
    title: "Watchtower Glade & Wildlife Viewpoint",
    location: "Dangmal Meadow Perch",
    category: "Canopy Vantage",
  },
  {
    src: huntingTowerImgFour,
    title: "Delta Overlook from Upper Observation Deck",
    location: "High Forest Watchtower",
    category: "Delta Panorama",
  },
  {
    src: huntingTowerImgFive,
    title: "Sacred Lotus Pond & Heritage Trench",
    location: "Royal Hunting Grounds Boundary",
    category: "Heritage Wetland",
  },
  {
    src: huntingTowerImgSix,
    title: "Golden Hour View Over Mangrove Tree Line",
    location: "Forest Watch Deck",
    category: "Sunset Vantage",
  },
];

const navTabs = [
  { id: "tower-overview", label: "Hunting Tower & Trails" },
  { id: "history-guide", label: "Heritage & History Guide" },
  { id: "book-visit", label: "Book Heritage Tour" },
  { id: "heritage-gallery", label: "Historic Tower Gallery" },
];

const heroStats = [
  { value: "Shikar Gah", label: "Kanika Royal Heritage" },
  { value: "3 – 3.5 hrs", label: "Safari & Trail Slot" },
  { value: "Oct – Feb", label: "Best Safari Season" },
  { value: "18 Seater", label: "Authorized Boats" },
];

const towerExperiences = [
  {
    tag: "HERITAGE WALK",
    title: "Dangmal Royal Hunting Tower Circuit",
    route:
      "Dangmal Pier → Ancient Shikar Gah → Heritage Waterhole → Core Watchtower",
    duration: "3 to 3.5 Hours",
    highlights:
      "Explore the 19th-century royal masonry tower used by the rulers of Kanika, vintage viewing slits, surrounding watering holes, and wildlife vantage decks.",
    capacity: "18 Seater Boat Transfer & Guided Walk",
  },
  {
    tag: "BOAT & HERITAGE COMBO",
    title: "Full Day Estuarine Safari & Hunting Tower Trail",
    route:
      "Khola Jetty Safari Boat → Dangmal Forest Ghat → Heritage Trail → Suajore Creek",
    duration: "Full Day / 6 Hours",
    highlights:
      "Seamless 18-seater motorboat cruise with Bhitarkanika Boat Booking combined with a guided walking trek to the ancient hunting tower and crocodile breeding center.",
    capacity: "18 Seater Cruiser & Forest Naturalist",
  },
  {
    tag: "PHOTOGRAPHY FOCUS",
    title: "Sunrise Canopy & Historic Ruins Trek",
    route: "Dangmal Forest Buffer → Historical Enclosure → Observation Watchtower",
    duration: "3 to 3.5 Hours (Morning Slot)",
    highlights:
      "Capture soft morning light across weathered laterite brickwork, spotted deer herds grazing in surrounding glades, and resident raptors perched on tree crowns.",
    capacity: "18 Seater Boat with Senior Eco-Guide",
  },
];

const towerFAQs = [
  {
    q: "What is the history behind the Hunting Tower in Bhitarkanika?",
    a: "The Hunting Tower (locally known as the Shikar Gah) dates back to the era of the Raja of Kanika, who ruled the region prior to national park declaration. Built amidst the dense Dangmal forest, the multi-tier stone-and-brick structure served as a royal lookout post over natural watering holes.",
  },
  {
    q: "Where is the Hunting Tower located and how do visitors reach it?",
    a: "The tower is situated on Dangmal Island inside the core terrestrial sector of Bhitarkanika National Park. Visitors arrive aboard authorized 18-seater safari boats operated by Bhitarkanika Boat Booking from Khola Jetty, docking at Dangmal Ghat before taking the cleared forest walking trail.",
  },
  {
    q: "Is entry to the Hunting Tower covered under standard sanctuary permits?",
    a: "Yes. General sanctuary entry clearances cover the historical hunting tower, nature boardwalks, and watchtowers. Bhitarkanika Boat Booking organizes all necessary Forest Department passenger permits and guide clearances before boat departure.",
  },
  {
    q: "What wildlife can be seen near the Hunting Tower grounds?",
    a: "The clearing surrounding the ancient tower features freshwater ponds that regularly attract herds of spotted deer (Chital), wild boars, monitor lizards, rhesus macaques, and various wetland birds such as kingfishers, egrets, and white-bellied sea eagles.",
  },
  {
    q: "Are there any seasonal restrictions for visiting the heritage sites?",
    a: "The heritage trails follow the general sanctuary operating schedule and remain strictly closed annually from May 1 to July 31 during the saltwater crocodile breeding season. The best safari season from October to February offers ideal walking conditions.",
  },
];

// ============================================
// COMPONENT
// ============================================

const HuntingTower = () => {
  const [activeTab, setActiveTab] = useState("tower-overview");
  const [activeImage, setActiveImage] = useState(null);
  const [faqIndex, setFaqIndex] = useState(0);

  const scrollToTop = () => {
    document.getElementById("hunting-tower-services")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);

    if (tabId === "history-guide") {
      setFaqIndex(0);
    }

    scrollToTop();
  };

  const handleBookPackage = () => {
    handleTabChange("book-visit");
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
    <section className="HuntingTower" id="hunting-tower-services">
      <div className="HuntingTower__layout">
        {/* MAIN CONTENT */}
        <main className="HuntingTower__main" key={activeTab}>
          {/* 1. TOWER OVERVIEW */}
          {activeTab === "tower-overview" && (
            <div className="HuntingTower__viewPane">
              <div className="HuntingTower__eyebrow">
                <span className="HuntingTower__eyebrowLine" />
                <span>BHITARKANIKA BOAT BOOKING • ROYAL HERITAGE TRAILS</span>
              </div>

              <h1 className="HuntingTower__pageTitle">
                Ancient Hunting Tower <span>&amp; Historical Forest Outposts.</span>
              </h1>

              <p className="HuntingTower__lead">
                Walk through pages of delta history inside the core forests of
                Dangmal with Bhitarkanika Boat Booking. Built by the former
                rulers of Kanika, the historic Hunting Tower stands preserved
                amidst dense mangrove groves, offering panoramic views across
                natural freshwater glades frequented by spotted deer, wild boars,
                and native avifauna.
              </p>

              <figure className="HuntingTower__heroFigure">
                <img
                  className="HuntingTower__heroImage"
                  src={huntingTowerImgOne}
                  alt="Ancient stone and brick Hunting Tower in the forests of Bhitarkanika National Park"
                />

                <span className="HuntingTower__heroChip">
                  <Icon name="pin" /> Khola · Chandbali
                </span>

                <figcaption className="HuntingTower__heroCaption">
                  <span className="HuntingTower__heroCaptionDot" />
                  <span>
                    Bhitarkanika Boat Booking • Royal Shikar Gah &amp; Forest
                    Heritage Circuits
                  </span>
                </figcaption>
              </figure>

              <div className="HuntingTower__stats">
                {heroStats.map((stat) => (
                  <div key={stat.label} className="HuntingTower__stat">
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>

              {/* HIGHLIGHT PILLARS */}
              <div className="HuntingTower__featureGrid">
                <div className="HuntingTower__specBox">
                  <span className="HuntingTower__specNum">01</span>
                  <h3>Feudal Royal Architecture</h3>
                  <p>
                    Inspect century-old fortified laterite stone masonry,
                    surveillance slits, and observation terraces built by the
                    King of Kanika.
                  </p>
                </div>

                <div className="HuntingTower__specBox">
                  <span className="HuntingTower__specNum">02</span>
                  <h3>Wildlife Glade Overlook</h3>
                  <p>
                    Strategically overlooks a freshwater lake where herds of
                    spotted deer, wild boars, and water monitor lizards gather
                    to hydrate daily.
                  </p>
                </div>

                <div className="HuntingTower__specBox">
                  <span className="HuntingTower__specNum">03</span>
                  <h3>18-Seater Boat Integration</h3>
                  <p>
                    18-seater cruises from Khola and Jaynagar connect directly to
                    the Dangmal forest trailhead, led by certified Forest
                    Department eco-guides and trackers.
                  </p>
                </div>
              </div>

              {/* PACKAGES */}
              <div className="HuntingTower__packageSection">
                <div className="HuntingTower__subHeader">
                  <span>CURATED HERITAGE EXPEDITIONS</span>
                  <h2>Featured Hunting Tower &amp; Trail Circuits</h2>
                </div>

                <div className="HuntingTower__packageGrid">
                  {towerExperiences.map((pkg) => (
                    <div
                      key={pkg.title}
                      className="HuntingTower__packageCard"
                    >
                      <span className="HuntingTower__packageTag">
                        {pkg.tag}
                      </span>
                      <h3>{pkg.title}</h3>
                      <p className="HuntingTower__packageRoute">
                        <strong>Route:</strong> {pkg.route}
                      </p>
                      <div className="HuntingTower__packageMeta">
                        <span>
                          <Icon name="clock" /> {pkg.duration}
                        </span>
                        <span>
                          <Icon name="users" /> {pkg.capacity}
                        </span>
                      </div>
                      <p className="HuntingTower__packageDesc">
                        {pkg.highlights}
                      </p>

                      <div className="HuntingTower__packageActions">
                        <button
                          type="button"
                          className="HuntingTower__pkgBtn"
                          onClick={handleBookPackage}
                        >
                          Book This Heritage Tour ↗
                        </button>

                        <WhatsAppLink
                          className="HuntingTower__pkgBtn HuntingTower__pkgBtn--wa"
                          message={`Hello Bhitarkanika Boat Booking! I'm interested in "${pkg.title}". Please share availability and pricing.`}
                        >
                          <WaIcon /> Ask on WhatsApp
                        </WhatsAppLink>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="HuntingTower__actionBanner">
                <div>
                  <h3>
                    Plan Your Heritage Forest Tour with Bhitarkanika Boat Booking
                  </h3>
                  <p>
                    Pre-reserve your 18-seater safari vessel to include guided
                    walking access to the ancient Hunting Tower and Dangmal
                    interpretive center (Oct – Feb).
                  </p>
                </div>

                <div className="HuntingTower__bannerActions">
                  <button
                    type="button"
                    className="HuntingTower__btnPrimary"
                    onClick={() => handleTabChange("book-visit")}
                  >
                    Reserve Heritage Tour ↗
                  </button>
                  <WhatsAppLink className="HuntingTower__btnWhatsApp">
                    <WaIcon /> Chat on WhatsApp
                  </WhatsAppLink>
                </div>
              </div>
            </div>
          )}

          {/* 2. HISTORY & VISITATION GUIDE */}
          {activeTab === "history-guide" && (
            <div className="HuntingTower__viewPane">
              <div className="HuntingTower__eyebrow">
                <span className="HuntingTower__eyebrowLine" />
                <span>ARCHIVAL BACKGROUND &amp; TRAIL DIRECTIVES</span>
              </div>

              <h1 className="HuntingTower__pageTitle">
                Everything Required <span>To Explore the Royal Tower.</span>
              </h1>

              <p className="HuntingTower__lead">
                Understand the historical significance of the Kanika dynasty's
                forest retreat, architectural details, walking route protocols,
                and safety rules.
              </p>

              <div className="HuntingTower__planAccordion">
                {towerFAQs.map((item, index) => {
                  const isOpen = faqIndex === index;

                  return (
                    <div
                      key={item.q}
                      className={`HuntingTower__planItem ${
                        isOpen ? "is-open" : ""
                      }`}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        className="HuntingTower__planTrigger"
                        onClick={() => setFaqIndex(isOpen ? -1 : index)}
                      >
                        <span className="HuntingTower__planIndex">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="HuntingTower__planQuestion">
                          {item.q}
                        </span>
                        <span className="HuntingTower__planToggle">
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>

                      {isOpen && (
                        <p className="HuntingTower__planAnswer">{item.a}</p>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="HuntingTower__routeBox">
                <h3>Heritage Circuit Highlights &amp; Sanctuary Guidelines</h3>

                <ul>
                  <li>
                    <strong>The Royal Shooting Box (Shikar Gah):</strong> A
                    historic fortified structure designed with narrow viewing
                    slits and elevated vantage decks providing wide visibility
                    over the marshy glade.
                  </li>

                  <li>
                    <strong>Artificial Freshwater Reservoir:</strong>{" "}
                    Commissioned by royal decree to retain rainwater during hot
                    summers, now serving as an essential hydration pool for the
                    island's spotted deer herds.
                  </li>

                  <li>
                    <strong>Monument Preservation Directives:</strong> Defacing
                    historic brickwork, climbing unstable outer parapets,
                    littering, and shouting are strictly prohibited under Forest
                    Department heritage protection rules.
                  </li>

                  <li>
                    <strong>Designated Trail Pathways:</strong> Visitors must
                    stay on cleared trails accompanied by licensed guides to
                    avoid concealed mud holes and wildlife corridors.
                  </li>
                </ul>

                <p className="HuntingTower__routeNote">
                  <strong>Annual Park Closure:</strong> The forest trails and
                  heritage circuits remain strictly closed between{" "}
                  <strong>May 1 and July 31</strong> annually during the
                  saltwater crocodile breeding and nesting cycle. Best season:
                  Oct – Feb.
                </p>
              </div>

              <div className="HuntingTower__actionBanner">
                <div>
                  <h3>
                    Organizing a Photography, Student, or History Tour?
                  </h3>
                  <p>
                    Connect with our tour desk at Bhitarkanika Boat Booking for
                    18-seater group boats, historical briefings, and dedicated
                    forest naturalists.
                  </p>
                </div>

                <div className="HuntingTower__bannerActions">
                  <button
                    type="button"
                    className="HuntingTower__btnPrimary"
                    onClick={() => handleTabChange("book-visit")}
                  >
                    Send Heritage Inquiry ↗
                  </button>
                  <WhatsAppLink
                    className="HuntingTower__btnWhatsApp"
                    message="Hello Bhitarkanika Boat Booking! I have a question about a Hunting Tower heritage tour and timing."
                  >
                    <WaIcon /> Chat on WhatsApp
                  </WhatsAppLink>
                </div>
              </div>
            </div>
          )}

          {/* 3. BOOK HERITAGE TOUR */}
          {activeTab === "book-visit" && (
            <div className="HuntingTower__viewPane">
              <div className="HuntingTower__eyebrow">
                <span className="HuntingTower__eyebrowLine" />
                <span>BHITARKANIKA BOAT BOOKING • EXPEDITION REGISTRATION</span>
              </div>

              <h1 className="HuntingTower__pageTitle">
                Reserve Your Hunting <span>Tower &amp; Safari Experience.</span>
              </h1>

              <p className="HuntingTower__lead">
                Submit your expected travel dates and party size. Bhitarkanika
                Boat Booking will arrange 18-seater boat departures from Khola
                Jetty, organize required Forest Department permits, and assign
                an authorized eco-guide for your tour.
              </p>

              <EnquireNow isInline={true} />
            </div>
          )}

          {/* 4. GALLERY */}
          {activeTab === "heritage-gallery" && (
            <div className="HuntingTower__viewPane">
              <div className="HuntingTower__eyebrow">
                <span className="HuntingTower__eyebrowLine" />
                <span>BHITARKANIKA BOAT BOOKING • HERITAGE ARCHIVE</span>
              </div>

              <h1 className="HuntingTower__pageTitle">
                Glimpses of the <span>Royal Forest Citadel.</span>
              </h1>

              <p className="HuntingTower__lead">
                Explore photographs of the ancient Hunting Tower, surrounding
                freshwater watering holes, and wildlife vantage points across
                Dangmal Island. Click any image to view details in full screen.
              </p>

              <div className="HuntingTower__galleryPageGrid">
                {galleryImages.map((img, index) => (
                  <button
                    key={`${img.title}-${index}`}
                    type="button"
                    className="HuntingTower__galleryPageCard"
                    onClick={() => setActiveImage(index)}
                    aria-label={`View ${img.title}`}
                  >
                    <img src={img.src} alt={img.title} loading="lazy" />

                    <span className="HuntingTower__galleryCardOverlay">
                      <span>{img.category}</span>
                      <span className="HuntingTower__galleryCardTitle">
                        {img.title}
                      </span>
                      <span className="HuntingTower__galleryLocation">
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
        <aside className="HuntingTower__sidebar">
          {/* NAVIGATION */}
          <div className="HuntingTower__sideBox">
            <div className="HuntingTower__sideTitle">
              <span />
              <h2>Explore Heritage Desk</h2>
            </div>

            <nav
              className="HuntingTower__serviceNav"
              aria-label="Explore hunting tower navigation"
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
                    <span className="HuntingTower__navArrow">↗</span>
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* SUPPORT CARD → WHATSAPP */}
          <div className="HuntingTower__supportCard">
            <div className="HuntingTower__supportIcon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2L4 9v11h6v-6h4v6h6V9l-8-7z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="HuntingTower__supportHeading">
              <span>Bhitarkanika Boat Booking</span>
              <h3>Need Heritage Advice?</h3>
            </div>

            <p>
              Tidal levels govern 18-seater boat transfer timings to the Dangmal
              forest trailhead. Speak with our dock tour desk for today's tide
              tables and heritage trail access.
            </p>

            <WhatsAppLink className="HuntingTower__supportWa">
              <span className="HuntingTower__waBadge">
                <WaIcon />
              </span>
              <span className="HuntingTower__waText">
                <strong>Connect with Jetty Desk</strong>
                <small>Chat on WhatsApp · {WHATSAPP_DISPLAY}</small>
              </span>
              <span className="HuntingTower__waArrow" aria-hidden="true">
                ↗
              </span>
            </WhatsAppLink>
          </div>

          {/* QUICK LINKS */}
          <div className="HuntingTower__sideBox HuntingTower__downloads">
            <div className="HuntingTower__sideTitle">
              <span />
              <h2>Sanctuary Quick Links</h2>
            </div>

            <div className="HuntingTower__downloadGrid">
              <button
                type="button"
                className={
                  activeTab === "tower-overview" ? "is-active-btn" : ""
                }
                onClick={() => handleTabChange("tower-overview")}
              >
                <span className="HuntingTower__downloadIcon">01</span>
                <strong>Tower Trails</strong>
                <small>View routes ↗</small>
              </button>

              <button
                type="button"
                className={
                  activeTab === "history-guide" ? "is-active-btn" : ""
                }
                onClick={() => handleTabChange("history-guide")}
              >
                <span className="HuntingTower__downloadIcon">02</span>
                <strong>History Guide</strong>
                <small>Read chronicle ↗</small>
              </button>
            </div>
          </div>

          {/* CONTACT INFO */}
          <div className="HuntingTower__sideBox HuntingTower__contactBox">
            <div className="HuntingTower__sideTitle">
              <span />
              <h2>Bhitarkanika Boat Booking</h2>
            </div>

            <div className="HuntingTower__contactInfo">
              <span className="HuntingTower__contactInfoIcon">
                <Icon name="pin" />
              </span>
              <div>
                <strong>Primary Jetty &amp; Booking Hub</strong>
                <p>
                  Khola Entry Ghat, Rajnagar Block, Kendrapara District, Odisha
                  754225
                </p>
              </div>
            </div>

            <div className="HuntingTower__contactInfo">
              <span className="HuntingTower__contactInfoIcon HuntingTower__contactInfoIcon--wa">
                <WaIcon />
              </span>
              <div>
                <strong>Boat Service WhatsApp</strong>
                <WhatsAppLink>{WHATSAPP_DISPLAY}</WhatsAppLink>
              </div>
            </div>

            <div className="HuntingTower__contactInfo">
              <span className="HuntingTower__contactInfoIcon">
                <Icon name="mail" />
              </span>
              <div>
                <strong>Official Heritage Inquiries</strong>
                <a href="mailto:safari@bhitarakanikaboatservice.com">
                  safari@bhitarakanikaboatservice.com
                </a>
              </div>
            </div>

            <div className="HuntingTower__contactInfo">
              <span className="HuntingTower__contactInfoIcon">
                <Icon name="clock" />
              </span>
              <div>
                <strong>Forest Gate Operating Hours</strong>
                <p>6:30 AM to 5:00 PM (Sunset Clearance Strictly Enforced)</p>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* FULLSCREEN LIGHTBOX */}
      {activeImage !== null && (
        <div
          className="HuntingTower__lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Hunting tower photograph viewer"
          onClick={() => setActiveImage(null)}
        >
          <div
            className="HuntingTower__lightboxBox"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="HuntingTower__lightboxClose"
              aria-label="Close image viewer"
              onClick={() => setActiveImage(null)}
            >
              ✕
            </button>

            <img
              src={galleryImages[activeImage].src}
              alt={galleryImages[activeImage].title}
            />

            <div className="HuntingTower__lightboxCaption">
              <div>
                <span>{galleryImages[activeImage].category}</span>
                <h3>{galleryImages[activeImage].title}</h3>
                <small>
                  <Icon name="pin" /> {galleryImages[activeImage].location}
                </small>
              </div>

              <span className="HuntingTower__lightboxCount">
                {String(activeImage + 1).padStart(2, "0")} /{" "}
                {String(galleryImages.length).padStart(2, "0")}
              </span>
            </div>

            <div className="HuntingTower__lightboxControls">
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
                className="HuntingTower__lightboxWa"
                message={`Hello Bhitarkanika Boat Booking! I liked "${galleryImages[activeImage].title}" (${galleryImages[activeImage].location}). Can I book a tour to this site?`}
              >
                <WaIcon /> Book this site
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

export default HuntingTower;