import { FiArrowRight } from 'react-icons/fi'
import { Flower } from './Header'

export default function About() {
  return <section id="about" className="split">
    <div className="craft" data-rise><img loading="lazy" src="/assets/atelier.jpg" alt="Gold floral embroidery on a wooden frame"/></div>
    <div className="story" data-rise>
      <Flower/>
      <div className="kicker">Our story</div>
      <h2>Rooted in <em>Lahore</em></h2>
      <p>At our family shop in Azam Market, choosing a suit starts with the cloth. We look at how the fabric falls, how the embroidery sits and how the colours come together.</p>
      <p>At Khushboo by Noor Arts, we bring those choices to boutique owners and retailers. Visit us to compare fabrics in person, or tell us what your customers are looking for.</p>
      <a href="#location">Visit the shop <FiArrowRight/></a>
    </div>
  </section>
}
