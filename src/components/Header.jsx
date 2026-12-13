import { useEffect, useRef, useState } from 'react'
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
  const [active,setActive] = useState('hero')
  const [open,setOpen] = useState(false)

  useEffect(()=>{
    const sections = NAV_ITEMS.map(({to})=>document.getElementById(to))
    const desktop = window.matchMedia('(min-width: 1080px)')
    const update = () => {
      const current = sections.filter(section=>section?.getBoundingClientRect().top <= 150).pop()
      setActive(current?.id || 'hero')
    }
    const resize = () => {
      if (desktop.matches) menu.current.close()
      update()
    }
    const observer = new ResizeObserver(update)
    sections.forEach(section=>observer.observe(section))
    update()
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
      <div className="nav-side">
        {NAV_ITEMS.slice(3).map(sectionLink)}
        <WhatsApp/>
      </div>
    </nav>
    <dialog ref={menu} id="mobile-menu" aria-label="Site menu" onClose={()=>setOpen(false)}>
      <div className="menu-sheet">
        <div className="menu-top">
          <button aria-label="Close menu" onClick={closeMenu}><FiX/></button>
          <Wordmark onClick={closeMenu}/>
          {theme}
        </div>
        <nav aria-label="Mobile">{NAV_ITEMS.map(sectionLink)}</nav>
        <div className="menu-fabric">
          <span>Azam Market, Lahore</span>
          <WhatsApp/>
        </div>
      </div>
    </dialog>
  </header>
}
