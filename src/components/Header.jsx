import { useState, useEffect } from 'react'
import { FiMoon, FiSun, FiMenu, FiX } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { CONTACT, NAV_ITEMS } from '../constants'

export function Flower() {
  return <svg viewBox="-25 -25 50 50" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
    {Array.from({length:8}, (_,i) => <path key={i} transform={'rotate('+i*45+')'} d="M0 -4 Q-11 -14 0 -24 Q11 -14 0 -4 L0 -17"/>)}
    <circle r="3"/>
  </svg>
}

export default function Header({ darkMode, toggleDarkMode }) {
  const [open,setOpen] = useState(false)
  const [active,setActive] = useState('hero')
  useEffect(()=>{
    const update = () => setActive(NAV_ITEMS.filter(({to})=>document.getElementById(to)?.getBoundingClientRect().top <= 150).pop()?.to || 'hero')
    update()
    window.addEventListener('scroll',update)
    return ()=>window.removeEventListener('scroll',update)
  },[])
  return <header className="mast" onKeyDown={e=>{if(e.key==='Escape')setOpen(false)}}>
    <a href="#hero" className="identity" onClick={()=>setOpen(false)}><Flower/><span>Khushboo<small>By Noor Arts</small></span></a>
    <nav id="navigation" className={open?'expanded':''}>
      {NAV_ITEMS.map(({name,to})=><a key={to} href={'#'+to} aria-current={active===to?'location':undefined} onClick={()=>setOpen(false)}>{name}</a>)}
    </nav>
    <button onClick={toggleDarkMode} aria-label="Toggle dark mode">{darkMode?<FiSun/>:<FiMoon/>}</button>
    <a className="wine" href={'https://wa.me/'+CONTACT.whatsapp} target="_blank" rel="noreferrer" aria-label="Contact on WhatsApp"><FaWhatsapp/><span>WhatsApp</span></a>
    <button className="menu" aria-controls="navigation" aria-expanded={open} aria-label="Menu" onClick={()=>setOpen(!open)}>{open?<FiX/>:<FiMenu/>}</button>
  </header>
}
