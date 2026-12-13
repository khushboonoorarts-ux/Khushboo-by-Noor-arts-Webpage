import { FaInstagram, FaFacebook, FaTwitter, FaTiktok } from 'react-icons/fa'
import { FiArrowUp } from 'react-icons/fi'
import { NAV_ITEMS, SOCIAL_LINKS, FOOTER } from '../constants'
import { Flower } from './Header'

const icons = {instagram:FaInstagram,facebook:FaFacebook,twitter:FaTwitter,tiktok:FaTiktok}

export default function Footer({onOpenPrivacy,onOpenTerms}) {
  return <footer onFocus={event=>{
    // Keyboard navigation must uncover links still behind the contact section.
    if (event.target.matches(':focus-visible')) {
      event.currentTarget.scrollIntoView({block:'end', behavior:'instant'})
    }
  }}>
    <div className="endpaper">
    <div className="panorama" aria-hidden="true">
      <img loading="lazy" src="/assets/lahore-dusk.jpg" alt=""/>
      <div className="night-title"><Flower/>Khushboo<small>By Noor Arts</small></div>
    </div>
    <div className="footline">
      <a className="foot-address" href="#location">Azam Market, Lahore</a>
      <nav aria-label="Footer">{NAV_ITEMS.slice(1).map(({name,to})=><a key={to} href={'#'+to}>{name}</a>)}</nav>
      <div>{Object.entries(SOCIAL_LINKS).map(([key,url])=>{
        const Icon = icons[key]
        return <a key={key} href={url} target="_blank" rel="noreferrer" aria-label={key}><Icon/></a>
      })}</div>
    </div>
    <div className="fine">
      <p>{FOOTER.copyright(new Date().getFullYear())}</p>
      <button onClick={onOpenPrivacy}>Privacy</button>
      <button onClick={onOpenTerms}>Terms</button>
      <a href="#hero">Back to top <FiArrowUp/></a>
    </div>
    </div>
  </footer>
}
