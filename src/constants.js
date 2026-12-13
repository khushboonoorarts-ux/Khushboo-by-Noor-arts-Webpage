// Business Information
export const BUSINESS_NAME = 'Khushboo By Noor Arts'
export const TAGLINE = 'The Fragrance of Elegance'
export const BUSINESS_DESCRIPTION = 'Bulk Stitched & Unstitched Ladies\' Wear from Azam Market, Lahore'

// Contact Information
export const CONTACT = {
  phone: '+92 321 4757537',
  whatsapp: '923214757537',
  email: 'Khushboobynoorarts@gmail.com',
  address: {
    shopNumber: 'Shop 6 A',
    street: 'Chuna Mandi chowk',
    city: 'Azam Market Lahore',
    province: 'Punjab',
    country: 'Pakistan',
    full: 'Shop 6 A, Chuna Mandi chowk, Azam Market Lahore, Punjab, Pakistan',
    directions: 'Near Ichhra Bazaar, accessible from Mall Road',
  },
  hours: {
    daily: '11:00 AM - 8:00 PM',
    description: 'Open all week including weekends',
  },
  coordinates: {
    lat: 31.585597405768794,
    lng: 74.32015053553629,
  },
}

// Social Media Links
export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/khusboobynoorarts?utm_source=qr&igsh=MWp2YzBydng2ZWcwMQ==',
  facebook: 'https://www.facebook.com/share/1D5H2MNb1F/',
  twitter: 'https://x.com/KhusbooA20985',
  tiktok: 'https://www.tiktok.com/@noor_artss?_r=1&_t=ZS-932cfF7jrJy',
}

// Navigation Items
export const NAV_ITEMS = [
  { name: 'Home', to: 'hero' },
  { name: 'Collections', to: 'bulk-offerings' },
  { name: 'Our Story', to: 'about' },
  { name: 'Brands', to: 'collaborations' },
  { name: 'Location', to: 'location' },
  { name: 'Contact', to: 'contact' },
]

// Brand directory
export const COLLABORATIONS = {
  heading: 'Our Brand Partners',
  description: 'We proudly partner with leading fashion brands, providing bulk supplies for their exquisite stitched and unstitched collections.',
  brands: [
    { name: 'Khaadi' },
    { name: 'Sana Safinaz' },
    { name: 'Maria B' },
    { name: 'Gul Ahmed' },
    { name: 'Sapphire' },
    { name: 'Limelight' },
    { name: 'Alkaram Studio' },
    { name: 'Asim Jofa' },
    { name: 'Nishat Linen' },
    { name: 'Ethnic ' },
    { name: 'BIBA' },
    { name: 'Libas' },
    { name: 'Tawakkal' },
    { name: 'Dressline' },
    { name: 'Alif' },
    { name: 'Fantak' },
    { name: 'Faria' },
    { name: 'Mi Dr Harris' },
    { name: 'Noor Fatima' },
    { name: 'Ayat' },
    { name: 'Chasni' },
    { name: 'Palwasha' },
    { name: 'Chawla' },
    { name: 'Patel' },
  ],
}

// Location Section
export const LOCATION = {
  heading: 'Visit Our Store',
  description: 'Located in the heart of Azam Market, Lahore - easily accessible and welcoming',
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d270.5529117894514!2d74.31988242991066!3d31.585737488370466!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39191b66f76c33ab%3A0xf0ac94e11b6a4670!2sKhushboo%20by%20Noor%20arts!5e0!3m2!1sen!2s!4v1768037805682!5m2!1sen!2s',
  directionsLink: `https://www.google.com/maps/dir/?api=1&destination=${CONTACT.coordinates.lat},${CONTACT.coordinates.lng}`,
  parkingInfo: 'Street parking available near Azam Market\nEasily accessible via Mall Road\nPublic transport: Multiple bus routes available',
}

// Contact Section
export const CONTACT_SECTION = {
  heading: 'Get In Touch',
  description: 'Have questions about our bulk collections? We\'d love to hear from you!',
  formLabels: {
    name: 'Name',
    email: 'Email',
    message: 'Message',
  },
  formMessages: {
    success: 'Thank you! Your message has been sent successfully.',
    error: 'There was an error sending your message. Please try again or contact us directly.',
    sending: 'Sending...',
    sendButton: 'Send Message',
  },
}

// Footer
export const FOOTER = {
  tagline: 'The Fragrance of Elegance – Bulk Stitched & Unstitched Ladies\' Wear from Azam Market, Lahore',
  links: {
    privacy: '/privacy-policy',
    terms: '/terms',
  },
  copyright: (year) => `© ${year} ${BUSINESS_NAME}. All rights reserved.`,
}

// SEO
export const SEO_DATA = {
  title: `${BUSINESS_NAME} | Bulk Ladies' Clothes in Azam Market Lahore`,
  description: "Premium bulk stitched & unstitched ladies' wear in Azam Market, Lahore. High-quality embroidered lawn suits, organza kurtas, shalwar kameez, and festive outfits. Wholesale supplier for elegant women's ethnic wear.",
  keywords: "Khushboo By Noor Arts, khushboobynoorarts, khushbooarts, khushboonoorarts, khushboo by noor, noor arts,noorarts, bulk stitched ladies clothes, unstitched ladies clothes Lahore, Azam Market wholesale, Pakistani women's clothing wholesale, embroidered lawn suits, organza kurtas, shalwar kameez, asian boutique, ladies fashion Lahore,tawakkal,dressline,laiba,gulahmed,maria B,sapphire,limelight,fantak,faria,zarameer,lala,noorfatima,gulrukh,alakramstudio,asimjofa,ethnicbyoutfitters,Arhamnoor,noormuhammad,arhamsheikh",
  url: 'https://khushboobynoorarts.vercel.app/',
  image: 'https://khushboobynoorarts.vercel.app/assets/campaign.jpg',
  geo: {
    region: 'PK-PB',
    placename: 'Lahore',
    position: '31.5204;74.3587',
    icbm: '31.5204, 74.3587',
  },
}
