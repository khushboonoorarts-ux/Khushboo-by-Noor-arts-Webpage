import { useState } from 'react'
import { FiArrowUpRight, FiMapPin } from 'react-icons/fi'
import { CONTACT, LOCATION } from '../constants'

export default function Location(){
  const [map,setMap] = useState(false)
  return <section id="location" className="split">
    <div data-rise>
      <div className="kicker">Visit us</div>
      <h2>Azam <em>Market</em></h2>
      <address>Shop 6 A, Chuna Mandi Chowk<br/>Azam Market, Lahore, Pakistan</address>
      <p>Open daily &nbsp; · &nbsp; {CONTACT.hours.daily}</p>
      <div className="actions">
        <a className="wine" href={LOCATION.directionsLink} target="_blank" rel="noreferrer">Get Directions <FiArrowUpRight/></a>
        <button onClick={()=>setMap(!map)} aria-expanded={map}>{map?'Hide map':'Show map'}</button>
      </div>
    </div>
    <div className="atlas" data-rise>
      {map?<iframe loading="lazy" src={LOCATION.mapEmbedUrl} title="Khushboo by Noor Arts in Lahore" allowFullScreen/>:
        <button onClick={()=>setMap(true)} aria-label="Show store map"><FiMapPin/> Lahore</button>}
    </div>
  </section>
}
