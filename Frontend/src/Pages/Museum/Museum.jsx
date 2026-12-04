import React, { useEffect, useState } from "react";
import "./Museum.css";
import EnquireNow from "../../Components/EnquireNow/EnquireNow";

import museumImgOne from "../../assets/museum-1.png";
import museumImgTwo from "../../assets/museum-2.png";
import museumImgThree from "../../assets/museum-3.png";
import museumImgFour from "../../assets/museum-4.png";
import museumImgFive from "../../assets/museum-5.png";
import museumImgSix from "../../assets/museum-6.png";

// ============================================
// WHATSAPP SETTINGS
// ============================================

const WHATSAPP_NUMBER = "918328982394";
const WHATSAPP_DISPLAY = "+91 83289 82394";
const GENERAL_MESSAGE =
  "Hello Bhitarkanika Boat Booking! I would like to know about the Dangmal museum tour availability and today's tide timings.";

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
    className="Museum__icon"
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
    className="Museum__waIcon"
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
    src: museumImgOne,
    title: "Dangmal Wildlife Interpretation Hall",
    location: "Dangmal Sanctuary Museum",
    category: "Interpretation Centre",
  },
  {
    src: museumImgTwo,
    title: "World Record Crocodile Skeleton Exhibit",
    location: "Fauna Osteology Gallery",
    category: "Record Specimen",
  },
  {
    src: museumImgThree,
    title: "Preserved Estuarine Crocodile Hatchling Displays",
    location: "Herpetology Research Wing",
    category: "Reptile Life Cycle",
  },
  {
    src: museumImgFour,
    title: "Mangrove Botany & Seed Adaptation Diorama",
    location: "Wetland Ecology Section",
    category: "Botanical Science",
  },
  {
    src: museumImgFive,
    title: "Historical Kanika Dynasty Marine Relics",
    location: "Delta Heritage Gallery",
    category: "Archaeological Exhibit",
  },
  {
    src: museumImgSix,
    title: "Audio-Visual Bio-Diversity Orientation Theatre",
    location: "Orientation Auditorium",
    category: "Conservation Theatre",
  },
];

const navTabs = [
  { id: "museum-overview", label: "Museum & Heritage Center" },
  { id: "exhibit-guide", label: "Exhibits & Visitor Guide" },
  { id: "book-visit", label: "Book Museum Tour" },
  { id: "museum-gallery", label: "Interpretation Gallery" },
];

const heroStats = [
  { value: "3 – 3.5 hrs", label: "Safari & Museum Slot" },
  { value: "Oct – Feb", label: "Best Safari Season" },
  { value: "18 Seater", label: "Authorized Boats" },
  { value: "Dangmal", label: "Heritage Campus" },
];

const museumExperiences = [
  {
    tag: "SIGNATURE TOUR",
    title: "Dangmal Nature Museum & Interpretive Walk",
    route:
      "Dangmal Forest Jetty → Main Exhibition Gallery → Crocodile Osteology Section → Orientation Hall",
    duration: "3 to 3.5 Hours",
    highlights:
      "Explore life-size skeletal structures of giant saltwater crocodiles, seed germination models, taxidermy collections, and research archives.",
    capacity: "18 Seater Boat Transfer & Guided Walk",
  },
  {
    tag: "STUDENT & RESEARCH",
    title: "Biodiversity & Ecology Education Trail",
    route:
      "Interpretation Center → Hatchery Laboratory → Botanical Conservatory → Forest Library",
    duration: "3 to 3.5 Hours",
    highlights:
      "Interactive sessions with Forest Department researchers, mangrove seed pods, medicinal plant cataloguing, and audio-visual screenings.",
    capacity: "18 Seater Boat with Senior Eco-Educator",
  },
  {
    tag: "BOAT & HERITAGE COMBO",
    title: "Full Day Safari & Museum Experience",
    route:
      "Khola Jetty Boat Safari → Dangmal Museum Walk → Skywalk Trail → Core Creeks",
    duration: "Full Day / 6 Hours (Comprehensive Package)",
    highlights:
      "Seamless blend of tidal creek motorboating by Bhitarkanika Boat Booking combined with priority access to the Dangmal museum and breeding grounds.",
    capacity: "18 Seater Cruisers & Forest Naturalist",
  },
];

const museumFAQs = [
  {
    q: "Where is the Bhitarkanika Interpretation Centre & Museum situated?",
    a: "The museum is located within the core Dangmal Forest campus on Dangmal Island. Visitors reach the center by taking authorized 18-seater safari boats operated by Bhitarkanika Boat Booking from Khola Jetty Terminal directly to the Dangmal pier.",
  },
  {
    q: "What are the most notable exhibits inside the museum?",
    a: "The centerpiece is the preserved skeletal structure of a record-breaking 20-foot-plus estuarine crocodile. Other highlights include displays on the captive breeding of white crocodiles, mangrove vivipary seeds, water monitor lizard skeletons, and antique artifacts from the local royal dynasty.",
  },
  {
    q: "Is entry to the museum included with the sanctuary boat permit?",
    a: "Yes. General sanctuary entry clearances cover the museum, nature trails, and watchtowers. Bhitarkanika Boat Booking coordinates all required Forest Department permits and passenger manifests before embarkation.",
  },
  {
    q: "Is photography allowed inside the museum galleries?",
    a: "Still photography for educational and personal use is generally permitted inside the display halls. Flash photography and professional video equipment may require specific permission from the local range office.",
  },
  {
    q: "What are the museum operating hours and seasonal schedules?",
    a: "The museum is open daily from 7:00 AM to 5:00 PM during the active season (Oct – Feb). Access follows the general sanctuary calendar and remains closed annually between May 1 and July 31 during the saltwater crocodile nesting season.",
  },
];

// ============================================
// COMPONENT
// ============================================

const Museum = () => {
  const [activeTab, setActiveTab] = useState("museum-overview");
  const [activeImage, setActiveImage] = useState(null);
  const [faqIndex, setFaqIndex] = useState(0);

  const scrollToTop = () => {
    document.getElementById("museum-experience")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);

    if (tabId === "exhibit-guide") {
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
    <section className="Museum" id="museum-experience">
      <div className="Museum__layout">
        {/* MAIN CONTENT */}
        <main className="Museum__main" key={activeTab}>
          {/* 1. OVERVIEW */}
          {activeTab === "museum-overview" && (
            <div className="Museum__viewPane">
              <div className="Museum__eyebrow">
                <span className="Museum__eyebrowLine" />
                <span>BHITARKANIKA BOAT BOOKING • SANCTUARY INTERPRETATION</span>
              </div>

              <h1 className="Museum__pageTitle">
                Wildlife Interpretation Centre{" "}
                <span>&amp; Natural History Museum.</span>
              </h1>

              <p className="Museum__lead">
                Delve into the evolutionary science and ecological heritage of
                India’s coastal wetlands. Curated inside the Dangmal Forest
                campus and reached via 18-seater river transit with Bhitarkanika
                Boat Booking, the museum showcases the anatomy of giant
                estuarine crocodiles, rare floral specimens, archaeological ruins,
                and decades of wetland conservation history.
              </p>

              <figure className="Museum__heroFigure">
                <img
                  className="Museum__heroImage"
                  src={museumImgOne}
                  alt="Dangmal Wildlife Interpretation Center and Natural History Museum in Bhitarkanika"
                />

                <span className="Museum__heroChip">
                  <Icon name="pin" /> Khola · Chandbali
                </span>

                <figcaption className="Museum__heroCaption">
                  <span className="Museum__heroCaptionDot" />
                  <span>
                    Bhitarkanika Boat Booking • 18-Seater Transfers &amp;
                    Heritage Tours
                  </span>
                </figcaption>
              </figure>

              <div className="Museum__stats">
                {heroStats.map((stat) => (
                  <div key={stat.label} className="Museum__stat">
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>

              {/* HIGHLIGHT PILLARS */}
              <div className="Museum__featureGrid">
                <div className="Museum__specBox">
                  <span className="Museum__specNum">01</span>
                  <h3>Giant Crocodile Osteology</h3>
                  <p>
                    Inspect complete reconstructed skeletons, skull specimens, and
                    teeth of record-sized salt marsh crocodiles documented in the
                    delta.
                  </p>
                </div>

                <div className="Museum__specBox">
                  <span className="Museum__specNum">02</span>
                  <h3>Mangrove Ecology Displays</h3>
                  <p>
                    Educational models illustrating salt-filtering roots,
                    pneumatophores, estuarine food webs, and coastal storm
                    mitigation.
                  </p>
                </div>

                <div className="Museum__specBox">
                  <span className="Museum__specNum">03</span>
                  <h3>Audio-Visual Orientation</h3>
                  <p>
                    A dedicated theatre playing informative nature documentaries on
                    the Olive Ridley turtle nesting phenomenon and crocodile
                    conservation.
                  </p>
                </div>
              </div>

              {/* PACKAGES */}
              <div className="Museum__packageSection">
                <div className="Museum__subHeader">
                  <span>EXHIBITION EXPERIENCES &amp; TOURS</span>
                  <h2>Curated Museum &amp; Heritage Itineraries</h2>
                </div>

                <div className="Museum__packageGrid">
                  {museumExperiences.map((pkg) => (
                    <div key={pkg.title} className="Museum__packageCard">
                      <span className="Museum__packageTag">{pkg.tag}</span>
                      <h3>{pkg.title}</h3>
                      <p className="Museum__packageRoute">
                        <strong>Route:</strong> {pkg.route}
                      </p>
                      <div className="Museum__packageMeta">
                        <span>
                          <Icon name="clock" /> {pkg.duration}
                        </span>
                        <span>
                          <Icon name="users" /> {pkg.capacity}
                        </span>
                      </div>
                      <p className="Museum__packageDesc">{pkg.highlights}</p>

                      <div className="Museum__packageActions">
                        <button
                          type="button"
                          className="Museum__pkgBtn"
                          onClick={handleBookPackage}
                        >
                          Book This Tour ↗
                        </button>

                        <WhatsAppLink
                          className="Museum__pkgBtn Museum__pkgBtn--wa"
                          message={`Hello Bhitarkanika Boat Booking! I'm interested in the "${pkg.title}". Please share availability and pricing.`}
                        >
                          <WaIcon /> Ask on WhatsApp
                        </WhatsAppLink>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="Museum__actionBanner">
                <div>
                  <h3>
                    Plan Your Museum Visit with Bhitarkanika Boat Booking
                  </h3>
                  <p>
                    Pre-reserve 18-seater boat cruise transfers from Khola Jetty
                    to Dangmal Island with included museum orientation and
                    guided nature walks (Oct – Feb).
                  </p>
                </div>

                <div className="Museum__bannerActions">
                  <button
                    type="button"
                    className="Museum__btnPrimary"
                    onClick={() => handleTabChange("book-visit")}
                  >
                    Reserve Museum Tour ↗
                  </button>
                  <WhatsAppLink className="Museum__btnWhatsApp">
                    <WaIcon /> Chat on WhatsApp
                  </WhatsAppLink>
                </div>
              </div>
            </div>
          )}

          {/* 2. EXHIBITS & VISITOR GUIDE */}
          {activeTab === "exhibit-guide" && (
            <div className="Museum__viewPane">
              <div className="Museum__eyebrow">
                <span className="Museum__eyebrowLine" />
                <span>EXHIBIT HIGHLIGHTS &amp; VISITATION PROTOCOLS</span>
              </div>

              <h1 className="Museum__pageTitle">
                Everything Required <span>To Tour the Museum Center.</span>
              </h1>

              <p className="Museum__lead">
                Prepare your itinerary with updated guidelines on gallery sections,
                opening schedules, conservation archives, and transportation
                logistics.
              </p>

              <div className="Museum__planAccordion">
                {museumFAQs.map((item, index) => {
                  const isOpen = faqIndex === index;

                  return (
                    <div
                      key={item.q}
                      className={`Museum__planItem ${
                        isOpen ? "is-open" : ""
                      }`}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        className="Museum__planTrigger"
                        onClick={() => setFaqIndex(isOpen ? -1 : index)}
                      >
                        <span className="Museum__planIndex">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="Museum__planQuestion">{item.q}</span>
                        <span className="Museum__planToggle">
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>

                      {isOpen && (
                        <p className="Museum__planAnswer">{item.a}</p>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="Museum__routeBox">
                <h3>Key Galleries &amp; Visitor Directives</h3>

                <ul>
                  <li>
                    <strong>Osteology &amp; Anatomy Wing:</strong> Displays real
                    skull fragments, egg incubation models, and biological
                    measurements explaining reptile longevity.
                  </li>

                  <li>
                    <strong>Marine &amp; Mangrove Herbarium:</strong> Preserved
                    samples of rare medicinal mangrove plants, climbing ferns, and
                    estuarine grasses.
                  </li>

                  <li>
                    <strong>Kanika Royal Heritage Collection:</strong> Artifacts,
                    antique maps, and hunting memorabilia documenting the delta's
                    human and feudal history.
                  </li>

                  <li>
                    <strong>Visitor Etiquette:</strong> Touching glass display
                    cases and fragile biological specimens is strictly
                    prohibited. School groups must remain accompanied by
                    designated group supervisors.
                  </li>
                </ul>

                <p className="Museum__routeNote">
                  <strong>Seasonal Advisory:</strong> The museum and surrounding
                  core areas remain closed from <strong>May 1 to July 31</strong>{" "}
                  each year for the crocodile nesting cycle. Plan trips during
                  the best season (Oct – Feb) for ideal conditions.
                </p>
              </div>

              <div className="Museum__actionBanner">
                <div>
                  <h3>Arranging an Educational or Institutional Tour?</h3>
                  <p>
                    Contact Bhitarkanika Boat Booking for 18-seater group
                    cruises, curated scientific walkthroughs, and audio-visual
                    hall bookings.
                  </p>
                </div>

                <div className="Museum__bannerActions">
                  <button
                    type="button"
                    className="Museum__btnPrimary"
                    onClick={() => handleTabChange("book-visit")}
                  >
                    Inquire for School &amp; Research Groups ↗
                  </button>
                  <WhatsAppLink
                    className="Museum__btnWhatsApp"
                    message="Hello Bhitarkanika Boat Booking! I have a question about a museum group visit and timing."
                  >
                    <WaIcon /> Chat on WhatsApp
                  </WhatsAppLink>
                </div>
              </div>
            </div>
          )}

          {/* 3. BOOK MUSEUM TOUR */}
          {activeTab === "book-visit" && (
            <div className="Museum__viewPane">
              <div className="Museum__eyebrow">
                <span className="Museum__eyebrowLine" />
                <span>BHITARKANIKA BOAT BOOKING • EXPEDITION REGISTRATION</span>
              </div>

              <h1 className="Museum__pageTitle">
                Reserve Your Guided <span>Museum &amp; Safari Experience.</span>
              </h1>

              <p className="Museum__lead">
                Submit your expected travel dates and party details.
                Bhitarkanika Boat Booking will coordinate your 18-seater boat
                transfers from Khola Jetty, organize Forest Department permits,
                and reserve your guided museum tour.
              </p>

              <EnquireNow isInline={true} />
            </div>
          )}

          {/* 4. GALLERY */}
          {activeTab === "museum-gallery" && (
            <div className="Museum__viewPane">
              <div className="Museum__eyebrow">
                <span className="Museum__eyebrowLine" />
                <span>BHITARKANIKA BOAT BOOKING • ARCHIVE GALLERY</span>
              </div>

              <h1 className="Museum__pageTitle">
                Portraits from the <span>Interpretation Galleries.</span>
              </h1>

              <p className="Museum__lead">
                Browse archival displays, skeletal exhibits, and interpretive
                halls from Dangmal. Click any image to view details in full
                screen.
              </p>

              <div className="Museum__galleryPageGrid">
                {galleryImages.map((img, index) => (
                  <button
                    key={`${img.title}-${index}`}
                    type="button"
                    className="Museum__galleryPageCard"
                    onClick={() => setActiveImage(index)}
                    aria-label={`View ${img.title}`}
                  >
                    <img src={img.src} alt={img.title} loading="lazy" />

                    <span className="Museum__galleryCardOverlay">
                      <span>{img.category}</span>
                      <span className="Museum__galleryCardTitle">
                        {img.title}
                      </span>
                      <span className="Museum__galleryLocation">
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
        <aside className="Museum__sidebar">
          {/* NAVIGATION */}
          <div className="Museum__sideBox">
            <div className="Museum__sideTitle">
              <span />
              <h2>Explore Museum</h2>
            </div>

            <nav
              className="Museum__serviceNav"
              aria-label="Explore museum navigation"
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
                    <span className="Museum__navArrow">↗</span>
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* SUPPORT CARD → WHATSAPP */}
          <div className="Museum__supportCard">
            <div className="Museum__supportIcon" aria-hidden="true">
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

            <div className="Museum__supportHeading">
              <span>BHITARKANIKA BOAT BOOKING</span>
              <h3>Need Visit Guidance?</h3>
            </div>

            <p>
              Tidal levels govern 18-seater boat transfer schedules to Dangmal
              Island. Connect directly with our dock desk for daily timetables and
              naturalist bookings.
            </p>

            <WhatsAppLink className="Museum__supportWa">
              <span className="Museum__waBadge">
                <WaIcon />
              </span>
              <span className="Museum__waText">
                <strong>Connect with Jetty Desk</strong>
                <small>Chat on WhatsApp · {WHATSAPP_DISPLAY}</small>
              </span>
              <span className="Museum__waArrow" aria-hidden="true">
                ↗
              </span>
            </WhatsAppLink>
          </div>

          {/* QUICK LINKS */}
          <div className="Museum__sideBox Museum__downloads">
            <div className="Museum__sideTitle">
              <span />
              <h2>Sanctuary Quick Links</h2>
            </div>

            <div className="Museum__downloadGrid">
              <button
                type="button"
                className={
                  activeTab === "museum-overview" ? "is-active-btn" : ""
                }
                onClick={() => handleTabChange("museum-overview")}
              >
                <span className="Museum__downloadIcon">01</span>
                <strong>Exhibits</strong>
                <small>View galleries ↗</small>
              </button>

              <button
                type="button"
                className={activeTab === "exhibit-guide" ? "is-active-btn" : ""}
                onClick={() => handleTabChange("exhibit-guide")}
              >
                <span className="Museum__downloadIcon">02</span>
                <strong>Visitor Guide</strong>
                <small>View timings ↗</small>
              </button>
            </div>
          </div>

          {/* CONTACT INFORMATION */}
          <div className="Museum__sideBox Museum__contactBox">
            <div className="Museum__sideTitle">
              <span />
              <h2>Bhitarkanika Boat Booking</h2>
            </div>

            <div className="Museum__contactInfo">
              <span className="Museum__contactInfoIcon">
                <Icon name="pin" />
              </span>
              <div>
                <strong>Primary Jetty &amp; Booking Counter</strong>
                <p>
                  Khola Entry Ghat, Rajnagar Block, Kendrapara District, Odisha
                  754225
                </p>
              </div>
            </div>

            <div className="Museum__contactInfo">
              <span className="Museum__contactInfoIcon Museum__contactInfoIcon--wa">
                <WaIcon />
              </span>
              <div>
                <strong>Boat Service WhatsApp</strong>
                <WhatsAppLink>{WHATSAPP_DISPLAY}</WhatsAppLink>
              </div>
            </div>

            <div className="Museum__contactInfo">
              <span className="Museum__contactInfoIcon">
                <Icon name="mail" />
              </span>
              <div>
                <strong>Official Tour Inquiries</strong>
                <a href="mailto:safari@bhitarakanikaboatservice.com">
                  safari@bhitarakanikaboatservice.com
                </a>
              </div>
            </div>

            <div className="Museum__contactInfo">
              <span className="Museum__contactInfoIcon">
                <Icon name="clock" />
              </span>
              <div>
                <strong>Museum &amp; Gate Operating Hours</strong>
                <p>7:00 AM to 5:00 PM (Sunset Closure Strictly Enforced)</p>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* FULLSCREEN LIGHTBOX */}
      {activeImage !== null && (
        <div
          className="Museum__lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Museum photograph viewer"
          onClick={() => setActiveImage(null)}
        >
          <div
            className="Museum__lightboxBox"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="Museum__lightboxClose"
              aria-label="Close image viewer"
              onClick={() => setActiveImage(null)}
            >
              ✕
            </button>

            <img
              src={galleryImages[activeImage].src}
              alt={galleryImages[activeImage].title}
            />

            <div className="Museum__lightboxCaption">
              <div>
                <span>{galleryImages[activeImage].category}</span>
                <h3>{galleryImages[activeImage].title}</h3>
                <small>
                  <Icon name="pin" /> {galleryImages[activeImage].location}
                </small>
              </div>

              <span className="Museum__lightboxCount">
                {String(activeImage + 1).padStart(2, "0")} /{" "}
                {String(galleryImages.length).padStart(2, "0")}
              </span>
            </div>

            <div className="Museum__lightboxControls">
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
                className="Museum__lightboxWa"
                message={`Hello Bhitarkanika Boat Booking! I liked "${galleryImages[activeImage].title}" (${galleryImages[activeImage].location}). Can I book a tour to this area?`}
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

export default Museum;