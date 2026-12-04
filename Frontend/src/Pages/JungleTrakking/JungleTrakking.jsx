import React, { useEffect, useState } from "react";
import "./JungleTrakking.css";
import EnquireNow from "../../Components/EnquireNow/EnquireNow";

import jungleTrakkingOne from "../../assets/JungleTrakking-1.png";
import jungleTrakkingTwo from "../../assets/JungleTrakking-2.png";
import jungleTrakkingThree from "../../assets/JungleTrakking-3.png";
import jungleTrakkingFour from "../../assets/JungleTrakking-4.png";
import jungleTrakkingFive from "../../assets/JungleTrakking-5.png";
import jungleTrakkingSix from "../../assets/JungleTrakking-6.png";

// ============================================
// WHATSAPP SETTINGS
// ============================================

const WHATSAPP_NUMBER = "918328982394";
const WHATSAPP_DISPLAY = "+91 83289 82394";
const GENERAL_MESSAGE =
  "Hello Bhitarkanika Boat Booking! I would like to know about jungle trekking availability and today's tide timings.";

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
    className="JungleTrakking__icon"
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
    className="JungleTrakking__waIcon"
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
    src: jungleTrakkingOne,
    title: "Guided Mangrove Jungle Trail",
    location: "Dangmal Core Wilderness Circuit",
    category: "Forest Trek",
  },
  {
    src: jungleTrakkingTwo,
    title: "Ancient Sundari & Hental Canopy Path",
    location: "Bhitarkanika Old Forest Route",
    category: "Flora Trekking",
  },
  {
    src: jungleTrakkingThree,
    title: "Watchtower Glade Overlook",
    location: "Dangmal Island Meadow",
    category: "Wildlife Trail",
  },
  {
    src: jungleTrakkingFour,
    title: "Tidal Creek Buffer Trail",
    location: "Suajore Creek Shoreline",
    category: "Creek Trek",
  },
  {
    src: jungleTrakkingFive,
    title: "Historical Hunting Tower & Ruins",
    location: "Kanika King Heritage Trail",
    category: "Heritage Circuit",
  },
  {
    src: jungleTrakkingSix,
    title: "Coastal Sandbar & Casuarina Trek",
    location: "Habalikhati Beach Trail",
    category: "Coastal Wilderness",
  },
];

const navTabs = [
  { id: "jungle-treks", label: "Guided Jungle Treks" },
  { id: "trek-guide", label: "Trail Rules & Guide" },
  { id: "book-trek", label: "Book Jungle Trek" },
  { id: "trek-gallery", label: "Wilderness Gallery" },
];

const heroStats = [
  { value: "3 – 3.5 hrs", label: "Safari & Trek Slot" },
  { value: "Oct – Feb", label: "Best Safari Season" },
  { value: "18 Seater", label: "Authorized Boats" },
  { value: "Dangmal", label: "Core Trail Hub" },
];

const trekPackages = [
  {
    tag: "MOST POPULAR",
    title: "Dangmal Core Mangrove Circuit",
    route:
      "Dangmal Jetty → Ancient Hunting Tower → Forest Canopy Loop → Crocodile Enclosure",
    duration: "3 to 3.5 Hours",
    highlights:
      "Trek through thickets of Sundari and Phoenix paludosa, spot spotted deer, wild boars, monitor lizards, and native kingfishers with forest naturalists.",
    capacity: "18 Seater Boat Transfer & Guided Trek",
  },
  {
    tag: "COASTAL EXPEDITION",
    title: "Habalikhati Beach & Mangrove Trail",
    route:
      "Habalikhati Forest Jetty → Casuarina Groves → Coastal Dune Walk → Habalikhati Shore",
    duration: "3 to 3.5 Hours",
    highlights:
      "A scenic trek traversing dense coastal buffer jungle, pristine secluded beaches, and natural creeks frequented by marine shorebirds and raptors.",
    capacity: "18 Seater Boat & Eco-Guide",
  },
  {
    tag: "HERITAGE & BOTANY",
    title: "Old Kanika Palace & Delta Trail",
    route:
      "Dangmal Ghat → Ancient Hunting Lodge Ruins → Sacred Lotus Pond → Core Watchtower",
    duration: "3 to 3.5 Hours",
    highlights:
      "Explore historical remnants of the Kanika Royal Dynasty, identify 30+ true mangrove associates, and observe raptor nesting canopies.",
    capacity: "18 Seater Boat with Senior Forest Naturalist",
  },
];

const trekkingFAQs = [
  {
    q: "Are independent, unguided treks permitted inside Bhitarkanika National Park?",
    a: "No. Solo and unguided walking inside the sanctuary is strictly prohibited due to active populations of giant saltwater crocodiles, wild boars, and venomous snakes. All jungle treks must be accompanied by licensed Forest Department guides arranged via Bhitarkanika Boat Booking.",
  },
  {
    q: "How do trekkers reach the starting points of the jungle trails?",
    a: "The most popular nature trails are located on Dangmal Island and near the creeks. Guests board forest-authorized 18-seater vessels operated by Bhitarkanika Boat Booking at Khola or Jaynagar jetty, cruising across scenic waterways directly to the trailheads.",
  },
  {
    q: "What footwear and gear are required for jungle trekking?",
    a: "Sturdy, closed-toe walking shoes or light hiking boots are mandatory. Long breathable trousers, earth-tone clothing (olive, khaki, brown), mosquito repellent, drinking water, and binoculars are strongly recommended.",
  },
  {
    q: "Are the jungle trails suitable for children and senior citizens?",
    a: "Yes. The primary Dangmal forest circuit features flat terrain and designated wooden boardwalk sections suitable for visitors of average fitness. Alternative easy-paced nature walks can be organized upon request.",
  },
  {
    q: "What season is optimal for jungle trekking in Bhitarkanika?",
    a: "The best months are from October through February when humidity is low, migratory birds are active, and forest trails remain dry. The core sanctuary is completely closed annually from May 1 to July 31 for the crocodile breeding season.",
  },
];

// ============================================
// COMPONENT
// ============================================

const JungleTrakking = () => {
  const [activeTab, setActiveTab] = useState("jungle-treks");
  const [activeImage, setActiveImage] = useState(null);
  const [faqIndex, setFaqIndex] = useState(0);

  const scrollToTop = () => {
    document.getElementById("jungle-trakking")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);

    if (tabId === "trek-guide") {
      setFaqIndex(0);
    }

    scrollToTop();
  };

  const handleBookPackage = () => {
    handleTabChange("book-trek");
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
    <section className="JungleTrakking" id="jungle-trakking">
      <div className="JungleTrakking__layout">
        {/* MAIN CONTENT */}
        <main className="JungleTrakking__main" key={activeTab}>
          {/* 1. JUNGLE TREKS OVERVIEW */}
          {activeTab === "jungle-treks" && (
            <div className="JungleTrakking__viewPane">
              <div className="JungleTrakking__eyebrow">
                <span className="JungleTrakking__eyebrowLine" />
                <span>BHITARKANIKA BOAT BOOKING • ECO TRAILS &amp; TREKKING</span>
              </div>

              <h1 className="JungleTrakking__pageTitle">
                Guided Jungle Trekking{" "}
                <span>Through Primeval Mangrove Trails.</span>
              </h1>

              <p className="JungleTrakking__lead">
                Step off an authorized 18-seater boat and journey into the heart
                of India’s second largest mangrove biosphere with Bhitarkanika
                Boat Booking. Led by certified forest naturalists and local
                trackers, explore winding dirt circuits, centuries-old hunting
                lodge ruins, deer grazing glades, and coastal forest paths that
                reveal the untamed wilderness of Bhitarkanika.
              </p>

              <figure className="JungleTrakking__heroFigure">
                <img
                  className="JungleTrakking__heroImage"
                  src={jungleTrakkingOne}
                  alt="Guided nature trail and jungle trekking in Bhitarkanika National Park"
                />

                <span className="JungleTrakking__heroChip">
                  <Icon name="pin" /> Khola · Chandbali
                </span>

                <figcaption className="JungleTrakking__heroCaption">
                  <span className="JungleTrakking__heroCaptionDot" />
                  <span>
                    Bhitarkanika Boat Booking • 18-Seater Transfers &amp;
                    Certified Trackers
                  </span>
                </figcaption>
              </figure>

              <div className="JungleTrakking__stats">
                {heroStats.map((stat) => (
                  <div key={stat.label} className="JungleTrakking__stat">
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>

              {/* HIGHLIGHT PILLARS */}
              <div className="JungleTrakking__featureGrid">
                <div className="JungleTrakking__specBox">
                  <span className="JungleTrakking__specNum">01</span>
                  <h3>Certified Naturalists</h3>
                  <p>
                    Every walking group is led by an experienced local eco-guide
                    trained to read tracks, spot camouflaged fauna, and maintain
                    strict forest safety.
                  </p>
                </div>

                <div className="JungleTrakking__specBox">
                  <span className="JungleTrakking__specNum">02</span>
                  <h3>18-Seater Boat Transfers</h3>
                  <p>
                    Seamless 18-seater motorboat connections departing from Khola
                    and Jaynagar entry jetties deliver trekkers directly to core
                    forest walking trailheads.
                  </p>
                </div>

                <div className="JungleTrakking__specBox">
                  <span className="JungleTrakking__specNum">03</span>
                  <h3>Rich Wildlife Sightings</h3>
                  <p>
                    Walk along natural clearings populated by herds of spotted
                    deer, wild boars, monitor lizards, tree-dwelling crabs, and
                    exotic kingfishers.
                  </p>
                </div>
              </div>

              {/* TREK PACKAGES */}
              <div className="JungleTrakking__packageSection">
                <div className="JungleTrakking__subHeader">
                  <span>CURATED FOREST EXPEDITIONS</span>
                  <h2>Featured Bhitarkanika Trekking Circuits</h2>
                </div>

                <div className="JungleTrakking__packageGrid">
                  {trekPackages.map((pkg) => (
                    <div
                      key={pkg.title}
                      className="JungleTrakking__packageCard"
                    >
                      <span className="JungleTrakking__packageTag">
                        {pkg.tag}
                      </span>
                      <h3>{pkg.title}</h3>
                      <p className="JungleTrakking__packageRoute">
                        <strong>Circuit:</strong> {pkg.route}
                      </p>
                      <div className="JungleTrakking__packageMeta">
                        <span>
                          <Icon name="clock" /> {pkg.duration}
                        </span>
                        <span>
                          <Icon name="users" /> {pkg.capacity}
                        </span>
                      </div>
                      <p className="JungleTrakking__packageDesc">
                        {pkg.highlights}
                      </p>

                      <div className="JungleTrakking__packageActions">
                        <button
                          type="button"
                          className="JungleTrakking__pkgBtn"
                          onClick={handleBookPackage}
                        >
                          Book This Trek ↗
                        </button>

                        <WhatsAppLink
                          className="JungleTrakking__pkgBtn JungleTrakking__pkgBtn--wa"
                          message={`Hello Bhitarkanika Boat Booking! I'm interested in the "${pkg.title}". Please share availability and pricing.`}
                        >
                          <WaIcon /> Ask on WhatsApp
                        </WhatsAppLink>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="JungleTrakking__actionBanner">
                <div>
                  <h3>
                    Ready for a Wilderness Trek with Bhitarkanika Boat Booking?
                  </h3>
                  <p>
                    Pre-book your 18-seater boat transfer and forest trekking
                    permits early to secure experienced naturalists during peak
                    season (Oct – Feb).
                  </p>
                </div>

                <div className="JungleTrakking__bannerActions">
                  <button
                    type="button"
                    className="JungleTrakking__btnPrimary"
                    onClick={() => handleTabChange("book-trek")}
                  >
                    Reserve Jungle Trek ↗
                  </button>
                  <WhatsAppLink className="JungleTrakking__btnWhatsApp">
                    <WaIcon /> Chat on WhatsApp
                  </WhatsAppLink>
                </div>
              </div>
            </div>
          )}

          {/* 2. TRAIL RULES & GUIDE */}
          {activeTab === "trek-guide" && (
            <div className="JungleTrakking__viewPane">
              <div className="JungleTrakking__eyebrow">
                <span className="JungleTrakking__eyebrowLine" />
                <span>EXPEDITION SAFETY &amp; TRAIL LOGISTICS</span>
              </div>

              <h1 className="JungleTrakking__pageTitle">
                Everything Required <span>To Trek Safely in Bhitarkanika.</span>
              </h1>

              <p className="JungleTrakking__lead">
                Ensure a safe and responsible walking safari across Bhitarkanika
                with essential field rules, clothing recommendations, permit
                protocols, and timing.
              </p>

              <div className="JungleTrakking__planAccordion">
                {trekkingFAQs.map((item, index) => {
                  const isOpen = faqIndex === index;

                  return (
                    <div
                      key={item.q}
                      className={`JungleTrakking__planItem ${
                        isOpen ? "is-open" : ""
                      }`}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        className="JungleTrakking__planTrigger"
                        onClick={() => setFaqIndex(isOpen ? -1 : index)}
                      >
                        <span className="JungleTrakking__planIndex">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="JungleTrakking__planQuestion">
                          {item.q}
                        </span>
                        <span className="JungleTrakking__planToggle">
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>

                      {isOpen && (
                        <p className="JungleTrakking__planAnswer">{item.a}</p>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="JungleTrakking__routeBox">
                <h3>Sanctuary Trekking Protocol &amp; Safety Directives</h3>

                <ul>
                  <li>
                    <strong>Stay on Marked Pathways:</strong> Never wander off
                    the designated cleared paths. The mangrove undergrowth
                    contains concealed mud holes, breathing pneumatophore spikes,
                    and active reptile habitats.
                  </li>

                  <li>
                    <strong>Maintain Strict Silence:</strong> Keep voices low to
                    avoid startling spotted deer and to hear bird calls, alarm
                    barks, and guide instructions.
                  </li>

                  <li>
                    <strong>No Plastic &amp; Zero Waste:</strong> Bhitarkanika is
                    a strictly enforced no-plastic zone. Trekkers must carry
                    non-disposable water bottles and carry all belongings back
                    out.
                  </li>

                  <li>
                    <strong>Safe Crocodile Distance:</strong> Never approach muddy
                    creek banks or water edges on foot. Saltwater crocodiles
                    ambush from underwater shelves.
                  </li>
                </ul>

                <p className="JungleTrakking__routeNote">
                  <strong>Annual Park Closure:</strong> All trekking trails and
                  boat safaris are strictly closed between{" "}
                  <strong>May 1 and July 31</strong> every year during the
                  saltwater crocodile nesting and breeding season.
                </p>
              </div>

              <div className="JungleTrakking__actionBanner">
                <div>
                  <h3>Have Photography, Birding, or Group Inquiries?</h3>
                  <p>
                    Speak with Bhitarkanika Boat Booking coordinators for custom
                    sunrise walking trails, photography paces, and group
                    excursions.
                  </p>
                </div>

                <div className="JungleTrakking__bannerActions">
                  <button
                    type="button"
                    className="JungleTrakking__btnPrimary"
                    onClick={() => handleTabChange("book-trek")}
                  >
                    Send Trek Inquiry ↗
                  </button>
                  <WhatsAppLink
                    className="JungleTrakking__btnWhatsApp"
                    message="Hello Bhitarkanika Boat Booking! I have a question about jungle trekking availability and timing."
                  >
                    <WaIcon /> Chat on WhatsApp
                  </WhatsAppLink>
                </div>
              </div>
            </div>
          )}

          {/* 3. BOOK JUNGLE TREK */}
          {activeTab === "book-trek" && (
            <div className="JungleTrakking__viewPane">
              <div className="JungleTrakking__eyebrow">
                <span className="JungleTrakking__eyebrowLine" />
                <span>BHITARKANIKA BOAT BOOKING • EXPEDITION REGISTRATION</span>
              </div>

              <h1 className="JungleTrakking__pageTitle">
                Reserve Your Guided <span>Jungle Trek in Bhitarkanika.</span>
              </h1>

              <p className="JungleTrakking__lead">
                Submit your target trekking dates and party details.
                Bhitarkanika Boat Booking will coordinate forest gate manifests,
                18-seater boat transfers, and assign licensed eco-guides for
                your excursion.
              </p>

              <EnquireNow isInline={true} />
            </div>
          )}

          {/* 4. TREK GALLERY */}
          {activeTab === "trek-gallery" && (
            <div className="JungleTrakking__viewPane">
              <div className="JungleTrakking__eyebrow">
                <span className="JungleTrakking__eyebrowLine" />
                <span>BHITARKANIKA BOAT BOOKING • TRAIL ARCHIVE</span>
              </div>

              <h1 className="JungleTrakking__pageTitle">
                Glimpses Along the <span>Forest Pathways.</span>
              </h1>

              <p className="JungleTrakking__lead">
                Explore photographs from guided treks through the ancient mangrove
                stands, elevated boardwalks, and coastal dunes of Bhitarkanika.
                Click any image to view full-screen details.
              </p>

              <div className="JungleTrakking__galleryPageGrid">
                {galleryImages.map((img, index) => (
                  <button
                    key={`${img.title}-${index}`}
                    type="button"
                    className="JungleTrakking__galleryPageCard"
                    onClick={() => setActiveImage(index)}
                    aria-label={`View ${img.title}`}
                  >
                    <img src={img.src} alt={img.title} loading="lazy" />

                    <span className="JungleTrakking__galleryCardOverlay">
                      <span>{img.category}</span>
                      <span className="JungleTrakking__galleryCardTitle">
                        {img.title}
                      </span>
                      <span className="JungleTrakking__galleryLocation">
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
        <aside className="JungleTrakking__sidebar">
          {/* NAVIGATION */}
          <div className="JungleTrakking__sideBox">
            <div className="JungleTrakking__sideTitle">
              <span />
              <h2>Explore Trek Desk</h2>
            </div>

            <nav
              className="JungleTrakking__serviceNav"
              aria-label="Explore jungle trekking services"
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
                    <span className="JungleTrakking__navArrow">↗</span>
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* SUPPORT CARD → WHATSAPP */}
          <div className="JungleTrakking__supportCard">
            <div className="JungleTrakking__supportIcon" aria-hidden="true">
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

            <div className="JungleTrakking__supportHeading">
              <span>BHITARKANIKA BOAT BOOKING</span>
              <h3>Need Trek Advice?</h3>
            </div>

            <p>
              Tidal levels dictate boat transit times to the island trailheads.
              Speak directly with our dock managers for today's tide charts and
              certified naturalist allocations.
            </p>

            <WhatsAppLink className="JungleTrakking__supportWa">
              <span className="JungleTrakking__waBadge">
                <WaIcon />
              </span>
              <span className="JungleTrakking__waText">
                <strong>Connect with Jetty Desk</strong>
                <small>Chat on WhatsApp · {WHATSAPP_DISPLAY}</small>
              </span>
              <span className="JungleTrakking__waArrow" aria-hidden="true">
                ↗
              </span>
            </WhatsAppLink>
          </div>

          {/* QUICK LINKS */}
          <div className="JungleTrakking__sideBox JungleTrakking__downloads">
            <div className="JungleTrakking__sideTitle">
              <span />
              <h2>Sanctuary Quick Links</h2>
            </div>

            <div className="JungleTrakking__downloadGrid">
              <button
                type="button"
                className={
                  activeTab === "jungle-treks" ? "is-active-btn" : ""
                }
                onClick={() => handleTabChange("jungle-treks")}
              >
                <span className="JungleTrakking__downloadIcon">01</span>
                <strong>Trail Circuits</strong>
                <small>View routes ↗</small>
              </button>

              <button
                type="button"
                className={activeTab === "trek-guide" ? "is-active-btn" : ""}
                onClick={() => handleTabChange("trek-guide")}
              >
                <span className="JungleTrakking__downloadIcon">02</span>
                <strong>Safety Rules</strong>
                <small>Read guidelines ↗</small>
              </button>
            </div>
          </div>

          {/* CONTACT INFO */}
          <div className="JungleTrakking__sideBox JungleTrakking__contactBox">
            <div className="JungleTrakking__sideTitle">
              <span />
              <h2>Bhitarkanika Boat Booking</h2>
            </div>

            <div className="JungleTrakking__contactInfo">
              <span className="JungleTrakking__contactInfoIcon">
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

            <div className="JungleTrakking__contactInfo">
              <span className="JungleTrakking__contactInfoIcon JungleTrakking__contactInfoIcon--wa">
                <WaIcon />
              </span>
              <div>
                <strong>Boat Service WhatsApp</strong>
                <WhatsAppLink>{WHATSAPP_DISPLAY}</WhatsAppLink>
              </div>
            </div>

            <div className="JungleTrakking__contactInfo">
              <span className="JungleTrakking__contactInfoIcon">
                <Icon name="mail" />
              </span>
              <div>
                <strong>Official Trekking Inquiries</strong>
                <a href="mailto:safari@bhitarakanikaboatservice.com">
                  safari@bhitarakanikaboatservice.com
                </a>
              </div>
            </div>

            <div className="JungleTrakking__contactInfo">
              <span className="JungleTrakking__contactInfoIcon">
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
          className="JungleTrakking__lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Jungle trekking photograph viewer"
          onClick={() => setActiveImage(null)}
        >
          <div
            className="JungleTrakking__lightboxBox"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="JungleTrakking__lightboxClose"
              aria-label="Close image viewer"
              onClick={() => setActiveImage(null)}
            >
              ✕
            </button>

            <img
              src={galleryImages[activeImage].src}
              alt={galleryImages[activeImage].title}
            />

            <div className="JungleTrakking__lightboxCaption">
              <div>
                <span>{galleryImages[activeImage].category}</span>
                <h3>{galleryImages[activeImage].title}</h3>
                <small>
                  <Icon name="pin" /> {galleryImages[activeImage].location}
                </small>
              </div>

              <span className="JungleTrakking__lightboxCount">
                {String(activeImage + 1).padStart(2, "0")} /{" "}
                {String(galleryImages.length).padStart(2, "0")}
              </span>
            </div>

            <div className="JungleTrakking__lightboxControls">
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
                className="JungleTrakking__lightboxWa"
                message={`Hello Bhitarkanika Boat Booking! I liked "${galleryImages[activeImage].title}" (${galleryImages[activeImage].location}). Can I book a trek to this area?`}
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

export default JungleTrakking;