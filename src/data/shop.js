
// ✏️ EDIT THIS FILE to change shop details everywhere on the site.

export const shop = {
  name: 'NSHUTI TECH HUB',
  tagline: 'Buy Smart... Buy with Confidence!',
  slogan: 'Smart Choices... Better Life!',
  description:
    'Your one-stop shop for iPhones, Samsung phones, laptops, printers, headphones, JBL speakers, smartwatches and accessories.',

  // Phone as customers dial it locally:
  phoneDisplay: '0780 759 489',

  // Phone in international format with NO plus sign and NO spaces.
  phoneInternational: '250780759489',

  address: 'TSB F1 008, First Floor, Opposite SP Station, Mugane',

  // Add your town/city here when ready.
  city: '',

  // Opening hours: Every day, including Sunday.
  hours: [
    { days: 'Monday', time: '8:00 am to 11:00 pm' },
    { days: 'Tuesday', time: '8:00 am to 11:00 pm' },
    { days: 'Wednesday', time: '8:00 am to 11:00 pm' },
    { days: 'Thursday', time: '8:00 am to 11:00 pm' },
    { days: 'Friday', time: '8:00 am to 11:00 pm' },
    { days: 'Saturday', time: '8:00 am to 11:00 pm' },
    { days: 'Sunday', time: '8:00 am to 11:00 pm' },
  ],

  // Website address:
  siteUrl: 'https://nshuti-phones.pages.dev',

  // Instagram:
  instagramHandle: 'nshuti_phones',
  instagramUrl: 'https://www.instagram.com/nshuti_phones/',

  highlights: [
    { title: 'Original products', text: 'Every phone and gadget is genuine.' },
    { title: 'Best prices', text: 'Fair prices you can compare with anyone.' },
    { title: 'Reliable service', text: 'Honest advice before you buy.' },
    { title: 'After-sales support', text: 'We stay with you after the sale.' },
  ],
}

export const whatsappLink = (message = `Hello ${shop.name}, I would like to ask about a product.`) =>
  `https://wa.me/${shop.phoneInternational}?text=${encodeURIComponent(message)}`

export const telLink = `tel:+${shop.phoneInternational}`

export const instagramLink = shop.instagramUrl

export const instagramDmLink = `https://ig.me/m/${shop.instagramHandle}`

export const mapQuery = [shop.address, shop.city].filter(Boolean).join(', ')
