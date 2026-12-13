import { useRef, useState } from 'react'
import { FiArrowUpRight, FiClock, FiMap, FiMapPin, FiX } from 'react-icons/fi'
import { CONTACT, LOCATION } from '../constants'

export default function Location() {
  const [open, setOpen] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const toggle = useRef(null)

  function toggleMap() {
    setLoaded(false)
    setOpen(value => !value)
  }

  function handleKey(event) {
    if (open && event.key === 'Escape') {
      toggleMap()
      toggle.current.focus({ preventScroll: true })
    }
  }

  return (
    <section id="location" className="split" aria-labelledby="visit-heading" onKeyDown={handleKey}>
      <div data-rise>
        <div className="kicker">Visit our shop</div>
        <h2 id="visit-heading">Azam <em>Market</em></h2>
        <address><FiMapPin aria-hidden="true"/><span>Shop 6 A, Chuna Mandi Chowk<br/>Azam Market, Lahore, Pakistan</span></address>
        <p><FiClock aria-hidden="true"/>Open daily · {CONTACT.hours.daily}</p>
        <div className="actions">
          <a className="wine" href={LOCATION.directionsLink} target="_blank" rel="noreferrer">
            Get Directions <FiArrowUpRight aria-hidden="true"/>
          </a>
        </div>
      </div>
      <div className="atlas" data-open={open} data-rise>
        <img src="/assets/azam-market.jpg" loading="lazy" aria-hidden={open}
          alt="Illustration of shoppers browsing embroidered cloth beneath the sunlit awnings of Azam Market"/>
        <div className="map-toolbar">
          {open && <span>Shop 6 A · Lahore</span>}
          <button type="button" ref={toggle} onClick={toggleMap} aria-expanded={open} aria-controls="store-map">
            {open ? <FiX aria-hidden="true"/> : <FiMap aria-hidden="true"/>}
            {open ? 'Hide map' : 'Show map'}
          </button>
        </div>
        <div id="store-map" hidden={!open}>
          {open && <>
            {!loaded && <span role="status">Loading map…</span>}
            <iframe src={LOCATION.mapEmbedUrl} title="Khushboo by Noor Arts, Azam Market, Lahore"
              onLoad={()=>setLoaded(true)} allowFullScreen/>
          </>}
        </div>
      </div>
    </section>
  )
}
