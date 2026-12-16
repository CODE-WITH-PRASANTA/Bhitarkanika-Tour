import React, { useState } from 'react'
import './HomeTemple.css'

// Temple images
import temple1 from '../../assets/jagannath.jpeg'
import temple2 from '../../assets/shiva.webp'
import temple3 from '../../assets/thanapati.jpeg'

// Round deity images
import deity1 from '../../assets/jagannath-1.jpeg'
import deity2 from '../../assets/shiva-1.webp'
import deity3 from '../../assets/thanapati-2.jpeg'

// Sea beach image
import seaBeach from '../../assets/pentha.jpeg'

const temples = [
  {
    id: 'jagannath',
    name: 'Righagarh Jagannath Temple',
    image: temple1,
    deity: deity1,
    distance: '1 km from Khola jetty',
    note: 'Sri Baladevjew Temple • Kanika Royal Family',
    short:
      'A 100–200-year-old royal heritage shrine in Righagarh, Ishwarpur panchayat, Rajnagar block, Kendrapara.',
    more: 'Work began during the reign of King Biswanath Bhanja, and King Balabhadra Bhanja of Kanika completed it and installed the deities himself. King Rajendra Narayan Bhanjadeo carried out a major restoration that gave the temple its present look, and the Kanika royal family’s temple trust has looked after it since.',
  },
  {
    id: 'shiva',
    name: 'Lord Shiva Temple',
    image: temple2,
    deity: deity2,
    distance: '1.5 km from Khola jetty',
    note: 'Built by the Kanika King Royal Family',
    short: 'A calm and holy place dedicated to Lord Shiva.',
    more: 'Surrounded by greenery, this temple is ideal for prayer and quiet reflection. Built by the Kanika Royal Family, it is especially peaceful for devotees visiting Bhitarkanika.',
  },
  {
    id: 'thanapati',
    name: 'Goddess Maa Thanapati',
    image: temple3,
    deity: deity3,
    distance: 'Bhitarkanika Heritage',
    note: 'Sacred Village Shrine',
    short: 'A colourful temple of Maa Thanapati, full of devotion.',
    more: 'Devotees come here to offer prayers and seek the blessings of the Goddess for protection, peace and prosperity. Its vibrant entrance and lush surroundings make it a memorable stop.',
  },
]

const TempleIcon = () => (
  <svg className="HomeTemple-templeIcon" viewBox="0 0 48 48" aria-hidden="true">
    <path d="M23 2h2v3l7 2-7 2v3c5 1 8 4 8 8H17c0-4 2-7 6-8V2z" />
    <path d="M12 22h24v4H12zM8 28h32v4H8z" />
    <path d="M10 33h5v11h-5zM33 33h5v11h-5zM17 33h14v11h-4v-6a3 3 0 0 0-6 0v6h-4zM5 44h38v3H5z" />
  </svg>
)

const PinIcon = () => (
  <svg className="HomeTemple-pin" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
  </svg>
)

const LeafBranch = ({ side }) => (
  <svg
    className={`HomeTemple-leaves HomeTemple-leaves--${side}`}
    viewBox="0 0 160 160"
    aria-hidden="true"
  >
    <path className="HomeTemple-stem" d="M0 0 C50 30 90 70 110 140" />
    {[
      [30, 16, -20], [22, 42, 65], [62, 40, -10], [52, 70, 70],
      [92, 72, 5], [80, 102, 80], [118, 108, 25], [108, 140, 75],
    ].map(([x, y, r]) => (
      <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="22" ry="9" transform={`rotate(${r} ${x} ${y})`} />
    ))}
  </svg>
)

const HomeTemple = () => {
  const [openId, setOpenId] = useState(null)
  const toggle = (id) => setOpenId((current) => (current === id ? null : id))
  const beachOpen = openId === 'beach'

  return (
    <section className="HomeTemple">
      <LeafBranch side="left" />
      <LeafBranch side="right" />

      <div className="HomeTemple-container">
        <header className="HomeTemple-header">
          <span className="HomeTemple-badge">🍃 EXPLORE VILLAGE HERITAGE</span>
          <h2 className="HomeTemple-title">
            Nearest Temple <span className="HomeTemple-highlight">for Visit</span>
          </h2>
          <p className="HomeTemple-subtitle">
            Spiritual blessings and divine peace await you in the heart of Bhitarkanika.
          </p>
          <div className="HomeTemple-divider">🪷</div>
        </header>

        <div className="HomeTemple-grid">
          {temples.map((temple) => {
            const isOpen = openId === temple.id
            return (
              <article className="HomeTemple-card" key={temple.id}>
                <div className="HomeTemple-media">
                  <img
                    className="HomeTemple-image"
                    src={temple.image}
                    alt={temple.name}
                    loading="lazy"
                  />
                  <img
                    className="HomeTemple-deity"
                    src={temple.deity}
                    alt={`Deity of ${temple.name}`}
                    loading="lazy"
                  />
                  <svg
                    className="HomeTemple-curve"
                    viewBox="0 0 500 60"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path className="HomeTemple-curveGreen" d="M0 18 C130 70 270 -10 500 28 V60 H0 Z" />
                    <path className="HomeTemple-curveWhite" d="M0 27 C130 77 270 0 500 36 V60 H0 Z" />
                  </svg>
                </div>

                <div className="HomeTemple-body">
                  <div className="HomeTemple-info">
                    <TempleIcon />
                    <div className="HomeTemple-details">
                      <h3 className="HomeTemple-name">{temple.name}</h3>
                      {temple.distance && (
                        <p className="HomeTemple-distance">
                          <PinIcon />
                          <span>
                            <strong>{temple.distance}</strong>
                          </span>
                        </p>
                      )}
                    </div>
                  </div>

                  {temple.note && <p className="HomeTemple-note">({temple.note})</p>}

                  <p className="HomeTemple-text">{temple.short}</p>
                  <div
                    id={`HomeTemple-more-${temple.id}`}
                    className={`HomeTemple-more ${isOpen ? 'HomeTemple-more--open' : ''}`}
                  >
                    <div className="HomeTemple-moreInner">
                      <p className="HomeTemple-text">{temple.more}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="HomeTemple-button"
                    onClick={() => toggle(temple.id)}
                    aria-expanded={isOpen}
                    aria-controls={`HomeTemple-more-${temple.id}`}
                  >
                    {isOpen ? 'Read Less ↑' : 'Read More →'}
                  </button>
                </div>
              </article>
            )
          })}
        </div>

        <div className="HomeTemple-beach">
          <img
            className="HomeTemple-beachImage"
            src={seaBeach}
            alt="Pentha Sea Beach"
            loading="lazy"
          />

          <div className="HomeTemple-beachContent">
            <div className="HomeTemple-beachMeta">
              <span className="HomeTemple-beachBadge">🌊 Nearest Sea Beach</span>
              <span className="HomeTemple-seasonPill">Best time: Oct to March</span>
            </div>

            <h3 className="HomeTemple-beachTitle">
              Pentha Sea Beach: <span className="HomeTemple-highlight">A Quiet Coastal Escape in Kendrapara</span>
            </h3>

            <p className="HomeTemple-distance HomeTemple-distance--beach">
              <PinIcon />
              <span>
                About <strong>10 km</strong> from Rajnagar &bull; Roughly <strong>20–22 km</strong> from Bhitarkanika National Park
              </span>
            </p>

            <p className="HomeTemple-text">
              Tucked away on Odisha&apos;s Kendrapara coastline, Pentha Sea Beach is a peaceful stretch of sand where the Bay of Bengal meets a small fishing village—fitting easily into a trip to the park.
            </p>

            <div
              id="HomeTemple-more-beach"
              className={`HomeTemple-more ${beachOpen ? 'HomeTemple-more--open' : ''}`}
            >
              <div className="HomeTemple-moreInner">
                <p className="HomeTemple-text">
                  Unlike the busier beaches of Puri or Konark, Pentha is calm and uncrowded. Visitors come for the open sea, the sea breeze, and the sunrise and sunset views, and can watch local fishermen bring in their catch for a slow, unhurried day by the water.
                </p>
                <div className="HomeTemple-tipBox">
                  <strong>Travel tip:</strong> Combine Pentha Beach with a boat safari in Bhitarkanika. Spend the morning among the mangroves, crocodiles and birds, then end the day by the sea.
                </div>
              </div>
            </div>

            <button
              type="button"
              className="HomeTemple-button"
              onClick={() => toggle('beach')}
              aria-expanded={beachOpen}
              aria-controls="HomeTemple-more-beach"
            >
              {beachOpen ? 'Read Less ↑' : 'Read More →'}
            </button>
          </div>

          <p className="HomeTemple-quote">
            Enjoy the Serenity
            <br />
            of Nature
            <span className="HomeTemple-palm">🌴</span>
          </p>
        </div>
      </div>

      <svg
        className="HomeTemple-wave"
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path className="HomeTemple-waveLight" d="M0 30 C240 -10 480 80 760 50 S1220 0 1440 35 V90 H0 Z" />
        <path className="HomeTemple-waveDark" d="M0 55 C300 20 560 100 880 70 S1280 35 1440 60 V90 H0 Z" />
      </svg>
    </section>
  )
}

export default HomeTemple