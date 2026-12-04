import React, { useEffect, useState } from "react";
import "./SkyWalk.css";
import EnquireNow from "../../Components/EnquireNow/EnquireNow";

import skywalkImgOne from "../../assets/skywalk-1.png";
import skywalkImgTwo from "../../assets/skywalk-2.png";
import skywalkImgThree from "../../assets/skywalk-3.jpeg";
import skywalkImgFour from "../../assets/skywalk-4.png";
import skywalkImgFive from "../../assets/skywalk-5.png";
import skywalkImgSix from "../../assets/skywalk-6.jpeg";

const galleryImages = [
  {
    src: skywalkImgOne,
    title: "Elevated Mangrove Skywalk Pathway",
    location: "Dangmal Core Forest Canopy",
    category: "Canopy Walkway",
  },
  {
    src: skywalkImgTwo,
    title: "Panoramic Wetland Observation Deck",
    location: "Bhitarkanika High Watchtower",
    category: "Observation Point",
  },
  {
    src: skywalkImgThree,
    title: "Canopy Eye-Level Birding Platform",
    location: "Bagagahana Perch Line",
    category: "Avian Spotting",
  },
  {
    src: skywalkImgFour,
    title: "Creek Aerial Overlook Trail",
    location: "Dangmal Backwater Curve",
    category: "Tidal Aerial View",
  },
  {
    src: skywalkImgFive,
    title: "Ancient Sundari Tree Canopy Span",
    location: "Core Boardwalk Section",
    category: "Botanical Canopy",
  },
  {
    src: skywalkImgSix,
    title: "Golden Hour Forest Vista",
    location: "Delta Sky Observation Tower",
    category: "Sunset Deck",
  },
];

const navTabs = [
  { id: "skywalk-overview", label: "Canopy Skywalk & Trails" },
  { id: "visit-guide", label: "Skywalk & Entry Guide" },
  { id: "book-visit", label: "Book Skywalk Tour" },
  { id: "canopy-gallery", label: "Skywalk Photo Gallery" },
];

const heroStats = [
  { value: "3 – 3.5 hrs", label: "Safari & Trail Slot" },
  { value: "Oct – Feb", label: "Best Safari Season" },
  { value: "18 Seater", label: "Authorized Boats" },
  { value: "Dangmal", label: "Core Canopy Hub" },
];

const skywalkExperiences = [
  {
    tag: "TOP RATED",
    title: "Dangmal Canopy Skywalk & Forest Trail",
    route:
      "Dangmal Jetty → Elevated Wooden Boardwalk → Central Canopy Deck → Forest Museum",
    duration: "3 to 3.5 Hours",
    highlights:
      "Stroll safely above the tidal mudflats, view kingfishers and monitor lizards at eye level, and examine giant Sundari tree crowns.",
    capacity: "18 Seater Authorized Boat & Guided Walk",
  },
  {
    tag: "AERIAL WILDLIFE",
    title: "Watchtower Apex & Creek Panorama",
    route:
      "Core Forest Trail → Multi-Tier Watchtower Deck → Crocodile Pond Overlook",
    duration: "3 to 3.5 Hours",
    highlights:
      "Sweeping 360-degree aerial views of the Brahmani-Baitarani delta waterways, openbill flight paths, and distant basking crocodiles.",
    capacity: "18 Seater Boat with Forest Spotter",
  },
  {
    tag: "BOAT & SKYWALK COMBO",
    title: "Full Day Safari & Canopy Expedition",
    route:
      "Khola Jetty Boat Safari → Dangmal Skywalk → Core River Creeks → Return",
    duration: "Full Day / 6–7 Hours (Comprehensive Package)",
    highlights:
      "Seamless blend of tidal creek motorboating by Bhitarkanika Boat Service followed by a guided elevated walk through the core canopy.",
    capacity: "18 Seater Cruisers & Forest Naturalist",
  },
];

const skywalkFAQs = [
  {
    q: "Where is the Mangrove Skywalk located and how do visitors reach it?",
    a: "The elevated canopy boardwalk is situated inside the core Dangmal forest sector. Visitors typically arrive via authorized 18-seater safari boats operated by Bhitarkanika Boat Service departing from Khola Jetty Terminal, disembarking directly at the Dangmal Forest Ghat.",
  },
  {
    q: "Is the elevated boardwalk safe for elderly visitors and children?",
    a: "Yes. The skywalk is a sturdy, high-railed wooden structure built securely above the tidal flood line and mudflats, offering a level walking experience away from ground hazards and wildlife contact.",
  },
  {
    q: "What wildlife can be spotted from the skywalk and observation decks?",
    a: "Because you are elevated within the tree canopy, it provides vantage points for spotting Mangrove Pittas, Black-capped Kingfishers, spotted deer, water monitor lizards, tree-climbing crabs, and basking estuarine crocodiles below.",
  },
  {
    q: "Are separate entry permits required for the Skywalk?",
    a: "Access to the Skywalk and watchtowers is included under the general Bhitarkanika Wildlife Sanctuary entry permits. Bhitarkanika Boat Service manages passenger permit clearances and guide allocations at the jetty counters.",
  },
  {
    q: "What is the best time of day to experience the Skywalk?",
    a: "Early mornings and late afternoons during the October to February season offer cooler canopy breezes, active bird choruses, and golden photographic lighting across the delta treetops.",
  },
];

const SkyWalk = () => {
  const [activeTab, setActiveTab] = useState("skywalk-overview");
  const [activeImage, setActiveImage] = useState(null);
  const [faqIndex, setFaqIndex] = useState(0);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);

    if (tabId === "visit-guide") setFaqIndex(0);

    document.getElementById("skywalk-experience")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  useEffect(() => {
    if (activeImage === null) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setActiveImage(null);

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
    <section className="SkyWalk" id="skywalk-experience">
      <div className="SkyWalk__layout">
        <main className="SkyWalk__main" key={activeTab}>
          {/* 1. SKYWALK OVERVIEW */}
          {activeTab === "skywalk-overview" && (
            <div className="SkyWalk__viewPane">
              <div className="SkyWalk__eyebrow">
                <span className="SkyWalk__eyebrowLine" />
                <span>BHITARKANIKA BOAT BOOKING • CANOPY EXPEDITIONS</span>
              </div>

              <h1 className="SkyWalk__pageTitle">
                Elevated Skywalk <span>Above Tidal Mangrove Forests.</span>
              </h1>

              <p className="SkyWalk__lead">
                Step above the coastal tides and wander along the elevated timber
                skywalks of Bhitarkanika. Seamlessly integrated with our
                18-seater river cruises, this aerial nature trail lets you explore
                the untouched core canopy of Dangmal, witness rare birds at eye
                level, and view estuarine wildlife from secure observation decks.
              </p>

              <figure className="SkyWalk__heroFigure">
                <img
                  className="SkyWalk__heroImage"
                  src={skywalkImgOne}
                  alt="Elevated wooden skywalk above Bhitarkanika mangrove canopy"
                />
                <figcaption className="SkyWalk__heroCaption">
                  <span className="SkyWalk__heroCaptionDot" />
                  <span>
                    Bhitarkanika Boat Service • Forest Boardwalks &amp; High
                    Observation Platforms
                  </span>
                </figcaption>
              </figure>

              <div className="SkyWalk__stats">
                {heroStats.map((stat) => (
                  <div key={stat.label} className="SkyWalk__stat">
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>

              <div className="SkyWalk__featureGrid">
                <div className="SkyWalk__specBox">
                  <span className="SkyWalk__specNum">01</span>
                  <h3>Canopy-Level Immersion</h3>
                  <p>
                    Walk safely above the tidal silt floor through dense crowns of
                    Sundari, Avicennia, and intertwining climber vines.
                  </p>
                </div>

                <div className="SkyWalk__specBox">
                  <span className="SkyWalk__specNum">02</span>
                  <h3>Multi-Tier Watchtower</h3>
                  <p>
                    Ascend panoramic vantage platforms overlooking river
                    confluences, waterfowl heronries, and distant crocodile
                    mudflats.
                  </p>
                </div>

                <div className="SkyWalk__specBox">
                  <span className="SkyWalk__specNum">03</span>
                  <h3>Boat &amp; Trail Sync</h3>
                  <p>
                    Coordinated jetty transfers from Khola directly to the
                    Dangmal forest trailhead with certified Forest Department
                    eco-guides.
                  </p>
                </div>
              </div>

              <div className="SkyWalk__packageSection">
                <div className="SkyWalk__subHeader">
                  <span>CANOPY PACKAGES &amp; TRAILS</span>
                  <h2>Curated Skywalk &amp; Forest Experiences</h2>
                </div>

                <div className="SkyWalk__packageGrid">
                  {skywalkExperiences.map((pkg) => (
                    <div key={pkg.title} className="SkyWalk__packageCard">
                      <span className="SkyWalk__packageTag">{pkg.tag}</span>
                      <h3>{pkg.title}</h3>
                      <p className="SkyWalk__packageRoute">
                        <strong>Trail:</strong> {pkg.route}
                      </p>
                      <div className="SkyWalk__packageMeta">
                        <span>⏱ {pkg.duration}</span>
                        <span>👥 {pkg.capacity}</span>
                      </div>
                      <p className="SkyWalk__packageDesc">{pkg.highlights}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="SkyWalk__actionBanner">
                <div>
                  <h3>
                    Plan Your Skywalk &amp; Boat Safari with Bhitarkanika Boat
                    Booking
                  </h3>
                  <p>
                    Combine your 18-seater river creek cruise with reserved
                    access to the Dangmal canopy boardwalk and watchtower
                    observation platforms (Oct – Feb).
                  </p>
                </div>
                <button
                  type="button"
                  className="SkyWalk__btnPrimary"
                  onClick={() => handleTabChange("book-visit")}
                >
                  Reserve Skywalk Tour ↗
                </button>
              </div>
            </div>
          )}

          {/* 2. VISIT & LOGISTICS GUIDE */}
          {activeTab === "visit-guide" && (
            <div className="SkyWalk__viewPane">
              <div className="SkyWalk__eyebrow">
                <span className="SkyWalk__eyebrowLine" />
                <span>CANOPY LOGISTICS &amp; TRAIL REGULATIONS</span>
              </div>

              <h1 className="SkyWalk__pageTitle">
                Everything Required <span>To Walk the Mangrove Canopy.</span>
              </h1>

              <p className="SkyWalk__lead">
                Review visitor safety guidelines, optimal photography hours,
                permit arrangements, and jetty boat connectivity for the
                Dangmal Skywalk.
              </p>

              <div className="SkyWalk__planAccordion">
                {skywalkFAQs.map((item, index) => {
                  const isOpen = faqIndex === index;

                  return (
                    <div
                      key={item.q}
                      className={`SkyWalk__planItem ${
                        isOpen ? "is-open" : ""
                      }`}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        className="SkyWalk__planTrigger"
                        onClick={() => setFaqIndex(isOpen ? -1 : index)}
                      >
                        <span className="SkyWalk__planIndex">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="SkyWalk__planQuestion">
                          {item.q}
                        </span>
                        <span className="SkyWalk__planToggle">
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>

                      {isOpen && (
                        <p className="SkyWalk__planAnswer">{item.a}</p>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="SkyWalk__routeBox">
                <h3>Connecting Transit &amp; Trail Access</h3>
                <ul>
                  <li>
                    <strong>From Khola Departure Jetty:</strong> Board
                    authorized 18-seater safari crafts via Bhitarkanika Boat
                    Booking. A picturesque cruise delivers passengers directly to
                    Dangmal Ghat.
                  </li>
                  <li>
                    <strong>Dangmal Trail Loop:</strong> The skywalk links the
                    interpretive nature center, captive breeding enclosures,
                    historical watchtower, and core wetland trail.
                  </li>
                  <li>
                    <strong>Best Footwear &amp; Attire:</strong> Comfortable flat
                    walking shoes are recommended. Earth-tone clothing is advised
                    for wildlife photography from the canopy deck.
                  </li>
                </ul>

                <p className="SkyWalk__routeNote">
                  <strong>Sanctuary Regulation:</strong> Feeding wild animals
                  from the skywalk, running along boardwalk rails, and using
                  personal drones are strictly prohibited by the Forest
                  Department.
                </p>
              </div>

              <div className="SkyWalk__actionBanner">
                <div>
                  <h3>Arranging a Group or School Educational Tour?</h3>
                  <p>
                    Talk directly to Bhitarkanika Boat Booking coordinators for
                    specialized naturalist-led canopy walks and group permit
                    clearance.
                  </p>
                </div>
                <button
                  type="button"
                  className="SkyWalk__btnPrimary"
                  onClick={() => handleTabChange("book-visit")}
                >
                  Inquire for Groups ↗
                </button>
              </div>
            </div>
          )}

          {/* 3. BOOK SKYWALK TOUR */}
          {activeTab === "book-visit" && (
            <div className="SkyWalk__viewPane">
              <div className="SkyWalk__eyebrow">
                <span className="SkyWalk__eyebrowLine" />
                <span>BHITARKANIKA BOAT BOOKING • EXPEDITION REGISTRATION</span>
              </div>

              <h1 className="SkyWalk__pageTitle">
                Reserve Your Canopy <span>Skywalk Experience.</span>
              </h1>

              <p className="SkyWalk__lead">
                Submit your expected travel dates and party details.
                Bhitarkanika Boat Service will synchronize your boat departure
                from Khola Jetty with Dangmal Skywalk passes and dedicated
                naturalist guides.
              </p>

              <EnquireNow isInline={true} />
            </div>
          )}

          {/* 4. CANOPY GALLERY */}
          {activeTab === "canopy-gallery" && (
            <div className="SkyWalk__viewPane">
              <div className="SkyWalk__eyebrow">
                <span className="SkyWalk__eyebrowLine" />
                <span>BHITARKANIKA BOAT BOOKING • CANOPY PERSPECTIVES</span>
              </div>

              <h1 className="SkyWalk__pageTitle">
                Views from the <span>Mangrove Treetops.</span>
              </h1>

              <p className="SkyWalk__lead">
                Preview views along the elevated wooden boardwalks, watchtower
                perches, and creek bridges across Bhitarkanika. Click any image
                to view details in full screen.
              </p>

              <div className="SkyWalk__galleryPageGrid">
                {galleryImages.map((img, index) => (
                  <button
                    key={`${img.title}-${index}`}
                    type="button"
                    className="SkyWalk__galleryPageCard"
                    onClick={() => setActiveImage(index)}
                    aria-label={`View ${img.title}`}
                  >
                    <img src={img.src} alt={img.title} loading="lazy" />
                    <span className="SkyWalk__galleryCardOverlay">
                      <span>{img.category}</span>
                      <span className="SkyWalk__galleryCardTitle">
                        {img.title}
                      </span>
                      <span className="SkyWalk__galleryLocation">
                        <span aria-hidden="true">📍</span> {img.location}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </main>

        {/* RIGHT SIDEBAR */}
        <aside className="SkyWalk__sidebar">
          <div className="SkyWalk__sideBox">
            <div className="SkyWalk__sideTitle">
              <span />
              <h2>Explore Skywalk</h2>
            </div>

            <nav
              className="SkyWalk__serviceNav"
              aria-label="Explore skywalk navigation"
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
                    <span className="SkyWalk__navArrow">↗</span>
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="SkyWalk__supportCard">
            <div className="SkyWalk__supportIcon" aria-hidden="true">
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

            <div className="SkyWalk__supportHeading">
              <span>BHITARKANIKA BOAT BOOKING</span>
              <h3>Need Trail Assistance?</h3>
            </div>

            <p>
              Tidal schedules affect boat transfers connecting to the Dangmal
              Skywalk. Reach out to our jetty tour desk for today's tide charts
              and trail availability.
            </p>

            <button
              type="button"
              className="SkyWalk__supportLink"
              onClick={() => handleTabChange("book-visit")}
            >
              <span>Connect with Jetty Desk</span>
              <span aria-hidden="true">↗</span>
            </button>
          </div>

          <div className="SkyWalk__sideBox SkyWalk__downloads">
            <div className="SkyWalk__sideTitle">
              <span />
              <h2>Sanctuary Quick Links</h2>
            </div>

            <div className="SkyWalk__downloadGrid">
              <button
                type="button"
                className={
                  activeTab === "skywalk-overview" ? "is-active-btn" : ""
                }
                onClick={() => handleTabChange("skywalk-overview")}
              >
                <span className="SkyWalk__downloadIcon">01</span>
                <strong>Skywalk Trails</strong>
                <small>View routes ↗</small>
              </button>

              <button
                type="button"
                className={activeTab === "visit-guide" ? "is-active-btn" : ""}
                onClick={() => handleTabChange("visit-guide")}
              >
                <span className="SkyWalk__downloadIcon">02</span>
                <strong>Entry Guide</strong>
                <small>View rules ↗</small>
              </button>
            </div>
          </div>

          <div className="SkyWalk__sideBox SkyWalk__contactBox">
            <div className="SkyWalk__sideTitle">
              <span />
              <h2>Bhitarkanika Boat Booking</h2>
            </div>

            <div className="SkyWalk__contactInfo">
              <span className="SkyWalk__contactInfoIcon" aria-hidden="true">
                📍
              </span>
              <div>
                <strong>Primary Jetty &amp; Dispatch</strong>
                <p>
                  Khola Entry Ghat, Rajnagar Block, Kendrapara District, Odisha
                  754225
                </p>
              </div>
            </div>

            <div className="SkyWalk__contactInfo">
              <span className="SkyWalk__contactInfoIcon" aria-hidden="true">
                ✉
              </span>
              <div>
                <strong>Official Trail Inquiries</strong>
                <a href="mailto:safari@bhitarakanikaboatservice.com">
                  safari@bhitarakanikaboatservice.com
                </a>
              </div>
            </div>

            <div className="SkyWalk__contactInfo">
              <span className="SkyWalk__contactInfoIcon" aria-hidden="true">
                🕒
              </span>
              <div>
                <strong>Skywalk &amp; Gate Operating Hours</strong>
                <p>6:30 AM to 5:00 PM (Sunset Clearance Strictly Enforced)</p>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* FULLSCREEN LIGHTBOX */}
      {activeImage !== null && (
        <div
          className="SkyWalk__lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Canopy Skywalk photograph viewer"
          onClick={() => setActiveImage(null)}
        >
          <div
            className="SkyWalk__lightboxBox"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="SkyWalk__lightboxClose"
              aria-label="Close image viewer"
              onClick={() => setActiveImage(null)}
            >
              ✕
            </button>

            <img
              src={galleryImages[activeImage].src}
              alt={galleryImages[activeImage].title}
            />

            <div className="SkyWalk__lightboxCaption">
              <div>
                <span>{galleryImages[activeImage].category}</span>
                <h3>{galleryImages[activeImage].title}</h3>
                <small>📍 {galleryImages[activeImage].location}</small>
              </div>

              <span className="SkyWalk__lightboxCount">
                {String(activeImage + 1).padStart(2, "0")} /{" "}
                {String(galleryImages.length).padStart(2, "0")}
              </span>
            </div>

            <div className="SkyWalk__lightboxControls">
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

export default SkyWalk;