import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { FiArrowUpRight, FiMoon, FiSun, FiX } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { CONTACT, NAV_ITEMS } from '../constants'
import './Header.css'

export function Flower() {
  return <svg viewBox="-25 -25 50 50" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
    {Array.from({length:8}, (_,i) => <path key={i} transform={'rotate('+i*45+')'} d="M0 -4 Q-11 -14 0 -24 Q11 -14 0 -4 L0 -17"/>)}
    <circle r="3"/>
  </svg>
}

// Encode the inward normal of the rounded rim in the red and green channels.
// The map depends only on geometry, so scrolling never regenerates it.
function GlassLens() {
  const map = useRef(null)
  useEffect(() => {
    if (!CSS.supports('backdrop-filter', 'url(#nav-lens)')) return
    const image = map.current
    const observer = new ResizeObserver(([entry]) => {
      const w = Math.round(entry.contentRect.width)
      const h = Math.round(entry.contentRect.height)
      if (!w || !h) return
      const canvas = document.createElement('canvas')
      canvas.width = w
      canvas.height = h
      const ctx = canvas.getContext('2d')
      const pixels = ctx.createImageData(w, h)
      const r = h / 2
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const dx = x - Math.min(w - r, Math.max(r, x))
          const dy = y - r
          const distance = Math.hypot(dx, dy)
          const bend = 127 * Math.max(0, 1 - Math.abs(r - distance) / 13) ** 2 / (distance || 1)
          const i = 4 * (y * w + x)
          pixels.data[i] = 128 - dx * bend
          pixels.data[i + 1] = 128 - dy * bend
          pixels.data[i + 3] = 255
        }
      }
      ctx.putImageData(pixels, 0, 0)
      image.setAttribute('href', canvas.toDataURL())
    })
    observer.observe(image.closest('nav'))
    return () => observer.disconnect()
  }, [])
  return <svg width="0" height="0" aria-hidden="true" className="glass-defs">
    <filter id="nav-lens" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
      <feImage ref={map} width="100%" height="100%" preserveAspectRatio="none" result="rim"/>
      <feDisplacementMap in="SourceGraphic" in2="rim" scale="22" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </svg>
}

function Wordmark({onClick}) {
  return <a className="identity" href="#hero" aria-label="Khushboo by Noor Arts home" onClick={onClick}>
    <Flower/><span>Khushboo<small>By Noor Arts</small></span>
  </a>
}

function WhatsApp() {
  return <a className="chat-link" href={'https://wa.me/'+CONTACT.whatsapp}
    target="_blank" rel="noreferrer" aria-label="Contact on WhatsApp" title="Contact on WhatsApp">
    <FaWhatsapp/><span>WhatsApp</span>
  </a>
}

export default function Header({ darkMode, toggleDarkMode }) {
  const menu = useRef(null)
  const pill = useRef(null)
  const [active,setActive] = useState('hero')
  const [open,setOpen] = useState(false)

  useLayoutEffect(() => {
    const indicator = pill.current
    const nav = indicator.parentElement
    const link = nav.querySelector('.nav-side a[aria-current]')
    const position = () => {
      const rect = link.getBoundingClientRect()
      if (!rect.width) return
      const x = rect.left - nav.getBoundingClientRect().left - 15
      indicator.style.transform = `translate3d(${x}px,-50%,0)`
      indicator.style.width = `${rect.width + 30}px`
    }
    position()
    // Font swaps and breakpoint changes can move links without a scroll.
    const observer = new ResizeObserver(position)
    observer.observe(nav)
    nav.querySelectorAll('.nav-side a, .identity').forEach(item => observer.observe(item))
    return () => observer.disconnect()
  }, [active])

  useEffect(()=>{
    const sections = NAV_ITEMS.map(({to})=>document.getElementById(to))
    const desktop = window.matchMedia('(min-width: 1080px)')
    // Read layout on resize, not on every scroll event.
    let offsets = []
    let previous
    const update = () => {
      const position = window.scrollY + 150
      let index = offsets.length - 1
      while (index > 0 && offsets[index] > position) index--
      if (index !== previous) {
        previous = index
        setActive(NAV_ITEMS[index].to)
      }
    }
    const measure = () => {
      offsets = sections.map(section=>section.getBoundingClientRect().top + window.scrollY)
      update()
    }
    const resize = () => {
      if (desktop.matches) menu.current.close()
      measure()
    }
    const observer = new ResizeObserver(measure)
    sections.forEach(section=>observer.observe(section))
    observer.observe(menu.current.parentElement)
    measure()
    window.addEventListener('scroll',update,{passive:true})
    desktop.addEventListener('change',resize)
    return ()=>{
      observer.disconnect()
      window.removeEventListener('scroll',update)
      desktop.removeEventListener('change',resize)
    }
  },[])

  function closeMenu() {
    menu.current.close()
  }

  function sectionLink({name,to},index) {
    return <a key={to} href={'#'+to} aria-current={active===to?'location':undefined}
      onClick={closeMenu} style={{'--order':index}}>
      <span>{name}</span><FiArrowUpRight aria-hidden="true"/>
    </a>
  }

  const theme = <button className="theme-switch" onClick={toggleDarkMode}
    aria-label="Dark mode" aria-pressed={darkMode} title={darkMode?'Use light mode':'Use dark mode'}>
    {darkMode?<FiSun/>:<FiMoon/>}
  </button>

  return <header className="mast">
    <nav className="primary-nav" aria-label="Main">
      <div className="nav-side">
        {theme}
        <button className="menu-trigger" aria-label="Open menu" aria-controls="mobile-menu" aria-expanded={open}
          onClick={()=>{menu.current.showModal();setOpen(true)}}>
          <span/><span/>
        </button>
        {NAV_ITEMS.slice(0,3).map(sectionLink)}
      </div>
      <Wordmark/>
      <GlassLens/>
      <span ref={pill} className="nav-pill" aria-hidden="true"/>
      <div className="nav-side">
        {NAV_ITEMS.slice(3).map(sectionLink)}
        <WhatsApp/>
      </div>
    </nav>
    <dialog ref={menu} id="mobile-menu" aria-label="Site menu" onClose={()=>setOpen(false)}
      onClick={event=>{if(event.target===event.currentTarget) closeMenu()}}>
      <div className="menu-sheet">
        <div className="menu-top">
          <button aria-label="Close menu" onClick={closeMenu}><FiX/></button>
          <Wordmark onClick={closeMenu}/>
          {theme}
        </div>
        <div className="menu-panel">
          <nav aria-label="Mobile">{NAV_ITEMS.map(sectionLink)}</nav>
          <div className="menu-fabric">
            <span>Azam Market, Lahore</span>
            <WhatsApp/>
          </div>
        </div>
      </div>
    </dialog>
  </header>
}
