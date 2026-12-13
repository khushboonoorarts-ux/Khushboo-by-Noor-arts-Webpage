import { useEffect, useRef, useState } from 'react'
import { FiArrowUpRight, FiMaximize2, FiX } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { CONTACT } from '../constants'
import { Flower } from './Header'
import './Collections.css'

const collections = [
  {
    image: 'sage', label: 'Stitched', title: 'Stitched Wear',
    alt: 'Sage embroidered suit with a sheer dupatta',
    description: 'Ready-to-wear kurtas and suits, from everyday lawn to festive embroidery.',
    options: ['Kurtas', 'Lawn suits', 'Festive wear'],
    details: 'available sizes, colours and size packs',
  },
  {
    image: 'rose', label: 'Unstitched', title: 'Unstitched Suits',
    alt: 'Folded rose pink embroidered suit fabric',
    description: 'Matching panels, trousers and dupattas for a tailored fit.',
    options: ['Printed suits', 'Embroidered suits', 'Three-piece sets'],
    details: 'fabric lengths and what each set includes',
  },
  {
    image: 'silk', label: 'Fabrics', title: 'Fabrics',
    alt: 'Garnet silk with a woven gold border',
    description: 'Light cotton and lawn for summer, sheer organza and silk for occasion wear.',
    options: ['Cotton', 'Lawn', 'Organza', 'Silk'],
    details: 'fabric widths, lengths and colours',
  },
]

function inquiry(collection, option) {
  const subject = option ? collection.title + ' (' + option + ')' : collection.title
  const text = 'Hello, I’m interested in ' + subject + '. Could you share current designs, wholesale prices, minimum order quantities and ' + collection.details + '?'
  return 'https://wa.me/' + CONTACT.whatsapp + '?text=' + encodeURIComponent(text)
}

export default function BulkOfferings() {
  const rail = useRef(null)
  const dialog = useRef(null)
  const [active, setActive] = useState(0)
  const [preview, setPreview] = useState(null)
  const [option, setOption] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.intersectionRatio >= 0.65 && rail.current?.scrollWidth > rail.current?.clientWidth) {
          setActive(Number(entry.target.dataset.index))
        }
      }
    }, { root: rail.current, threshold: 0.65 })
    for (const card of rail.current.children) observer.observe(card)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (preview) dialog.current.showModal()
  }, [preview])

  function select(index) {
    const strip = rail.current
    strip.scrollTo({left: strip.children[index].offsetLeft - strip.children[0].offsetLeft})
  }

  return <section id="bulk-offerings" aria-labelledby="collections-title">
    <div className="ornament" data-rise><Flower/></div>
    <h2 id="collections-title" data-rise>Our <em>Collections</em></h2>
    <div className="collection-switch" role="group" aria-label="Browse collections">
      {collections.map(({label,image},i) =>
        <button key={image} aria-controls={'range-'+image} aria-pressed={active===i}
          onClick={()=>select(i)}>{label}</button>
      )}
    </div>
    <div className="lookbook" ref={rail}>
      {collections.map((item,i) =>
        <article key={item.image} id={'range-'+item.image} data-index={i} data-rise style={{'--delay':i*65+'ms'}}>
          <button className="cover" aria-label={'Preview '+item.title} aria-haspopup="dialog"
            onClick={()=>{setOption('');setPreview(item)}}>
            <img src={'/assets/'+item.image+'.jpg'} alt={item.alt} loading="lazy" decoding="async"/>
            <span className="enlarge"><FiMaximize2/></span>
            <span className="cover-type" aria-hidden="true">
              <small>0{i+1}</small>{item.title}
            </span>
          </button>
          <h3 className="sr-only">{item.title}</h3>
          <p>{item.description}</p>
          <a className="range-link" href={inquiry(item)} target="_blank" rel="noreferrer"
            aria-label={'Ask about '+item.title+' on WhatsApp'}>
            <FaWhatsapp/> Wholesale inquiry <FiArrowUpRight/>
          </a>
        </article>
      )}
    </div>
    <dialog className="collection-preview" ref={dialog} aria-labelledby="preview-title"
      onClose={()=>setPreview(null)} onClick={e=>{if(e.target===e.currentTarget) dialog.current.close()}}>
      {preview && <div className="preview-layout">
        <button className="preview-close" aria-label="Close preview" onClick={()=>dialog.current.close()}><FiX/></button>
        <img src={'/assets/'+preview.image+'.jpg'} alt={preview.alt}/>
        <div className="preview-copy">
          <div className="kicker">Wholesale inquiry</div>
          <h3 id="preview-title">{preview.title}</h3>
          <p>{preview.description}</p>
          <fieldset>
            <legend>What interests you?</legend>
            {preview.options.map(name=><button key={name} aria-pressed={option===name}
              onClick={()=>setOption(option===name?'':name)}>{name}</button>)}
          </fieldset>
          <a className="wine" href={inquiry(preview,option)} target="_blank" rel="noreferrer">
            <FaWhatsapp/> Ask on WhatsApp
          </a>
          <small>Ask for current designs, prices and minimum orders.</small>
        </div>
      </div>}
    </dialog>
  </section>
}
