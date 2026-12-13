import { useState, useEffect, useRef } from 'react'
import { FiArrowUpRight, FiSearch } from 'react-icons/fi'
import { COLLABORATIONS, CONTACT } from '../constants'

export default function Collaborations(){
  const grid = useRef(null)
  const [query,setQuery] = useState('')
  const [all,setAll] = useState(false)
  useEffect(()=>{
    const observer = new IntersectionObserver(entries=>{
      entries.forEach(({target,isIntersecting})=>{
        if (isIntersecting) {
          target.classList.add('in-view')
          observer.unobserve(target)
        }
      })
    })
    for (const tile of grid.current.children) observer.observe(tile)
    return ()=>observer.disconnect()
  },[query,all])
  const brands = COLLABORATIONS.brands.map(({name},i)=>({
    name:name.trim(),
    logo:[16,18].includes(i+1) ? null : '/assets/brand-logo-'+(i+1)+'.png'
  }))
  const matches = brands.filter(({name})=>name.toLowerCase().includes(query.trim().toLowerCase()))
  return <section id="collaborations">
    <div className="directory" data-rise>
      <div><div className="kicker">Our selection</div>
        <h2>Browse by <em>brand</em></h2>
        <p>Select a name to ask about current stock on WhatsApp.</p>
      </div>
      <label><FiSearch/><input type="search" aria-label="Search brands" placeholder="Search brands" value={query} onChange={e=>setQuery(e.target.value)}/></label>
    </div>
    <div ref={grid} className="brands" id="brand-list">
      {matches.slice(0,all||query?matches.length:8).map(({name,logo},i)=>
        <a key={name} style={{'--stagger':(i%4)*45+'ms'}} target="_blank" rel="noreferrer" href={'https://wa.me/'+CONTACT.whatsapp+'?text='+encodeURIComponent('Hello, which '+name+' designs are available for wholesale?')} aria-label={'Ask about '+name+' on WhatsApp'}>
          {logo && <img loading="lazy" src={logo} alt="" onError={e=>{e.currentTarget.hidden=true}}/>}
          <span>{name}</span><FiArrowUpRight/>
        </a>)}
    </div>
    {!matches.length && <p role="status">No match. <a href="#contact"><u>Ask us about a brand</u></a></p>}
    {!query && <button aria-controls="brand-list" aria-expanded={all} onClick={()=>setAll(!all)}>{all?'Show fewer brands':'View all '+brands.length+' brands'}</button>}
  </section>
}
