import React, { useEffect, useState } from "react";
import "./SeaFood.css";
import EnquireNow from "../../Components/EnquireNow/EnquireNow";

import seafoodImgOne from "../../assets/sea-food-1.png";
import seafoodImgTwo from "../../assets/sea-food-2.png";
import seafoodImgThree from "../../assets/sea-food-3.png";
import seafoodImgFour from "../../assets/sea-food-4.png";
import seafoodImgFive from "../../assets/sea-food-5.png";
import seafoodImgSix from "../../assets/sea-food-6.png";

// ============================================
// WHATSAPP SETTINGS
// ============================================

const WHATSAPP_NUMBER = "918328982394";
const WHATSAPP_DISPLAY = "+91 83289 82394";
const GENERAL_MESSAGE =
  "Hello Bhitarkanika Boat Booking! I would like to know about fresh seafood dining availability and boat safari schedules.";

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
    className="SeaFood__icon"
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
    className="SeaFood__waIcon"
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
    src: seafoodImgOne,
    title: "Fresh Estuarine Mud Crab Curry (Kankada Jhola)",
    location: "Dangmal Island Dining Hall",
    category: "Delta Delicacy",
  },
  {
    src: seafoodImgTwo,
    title: "Golden Fried Tiger Prawns (Chingudi Bhaja)",
    location: "Khola Jetty Waterfront Kitchen",
    category: "Fresh Catch",
  },
  {
    src: seafoodImgThree,
    title: "Smoked Hilsa (Ilishi Machha Besara)",
    location: "Dhamra Confluence Floating Dining",
    category: "Traditional Odia Thali",
  },
  {
    src: seafoodImgFour,
    title: "Coastal Pomfret Tawa Fry",
    location: "Jaynagar & Khola Coastal Retreat",
    category: "Marine Grill",
  },
  {
    src: seafoodImgFive,
    title: "Claypot Prawn Malai Curry",
    location: "Bhitarkanika Eco Cottage Kitchen",
    category: "Chef's Special",
  },
  {
    src: seafoodImgSix,
    title: "Authentic Odia Coastal Seafood Feast",
    location: "Sanctuary Camp Gazebo",
    category: "Traditional Feast",
  },
];

const navTabs = [
  { id: "seafood-menu", label: "Seafood Dining Packages" },
  { id: "culinary-guide", label: "Fresh Catch & Sourcing Guide" },
  { id: "book-dining", label: "Reserve Seafood Meal" },
  { id: "culinary-gallery", label: "Coastal Culinary Gallery" },
];

const heroStats = [
  { value: "Fresh Catch", label: "Daily River & Sea Haul" },
  { value: "Oct – Feb", label: "Peak Safari Season" },
  { value: "18 Seater", label: "Safari Boat Pairing" },
  { value: "3 – 3.5 hrs", label: "Safari Meal Timing" },
];

const diningPackages = [
  {
    tag: "SIGNATURE FEAST",
    title: "Royal Delta Mud Crab & Prawn Thali",
    route: "Dangmal Island Resort / Khola Waterfront Pavilion",
    duration: "Lunch (12:30 PM – 3:30 PM) / Dinner (7:30 PM – 10:00 PM)",
    highlights:
      "Freshly harvested brackish water mud crabs (Kankada Jhola), jumbo tiger prawns, mustard ilishi curry, steamed coastal rice, dalma, and sweet chhena poda.",
    capacity: "Individual Travellers, Couples & Family Groups",
  },
  {
    tag: "BOAT CRUISE SPECIAL",
    title: "Onboard River Safari Seafood Lunch",
    route: "Khola Jetty → Suajore Creek → River Anchor Point",
    duration: "3 to 3.5 Hours Safari Window",
    highlights:
      "Hot packed estuarine prawn biryani or fish curry meal boxes prepared fresh at the jetty kitchen, coordinated with your boat safari.",
    capacity: "Pre-reserved for 18-Seater Safari Boats",
  },
  {
    tag: "CHEF'S CATCH",
    title: "Live Catch Evening Barbecue & Grill",
    route: "Eco Cottage Lawn / Riverside Campsite Deck",
    duration: "Evening (6:30 PM – 9:30 PM)",
    highlights:
      "Charcoal-grilled river prawns, spice-marinated sea bass (Bhetki), whole pomfret, coastal salads, and warm rotis under the starlit sky.",
    capacity: "Custom Setup for Family & Group Travellers",
  },
];

const culinaryFAQs = [
  {
    q: "How fresh is the seafood served during the Bhitarkanika tours?",
    a: "All seafood is caught daily from local estuarine river mouths, brackish backwaters, and traditional fishing villages adjoining Dhamra and Talchua. Mud crabs and tiger prawns are sourced fresh based on daily guest orders.",
  },
  {
    q: "Can hot seafood meals be pre-ordered with the boat safari?",
    a: "Yes. Bhitarkanika Boat Booking allows travellers to pre-book hot packaged safari meals or full traditional seafood thalis alongside their 18-seater boat safari reservation.",
  },
  {
    q: "Are vegetarian and non-seafood meals available for accompanying guests?",
    a: "Absolutely. Along with our coastal seafood spread, we offer traditional Odia vegetarian thalis (Dalma, Besara, Saga Bhaja, Chhena Tarkari) and chicken curries prepared with care.",
  },
  {
    q: "What local fish and seafood varieties are most recommended?",
    a: "Bhitarkanika's mud crabs, river tiger prawns, estuarine Bhetki (Barramundi), and seasonal Ilishi (Hilsa) from the river confluence are local favorites.",
  },
  {
    q: "Is prior booking mandatory for specialized seafood dining?",
    a: "Advance booking of at least 4 to 6 hours is strongly recommended, especially during the peak Oct – Feb season, as fresh catches are arranged daily based on reservations.",
  },
];

// ============================================
// COMPONENT
// ============================================

const SeaFood = () => {
  const [activeTab, setActiveTab] = useState("seafood-menu");
  const [activeImage, setActiveImage] = useState(null);
  const [faqIndex, setFaqIndex] = useState(0);

  const scrollToTop = () => {
    document.getElementById("seafood-services")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);

    if (tabId === "culinary-guide") {
      setFaqIndex(0);
    }

    scrollToTop();
  };

  const handleBookPackage = () => {
    handleTabChange("book-dining");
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
    <section className="SeaFood" id="seafood-services">
      <div className="SeaFood__layout">
        {/* MAIN CONTENT */}
        <main className="SeaFood__main" key={activeTab}>
          {/* 1. SEAFOOD DINING OVERVIEW */}
          {activeTab === "seafood-menu" && (
            <div className="SeaFood__viewPane">
              <div className="SeaFood__eyebrow">
                <span className="SeaFood__eyebrowLine" />
                <span>
                  BHITARKANIKA BOAT BOOKING • COASTAL CULINARY EXPERIENCES
                </span>
              </div>

              <h1 className="SeaFood__pageTitle">
                Authentic Delta Seafood <span>&amp; Fresh Estuarine Feasts.</span>
              </h1>

              <p className="SeaFood__lead">
                Complement your river expedition with the rich culinary heritage of
                coastal Odisha. Savor fresh estuarine mud crabs, jumbo tiger
                prawns, and spiced Bhetki curated by Bhitarkanika Boat Booking,
                freshly prepared using traditional claypots, mustard pastes, and
                aromatic local spices.
              </p>

              <figure className="SeaFood__heroFigure">
                <img
                  className="SeaFood__heroImage"
                  src={seafoodImgOne}
                  alt="Authentic Odia mud crab curry and prawn seafood spread in Bhitarkanika"
                />

                <span className="SeaFood__heroChip">
                  <Icon name="pin" /> Khola · Chandbali
                </span>

                <figcaption className="SeaFood__heroCaption">
                  <span className="SeaFood__heroCaptionDot" />
                  <span>
                    Bhitarkanika Boat Booking • Daily Fresh Catch &amp; Riverside
                    Kitchens
                  </span>
                </figcaption>
              </figure>

              <div className="SeaFood__stats">
                {heroStats.map((stat) => (
                  <div key={stat.label} className="SeaFood__stat">
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>

              {/* HIGHLIGHT PILLARS */}
              <div className="SeaFood__featureGrid">
                <div className="SeaFood__specBox">
                  <span className="SeaFood__specNum">01</span>
                  <h3>Daily Fresh Catch</h3>
                  <p>
                    Procured every morning from local coastal fishermen around
                    estuary channels for rich flavor and freshness.
                  </p>
                </div>

                <div className="SeaFood__specBox">
                  <span className="SeaFood__specNum">02</span>
                  <h3>Authentic Odia Recipes</h3>
                  <p>
                    Prepared using slow-cooked mustard bases (Besara),
                    traditional spices, and coastal flavors of Odisha.
                  </p>
                </div>

                <div className="SeaFood__specBox">
                  <span className="SeaFood__specNum">03</span>
                  <h3>Boat Safari Sync</h3>
                  <p>
                    Pre-order seafood meals coordinated with your 18-seater boat
                    safari schedule (3 to 3.5 hrs slots) or riverside dining.
                  </p>
                </div>
              </div>

              {/* DINING PACKAGES */}
              <div className="SeaFood__packageSection">
                <div className="SeaFood__subHeader">
                  <span>CURATED COASTAL TASTINGS</span>
                  <h2>Popular Bhitarkanika Seafood Menus</h2>
                </div>

                <div className="SeaFood__packageGrid">
                  {diningPackages.map((pkg) => (
                    <div key={pkg.title} className="SeaFood__packageCard">
                      <span className="SeaFood__packageTag">{pkg.tag}</span>
                      <h3>{pkg.title}</h3>
                      <p className="SeaFood__packageRoute">
                        <strong>Venue:</strong> {pkg.route}
                      </p>
                      <div className="SeaFood__packageMeta">
                        <span>
                          <Icon name="clock" /> {pkg.duration}
                        </span>
                        <span>
                          <Icon name="users" /> {pkg.capacity}
                        </span>
                      </div>
                      <p className="SeaFood__packageDesc">{pkg.highlights}</p>

                      <div className="SeaFood__packageActions">
                        <button
                          type="button"
                          className="SeaFood__pkgBtn"
                          onClick={handleBookPackage}
                        >
                          Reserve This Meal ↗
                        </button>

                        <WhatsAppLink
                          className="SeaFood__pkgBtn SeaFood__pkgBtn--wa"
                          message={`Hello Bhitarkanika Boat Booking! I'm interested in "${pkg.title}". Please share availability and pricing.`}
                        >
                          <WaIcon /> Ask on WhatsApp
                        </WhatsAppLink>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="SeaFood__actionBanner">
                <div>
                  <h3>
                    Plan Fresh Delta Seafood Dining with Bhitarkanika Boat
                    Booking
                  </h3>
                  <p>
                    Reserve your meal alongside your 18-seater boat safari during
                    the Oct – Feb season for fresh daily catches and smooth
                    scheduling.
                  </p>
                </div>

                <div className="SeaFood__bannerActions">
                  <button
                    type="button"
                    className="SeaFood__btnPrimary"
                    onClick={() => handleTabChange("book-dining")}
                  >
                    Reserve Seafood Meal ↗
                  </button>
                  <WhatsAppLink className="SeaFood__btnWhatsApp">
                    <WaIcon /> Chat on WhatsApp
                  </WhatsAppLink>
                </div>
              </div>
            </div>
          )}

          {/* 2. CULINARY GUIDE */}
          {activeTab === "culinary-guide" && (
            <div className="SeaFood__viewPane">
              <div className="SeaFood__eyebrow">
                <span className="SeaFood__eyebrowLine" />
                <span>BHITARKANIKA BOAT BOOKING • SOURCING &amp; PREPARATION</span>
              </div>

              <h1 className="SeaFood__pageTitle">
                From the Estuary <span>to Your Dining Table.</span>
              </h1>

              <p className="SeaFood__lead">
                Discover the local ingredients, fishing traditions, and careful
                preparation behind every coastal meal served during your
                Bhitarkanika experience.
              </p>

              <div className="SeaFood__featureGrid">
                <article className="SeaFood__specBox">
                  <span className="SeaFood__specNum">01</span>
                  <h3>Locally Sourced Ingredients</h3>
                  <p>
                    Our menus highlight seasonal estuarine fish, mud crabs,
                    prawns, local vegetables, and ingredients sourced through
                    nearby fishing communities.
                  </p>
                </article>

                <article className="SeaFood__specBox">
                  <span className="SeaFood__specNum">02</span>
                  <h3>Traditional Coastal Cooking</h3>
                  <p>
                    Regional cooking methods bring together mustard, turmeric,
                    coconut, aromatic spices, and traditional Odia recipes.
                  </p>
                </article>

                <article className="SeaFood__specBox">
                  <span className="SeaFood__specNum">03</span>
                  <h3>Safari Meal Coordination</h3>
                  <p>
                    Advance meal requests help coordinate packed lunches and
                    dining schedules with your planned 18-seater boat safari.
                  </p>
                </article>
              </div>

              <div className="SeaFood__faqSection">
                <div className="SeaFood__subHeader">
                  <span>HELPFUL INFORMATION</span>
                  <h2>Seafood Dining FAQs</h2>
                </div>

                <div className="SeaFood__planAccordion">
                  {culinaryFAQs.map((faq, index) => (
                    <div
                      key={faq.q}
                      className={`SeaFood__planItem ${
                        faqIndex === index ? "is-open" : ""
                      }`}
                    >
                      <button
                        type="button"
                        className="SeaFood__planTrigger"
                        onClick={() =>
                          setFaqIndex(faqIndex === index ? -1 : index)
                        }
                        aria-expanded={faqIndex === index}
                      >
                        <span className="SeaFood__planIndex">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="SeaFood__planQuestion">{faq.q}</span>
                        <span className="SeaFood__planToggle">
                          {faqIndex === index ? "−" : "+"}
                        </span>
                      </button>

                      {faqIndex === index && (
                        <p className="SeaFood__planAnswer">{faq.a}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="SeaFood__actionBanner">
                <div>
                  <h3>Have Group or Specific Dietary Inquiries?</h3>
                  <p>
                    Talk directly to our desk at Bhitarkanika Boat Booking for
                    thali menus, picnic boxes, and safari meal coordination.
                  </p>
                </div>

                <div className="SeaFood__bannerActions">
                  <button
                    type="button"
                    className="SeaFood__btnPrimary"
                    onClick={() => handleTabChange("book-dining")}
                  >
                    Send Dining Inquiry ↗
                  </button>
                  <WhatsAppLink
                    className="SeaFood__btnWhatsApp"
                    message="Hello Bhitarkanika Boat Booking! I have a question about seafood dining and safari bookings."
                  >
                    <WaIcon /> Chat on WhatsApp
                  </WhatsAppLink>
                </div>
              </div>
            </div>
          )}

          {/* 3. BOOK SEAFOOD DINING */}
          {activeTab === "book-dining" && (
            <div className="SeaFood__viewPane">
              <div className="SeaFood__eyebrow">
                <span className="SeaFood__eyebrowLine" />
                <span>BHITARKANIKA BOAT BOOKING • DINING RESERVATIONS</span>
              </div>

              <h1 className="SeaFood__pageTitle">
                Reserve Your Fresh <span>Coastal Seafood Meal.</span>
              </h1>

              <p className="SeaFood__lead">
                Submit your travel dates and dining preferences. Our desk will
                coordinate fresh catch supplies, align meal timings with your
                18-seater boat safari, and assist with your booking.
              </p>

              <EnquireNow isInline={true} />
            </div>
          )}

          {/* 4. CULINARY GALLERY */}
          {activeTab === "culinary-gallery" && (
            <div className="SeaFood__viewPane">
              <div className="SeaFood__eyebrow">
                <span className="SeaFood__eyebrowLine" />
                <span>BHITARKANIKA BOAT BOOKING • FOOD ARCHIVE</span>
              </div>

              <h1 className="SeaFood__pageTitle">
                Dishes from the <span>Estuarine Hearth.</span>
              </h1>

              <p className="SeaFood__lead">
                Explore signature seafood preparations served to travelers in
                Bhitarkanika. Click any dish photograph to view details in full
                screen.
              </p>

              <div className="SeaFood__galleryPageGrid">
                {galleryImages.map((img, index) => (
                  <button
                    key={`${img.title}-${index}`}
                    type="button"
                    className="SeaFood__galleryPageCard"
                    onClick={() => setActiveImage(index)}
                    aria-label={`View ${img.title}`}
                  >
                    <img src={img.src} alt={img.title} loading="lazy" />

                    <span className="SeaFood__galleryCardOverlay">
                      <span>{img.category}</span>
                      <span className="SeaFood__galleryCardTitle">
                        {img.title}
                      </span>
                      <span className="SeaFood__galleryLocation">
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
        <aside className="SeaFood__sidebar">
          {/* NAVIGATION */}
          <div className="SeaFood__sideBox">
            <div className="SeaFood__sideTitle">
              <span />
              <h2>Explore Dining Desk</h2>
            </div>

            <nav
              className="SeaFood__serviceNav"
              aria-label="Explore seafood dining navigation"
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
                    <span className="SeaFood__navArrow">↗</span>
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* SUPPORT CARD → WHATSAPP */}
          <div className="SeaFood__supportCard">
            <div className="SeaFood__supportIcon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"
                  fill="currentColor"
                />
              </svg>
            </div>

            <div className="SeaFood__supportHeading">
              <span>BHITARKANIKA BOAT BOOKING</span>
              <h3>Need Dining Assistance?</h3>
            </div>

            <p>
              Fresh catch availability fluctuates with morning hauls. Message us
              on WhatsApp for today's menu options and 18-seater boat safari
              slots.
            </p>

            <WhatsAppLink className="SeaFood__supportWa">
              <span className="SeaFood__waBadge">
                <WaIcon />
              </span>
              <span className="SeaFood__waText">
                <strong>Connect with Dining Desk</strong>
                <small>Chat on WhatsApp · {WHATSAPP_DISPLAY}</small>
              </span>
              <span className="SeaFood__waArrow" aria-hidden="true">
                ↗
              </span>
            </WhatsAppLink>
          </div>

          {/* QUICK LINKS */}
          <div className="SeaFood__sideBox SeaFood__downloads">
            <div className="SeaFood__sideTitle">
              <span />
              <h2>Dining Quick Links</h2>
            </div>

            <div className="SeaFood__downloadGrid">
              <button
                type="button"
                className={activeTab === "seafood-menu" ? "is-active-btn" : ""}
                onClick={() => handleTabChange("seafood-menu")}
              >
                <span className="SeaFood__downloadIcon">01</span>
                <strong>Menu Tiers</strong>
                <small>View dishes ↗</small>
              </button>

              <button
                type="button"
                className={
                  activeTab === "culinary-guide" ? "is-active-btn" : ""
                }
                onClick={() => handleTabChange("culinary-guide")}
              >
                <span className="SeaFood__downloadIcon">02</span>
                <strong>Catch Guide</strong>
                <small>Sourcing rules ↗</small>
              </button>
            </div>
          </div>

          {/* CONTACT INFO */}
          <div className="SeaFood__sideBox SeaFood__contactBox">
            <div className="SeaFood__sideTitle">
              <span />
              <h2>Bhitarkanika Boat Booking</h2>
            </div>

            <div className="SeaFood__contactInfo">
              <span className="SeaFood__contactInfoIcon">
                <Icon name="pin" />
              </span>
              <div>
                <strong>Kitchen &amp; Dining Hub</strong>
                <p>
                  Khola Entry Ghat, Rajnagar Block, Kendrapara District, Odisha
                  754225
                </p>
              </div>
            </div>

            <div className="SeaFood__contactInfo">
              <span className="SeaFood__contactInfoIcon SeaFood__contactInfoIcon--wa">
                <WaIcon />
              </span>
              <div>
                <strong>Boat Service WhatsApp</strong>
                <WhatsAppLink>{WHATSAPP_DISPLAY}</WhatsAppLink>
              </div>
            </div>

            <div className="SeaFood__contactInfo">
              <span className="SeaFood__contactInfoIcon">
                <Icon name="mail" />
              </span>
              <div>
                <strong>Dining Inquiries</strong>
                <a href="mailto:safari@bhitarakanikaboatservice.com">
                  safari@bhitarakanikaboatservice.com
                </a>
              </div>
            </div>

            <div className="SeaFood__contactInfo">
              <span className="SeaFood__contactInfoIcon">
                <Icon name="clock" />
              </span>
              <div>
                <strong>Kitchen Operating Hours</strong>
                <p>7:00 AM to 9:30 PM (Pre-orders Taken Daily)</p>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* FULLSCREEN LIGHTBOX */}
      {activeImage !== null && (
        <div
          className="SeaFood__lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Seafood photograph viewer"
          onClick={() => setActiveImage(null)}
        >
          <div
            className="SeaFood__lightboxBox"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="SeaFood__lightboxClose"
              aria-label="Close image viewer"
              onClick={() => setActiveImage(null)}
            >
              ✕
            </button>

            <img
              src={galleryImages[activeImage].src}
              alt={galleryImages[activeImage].title}
            />

            <div className="SeaFood__lightboxCaption">
              <div>
                <span>{galleryImages[activeImage].category}</span>
                <h3>{galleryImages[activeImage].title}</h3>
                <small>
                  <Icon name="pin" /> {galleryImages[activeImage].location}
                </small>
              </div>

              <span className="SeaFood__lightboxCount">
                {String(activeImage + 1).padStart(2, "0")} /{" "}
                {String(galleryImages.length).padStart(2, "0")}
              </span>
            </div>

            <div className="SeaFood__lightboxControls">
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
                className="SeaFood__lightboxWa"
                message={`Hello Bhitarkanika Boat Booking! I liked "${galleryImages[activeImage].title}" (${galleryImages[activeImage].location}). Can I book this with my safari?`}
              >
                <WaIcon /> Order with safari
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

export default SeaFood;