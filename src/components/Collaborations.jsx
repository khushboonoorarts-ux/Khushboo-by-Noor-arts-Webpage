import { observeReveals } from '../observeReveals'
import { useState, useLayoutEffect, useRef } from 'react'
import { FiArrowUpRight, FiSearch } from 'react-icons/fi'
import { COLLABORATIONS, CONTACT } from '../constants'
import { Flower } from './Header'

export default function Collaborations(){
  const grid = useRef(null)
  const [query,setQuery] = useState('')
  const [all,setAll] = useState(false)

  const term = query.trim().toLowerCase().replaceAll('.', '')
  useLayoutEffect(() => {
    const cards = [...grid.current.children]
    const toggle = grid.current.nextElementSibling
    if (toggle?.matches('button')) cards.push(toggle)
    return observeReveals(cards)
  }, [term, all])
  const matches = COLLABORATIONS.brands.filter(({name, aliases = ''}) =>
    (name + ' ' + aliases).toLowerCase().replaceAll('.', '').includes(term)
  )
  return <section id="collaborations" aria-labelledby="brands-heading">
    <div className="directory" data-rise>
      <div><div className="ornament" aria-hidden="true"><Flower/></div>
        <h2 id="brands-heading">Browse by <em>brand</em></h2>
        <p>Choose a brand to check stock on WhatsApp.</p>
      </div>
      <label><FiSearch/><input type="search" aria-label="Search brands" aria-controls="brand-list" placeholder={`Search ${COLLABORATIONS.brands.length} brands`} value={query} onChange={e=>setQuery(e.target.value)}/></label>
    </div>
    <div ref={grid} className="brands" id="brand-list">
      {matches.slice(0,all||term?matches.length:8).map(({name,logo,logoWidth},i)=>
        <a key={name} style={{'--delay':(i%4)*32+'ms','--pair-delay':(i%2)*32+'ms'}} target="_blank" rel="noreferrer" href={'https://wa.me/'+CONTACT.whatsapp+'?text='+encodeURIComponent('Hello, which '+name+' designs are available for wholesale?')} aria-label={'Ask about '+name+' on WhatsApp'}>
          <span className="brand-mark" aria-hidden="true">
            {logo && <img loading="lazy" decoding="async" src={logo} alt="" className={logoWidth ? "wordmark" : undefined} style={{width:logoWidth}} onError={e=>{e.currentTarget.hidden=true}}/>}
            <i>{name.split(' ').map(word=>word[0]).join('')}</i>
          </span>
          <span className="brand-name">{name}<FiArrowUpRight aria-hidden="true"/></span>
        </a>)}
    </div>
    {!matches.length && <p role="status">No match. <a href="#contact"><u>Ask us about a brand</u></a></p>}
    {!term && <button aria-controls="brand-list" aria-expanded={all} onClick={()=>setAll(!all)}>{all?'Show fewer brands':'View all brands'}</button>}
  </section>
}
