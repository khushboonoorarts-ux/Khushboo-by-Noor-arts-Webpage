// Business Information
export const BUSINESS_NAME = 'Khushboo By Noor Arts'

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
  },
  hours: {
    daily: '11:00 AM - 8:00 PM',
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
  brands: [
    { name: 'Khaadi', logo: '/assets/brand-logo-1.png' },
    { name: 'Sana Safinaz', logo: '/assets/brand-logo-2.png', logoWidth: '108%' },
    { name: 'Maria B', logo: '/assets/brand-logo-3.png', logoWidth: '118%' },
    { name: 'Gul Ahmed', logo: '/assets/brand-logo-4.png', logoWidth: '103%' },
    { name: 'Sapphire', logo: '/assets/brand-logo-5.png', logoWidth: '96%' },
    { name: 'Limelight', logo: '/assets/brand-logo-6.png' },
    { name: 'Alkaram Studio', logo: '/assets/brand-logo-7.png', logoWidth: '104%' },
    { name: 'Asim Jofa', logo: '/assets/brand-logo-8.png' },
    { name: 'Nishat Linen', logo: '/assets/brand-logo-9.png' },
    { name: 'Ethnic', logo: '/assets/brand-logo-10.png', logoWidth: '144%' },
    { name: 'BIBA', logo: '/assets/brand-logo-11.png' },
    { name: 'Libas', logo: '/assets/brand-logo-12.png' },
    { name: 'Tawakkal', logo: '/assets/brand-logo-13.png' },
    { name: 'Dressline', logo: '/assets/brand-logo-14.png' },
    { name: 'Alif', logo: '/assets/brand-logo-15.png' },
    { name: 'Fantak', logo: '/assets/fantak-volume-02.jpg', logoWidth: '260%' },
    { name: 'Faria', logo: '/assets/brand-logo-17.png' },
    { name: 'Dr. Haris', aliases: 'MI Creation Mi Dr Harris', logo: '/assets/brand-logo-18.png', logoWidth: '94%' },
    { name: 'Noor Fatima', logo: '/assets/brand-logo-19.png' },
    { name: 'Ayat', logo: '/assets/brand-logo-20.png' },
    { name: 'Chasni', logo: '/assets/brand-logo-21.png' },
    { name: 'Palwasha', logo: '/assets/brand-logo-22.png' },
    { name: 'Chawla', logo: '/assets/brand-logo-23.png', logoWidth: '83%' },
    { name: 'Patel', logo: '/assets/brand-logo-24.png' },
  ],
}

// Location Section
export const LOCATION = {
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d270.5529117894514!2d74.31988242991066!3d31.585737488370466!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39191b66f76c33ab%3A0xf0ac94e11b6a4670!2sKhushboo%20by%20Noor%20arts!5e0!3m2!1sen!2s!4v1768037805682!5m2!1sen!2s',
  directionsLink: `https://www.google.com/maps/dir/?api=1&destination=${CONTACT.coordinates.lat},${CONTACT.coordinates.lng}`,
}

// Contact Section
export const CONTACT_SECTION = {
  formMessages: {
    success: 'Thank you! Your message has been sent successfully.',
    error: 'There was an error sending your message. Please try again or contact us directly.',
    sending: 'Sending...',
    sendButton: 'Send Message',
  },
}

// Footer
export const FOOTER = {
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
