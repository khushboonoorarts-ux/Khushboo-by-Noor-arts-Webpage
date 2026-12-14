import { useEffect, useRef, useState } from 'react'
import { FiArrowLeft, FiArrowRight, FiPause, FiPlay } from 'react-icons/fi'

const looks = [
  ['campaign','Garnet','Maroon kameez with gold embroidery and a sheer dupatta'],
  ['forest','Emerald','Forest green kameez with ivory floral embroidery'],
  ['blush','Blush','Ivory kameez with a blush pink floral dupatta'],
]

export default function Hero() {
  const [index,setIndex] = useState(0)
  const gallery = useRef(null)
  const touch = useRef(null)
  const [visible,setVisible] = useState(true)
  const [paused,setPaused] = useState(false)

  useEffect(()=>{
    if (!('IntersectionObserver' in window)) return
    let inView = true
    const sync = () => setVisible(inView && !document.hidden)
    const observer = new IntersectionObserver(([entry])=>{
      inView = entry.intersectionRatio >= 0.2
      sync()
    }, {threshold: 0.2})
    observer.observe(gallery.current)
    document.addEventListener('visibilitychange',sync)
    return ()=>{
      observer.disconnect()
      document.removeEventListener('visibilitychange',sync)
    }
  },[])

  useEffect(()=>{
    if (paused || !visible) return
    const timer = window.setTimeout(()=>setIndex(i=>(i+1)%looks.length),5500)
    return ()=>window.clearTimeout(timer)
  },[index,paused,visible])

  const move = step => setIndex(i=>(i+step+looks.length)%looks.length)
  return <section ref={gallery} id="hero" aria-label="Fashion gallery"
    style={{'--hero-art': 'url(/assets/' + looks[index][0] + '.jpg)'}}
    onTouchStart={e=>{touch.current=e.touches.length===1 ? e.touches[0] : null}}
    onTouchCancel={()=>{touch.current=null}}
    onTouchEnd={e=>{
      if (!touch.current) return
      const dx = touch.current.clientX - e.changedTouches[0].clientX
      const dy = touch.current.clientY - e.changedTouches[0].clientY
      touch.current = null
      if (Math.abs(dx)>65 && Math.abs(dx)>Math.abs(dy)*1.5) move(Math.sign(dx))
    }}>
    {looks.map(([file,,alt],i)=><img key={file} className={'campaign '+(index===i?'selected':'')}
      decoding="async" src={'/assets/'+file+'.jpg'} fetchpriority={i?'low':'high'} alt={alt} aria-hidden={index!==i}/>)}
    <div className="intro">
      <div className="kicker">Azam Market, Lahore</div>
      <h1><span><b>The Fragrance</b></span> <span><em>of Elegance</em></span></h1>
      <p>Pakistani women’s wear for boutiques and retailers. Explore stitched suits, unstitched sets and fabrics at wholesale.</p>
      <div className="actions"><a href="#bulk-offerings" className="wine">Explore Collections <FiArrowRight/></a><a href="#contact">Bulk Inquiry</a></div>
    </div>
    <div className="paging">
      <button aria-label="Previous image" onClick={()=>move(-1)}><FiArrowLeft/></button>
      <button aria-label="Next image" onClick={()=>move(1)}><FiArrowRight/></button>
      <button aria-label={paused?"Play slideshow":"Pause slideshow"} onClick={()=>setPaused(!paused)}>{paused?<FiPlay/>:<FiPause/>}</button>
      <span aria-live={paused?"polite":"off"}>0{index+1}</span><i key={index} className={paused || !visible?"stopped":""}/>0{looks.length}
    </div>
    <div className="shade" key={index}>{looks[index][1]}</div>
  </section>
}
