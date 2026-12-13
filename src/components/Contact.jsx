import { useState } from 'react'
import { FaPhone, FaWhatsapp, FaEnvelope } from 'react-icons/fa'
import emailjs from '@emailjs/browser'
import { CONTACT_SECTION, CONTACT } from '../constants'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      const serviceId = (import.meta.env.VITE_EMAILJS_SERVICE_ID || '').trim()
      const templateId = (import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '').trim()
      const publicKey = (import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '').trim()

      if (!serviceId || !templateId || !publicKey || serviceId === 'YOUR_SERVICE_ID') {
        throw new Error('EmailJS configuration is missing or invalid.')
      }

      emailjs.init(publicKey)

      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          user_name: formData.name,
          from_email: formData.email,
          user_email: formData.email,
          reply_to: formData.email,
          message: formData.message,
        },
        publicKey
      )

      setSubmitStatus('success')
      setFormData({ name: '', email: '', message: '' })
    } catch (error) {
      console.error('EmailJS Error:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const { formMessages } = CONTACT_SECTION
  return <section id="contact" className="split">
    <div data-rise>
      <div className="kicker">Wholesale inquiries</div>
      <h2>Let’s talk <em>fabric</em></h2>
      <p>Tell us which pieces you like, how many you need and your city. We’ll help you check stock and wholesale prices.</p>
      <div className="methods">
        <a href={'https://wa.me/'+CONTACT.whatsapp} target="_blank" rel="noreferrer"><FaWhatsapp/> Chat on WhatsApp</a>
        <a href={'tel:+'+CONTACT.whatsapp}><FaPhone/> {CONTACT.phone}</a>
        <a href={'mailto:'+CONTACT.email}><FaEnvelope/> {CONTACT.email}</a>
      </div>
    </div>
    <form onSubmit={handleSubmit} data-rise>
      <label>Your name<input required name="name" autoComplete="name" value={formData.name} onChange={handleChange}/></label>
      <label>Email address<input type="email" required name="email" autoComplete="email" value={formData.email} onChange={handleChange}/></label>
      <label>What are you looking for?<textarea required rows="3" name="message" value={formData.message} onChange={handleChange}/></label>
      <button disabled={isSubmitting} className="wine">{isSubmitting?formMessages.sending:formMessages.sendButton} <span>→</span></button>
      <p role="status">{formMessages[submitStatus]}</p>
    </form>
  </section>
}

export default Contact
