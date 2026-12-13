import { useEffect, useState } from 'react'
import { Flower } from './Header'

export default function LoadingScreen() {
  const [opening,setOpening] = useState(false)
  const [visible,setVisible] = useState(() =>
    (!location.hash || location.hash === '#hero') &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  useEffect(()=>{
    if (!visible) return
    // Keep the opening scene aligned with the hero on browser reload.
    const previous = history.scrollRestoration
    history.scrollRestoration = 'manual'
    const showHero = () => window.scrollTo({top:0,behavior:'instant'})
    showHero()
    window.addEventListener('pageshow',showHero)
    const skip = () => setVisible(false)
    const onKey = e => {
      if (['Escape','Tab','PageDown','ArrowDown',' '].includes(e.key)) skip()
    }
    const part = window.setTimeout(()=>setOpening(true),1300)
    const timer = window.setTimeout(skip,2550)
    window.addEventListener('keydown',onKey)
    window.addEventListener('wheel',skip,{passive:true})
    window.addEventListener('touchmove',skip,{passive:true})
    return ()=>{
      window.removeEventListener('pageshow',showHero)
      history.scrollRestoration = previous
      clearTimeout(part)
      clearTimeout(timer)
      window.removeEventListener('keydown',onKey)
      window.removeEventListener('wheel',skip)
      window.removeEventListener('touchmove',skip)
    }
  },[visible])

  if (!visible) return null
  return <div className={opening?'premiere opening':'premiere'} onClick={()=>setVisible(false)}>
    <div className="drape left-panel"/>
    <div className="drape right-panel"/>
    <div className="signature" aria-hidden="true">
      <div className="seal"><Flower/></div>
      <strong>Khushboo</strong>
      <div>By Noor Arts</div>
    </div>
    <button type="button">Skip intro <span>→</span></button>
  </div>
}
