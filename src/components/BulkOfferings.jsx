import { FiArrowUpRight } from 'react-icons/fi'
import { CONTACT } from '../constants'
import { Flower } from './Header'

const ranges = [
  ['sage','Stitched Wear','Ready-to-wear kurtas and suits, from everyday lawn to embroidered festive pieces.','Sage embroidered suit with a sheer dupatta'],
  ['rose','Unstitched Suits','Coordinated panels, trousers and dupattas for customers who prefer a tailored fit.','Folded rose pink embroidered suit fabric'],
  ['silk','Fabrics','Light cotton and lawn for summer, sheer organza and rich silk for occasion wear.','Garnet silk with a woven gold border'],
]

export default function BulkOfferings() {
  return <section id="bulk-offerings">
    <div className="ornament" data-rise><Flower/></div>
    <h2 data-rise>Our <em>Collections</em></h2>
    <div className="ranges">
      {ranges.map(([image,title,description,alt],i)=>
        <a data-rise key={title} style={{'--delay':i*65+'ms'}} href={'https://wa.me/'+CONTACT.whatsapp+'?text='+encodeURIComponent('Hello, could you share wholesale prices and availability for '+title+'?')} target="_blank" rel="noreferrer">
          <div><img src={'/assets/'+image+'.jpg'} alt={alt} loading="lazy" decoding="async"/><small>0{i+1}</small></div>
          <h3>{title}<FiArrowUpRight/></h3>
          <p>{description}</p><span>Inquire on WhatsApp</span>
        </a>)}
    </div>
  </section>
}
