import { useEffect, useRef } from 'react'
import { FaInstagram, FaFacebook, FaTwitter, FaTiktok } from 'react-icons/fa'
import { FiArrowUp } from 'react-icons/fi'
import { NAV_ITEMS, SOCIAL_LINKS, FOOTER } from '../constants'
import { Flower } from './Header'

const icons = {instagram:FaInstagram,facebook:FaFacebook,twitter:FaTwitter,tiktok:FaTiktok}

export default function Footer({onOpenPrivacy,onOpenTerms}) {
  const stage = useRef(null)
  useEffect(()=>{
    const el = stage.current
    let frame
    const measure = ()=>{
      frame = null
      const {top,height} = el.getBoundingClientRect()
      const progress = Math.max(0,Math.min(1,(innerHeight-top)/Math.min(height,innerHeight)))
      el.style.setProperty('--depth',1-progress)
    }
    const schedule = ()=>{ if (!frame) frame=requestAnimationFrame(measure) }
    measure()
    window.addEventListener('scroll',schedule,{passive:true})
    window.addEventListener('resize',schedule)
    const resize = new ResizeObserver(schedule)
    resize.observe(document.body)
    return ()=>{
      resize.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll',schedule)
      window.removeEventListener('resize',schedule)
    }
  },[])
  return <footer ref={stage}>
    <div className="endpaper">
    <div className="panorama" aria-hidden="true">
      <img loading="lazy" src="/assets/lahore-dusk.jpg" alt=""/>
      <div className="night-title"><Flower/>Khushboo<small>By Noor Arts</small></div>
    </div>
    <div className="footline">
      <a href="#hero" className="identity"><Flower/><span>Khushboo<small>By Noor Arts</small></span></a>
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
