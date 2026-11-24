import React, { useEffect, useState } from 'react'
import './Loader.css'
import logo from '../../assets/mlogo.png' // adjust if your logo is elsewhere

const DURATION = 3000 // 3 seconds

const Loader = () => {
  const [hide, setHide] = useState(false)
  const [removed, setRemoved] = useState(false)

  useEffect(() => {
    // lock scroll while loader is visible
    document.body.style.overflow = 'hidden'

    const hideTimer = setTimeout(() => setHide(true), DURATION)
    const removeTimer = setTimeout(() => {
      setRemoved(true)
      document.body.style.overflow = ''
    }, DURATION + 700)

    return () => {
      clearTimeout(hideTimer)
      clearTimeout(removeTimer)
      document.body.style.overflow = ''
    }
  }, [])

  if (removed) return null

  return (
    <div className={`Loader ${hide ? 'Loader-hide' : ''}`}>
      {/* background effects */}
      <div className="Loader-bg-glow"></div>
      <div className="Loader-bg-glow Loader-bg-glow-two"></div>

      <div className="Loader-bubbles">
        {Array.from({ length: 10 }).map((_, i) => (
          <span key={i} className={`Loader-bubble Loader-bubble-${i + 1}`}></span>
        ))}
      </div>

      {/* center content */}
      <div className="Loader-content">
        <div className="Loader-logo-wrap">
          <span className="Loader-ring Loader-ring-one"></span>
          <span className="Loader-ring Loader-ring-two"></span>
          <span className="Loader-ring Loader-ring-three"></span>
          <span className="Loader-pulse"></span>

          <div className="Loader-logo-circle">
            <img src={logo} alt="Bhitarkanika Boat Service" className="Loader-logo" />
            <span className="Loader-shine"></span>
          </div>
        </div>

        <h2 className="Loader-title">
          Bhitarkanika <span>Boat Service</span>
        </h2>
        <p className="Loader-subtitle">Sailing you into the heart of the mangroves</p>

        <div className="Loader-dots">
          <span className="Loader-dot"></span>
          <span className="Loader-dot"></span>
          <span className="Loader-dot"></span>
        </div>
      </div>
    </div>
  )
}

export default Loader