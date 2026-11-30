
// NSHUTI TECH HUB PRODUCT CATALOG

export const categories = [
  { id: 'phones', label: 'Phones', icon: 'Smartphone' },
  { id: 'laptops', label: 'Laptops', icon: 'Laptop' },
  { id: 'printers', label: 'Printers', icon: 'Printer' },
  { id: 'headphones', label: 'Headphones', icon: 'Headphones' },
  { id: 'speakers', label: 'Speakers (JBL)', icon: 'Speaker' },
  { id: 'smartwatches', label: 'Smartwatches', icon: 'Watch' },
  { id: 'accessories', label: 'Accessories', icon: 'Plug' },
  { id: 'gamepads', label: 'Game Pads', icon: 'Gamepad2' },
  { id: 'powerbanks', label: 'Power Banks', icon: 'BatteryCharging' },
]

export const products = [
  {
    id: 1,
    name: 'iPhone 15 Pro',
    category: 'phones',
    brand: 'Apple',
    description: 'Titanium design, A17 Pro chip and a pro camera system.',
    image: 'https://databases.cined.com/camera/product-images/190.jpg',
    featured: true,
    specs: ['6.1-inch Super Retina XDR OLED display', 'A17 Pro chip', '48MP main + 12MP ultra-wide + 12MP telephoto cameras', '128GB, 256GB, 512GB or 1TB storage']
  },
  {
    id: 2,
    name: 'iPhone 14',
    category: 'phones',
    brand: 'Apple',
    description: 'Reliable everyday iPhone with a bright display and capable dual camera.',
    image: 'https://www.pbtech.co.nz/imgprod/M/P/MPHAPP814001.jpg?h=2939260435',
    featured: true,
    specs: ['6.1-inch Super Retina XDR OLED display', 'A15 Bionic chip', '12MP main + 12MP ultra-wide cameras', '128GB, 256GB or 512GB storage']
  },
  {
    id: 3,
    name: 'Samsung Galaxy S24',
    category: 'phones',
    brand: 'Samsung',
    description: 'Bright AMOLED screen and a fast, smooth Android experience.',
    image: 'https://images.samsung.com/is/image/samsung/assets/global/mkt/smartphones/galaxy-s24/gallery/galaxy-s24/S24-Color-Onyx_Black_PC.jpg?imbypass=true',
    featured: true,
    specs: ['6.2-inch Dynamic AMOLED 2X display', 'Galaxy S24 series performance', '50MP main + 12MP ultra-wide + 10MP telephoto cameras', '128GB or 256GB storage options']
  },
  {
    id: 4,
    name: 'Samsung Galaxy A55 5G',
    category: 'phones',
    brand: 'Samsung',
    description: 'A stylish mid-range phone with a smooth display and long-lasting battery.',
    image: 'https://cdn.akakce.com/_static/395312985/samsung-a55.png',
    specs: ['6.6-inch Super AMOLED 120Hz display', 'Exynos 1480 processor', '50MP triple rear camera system', '5,000mAh battery']
  },
  {
    id: 5,
    name: 'Windows Laptop 15"',
    category: 'laptops',
    brand: 'Various',
    description: 'For school, office work and everyday use.',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85',
    featured: true
  },
  {
    id: 6,
    name: 'MacBook Air',
    category: 'laptops',
    brand: 'Apple',
    description: 'Thin, light and quiet with all-day battery.',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 7,
    name: 'All-in-one Printer',
    category: 'printers',
    brand: 'Various',
    description: 'Print, scan and copy for home or office.',
    image: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=900&q=85',
    featured: true
  },
  {
    id: 8,
    name: 'Wireless Headphones',
    category: 'headphones',
    brand: 'Various',
    description: 'Comfortable over-ear sound with long playtime.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 9,
    name: 'AirPods style earbuds',
    category: 'headphones',
    brand: 'Various',
    description: 'Compact earbuds with a charging case.',
    image: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 10,
    name: 'JBL Portable Speaker',
    category: 'speakers',
    brand: 'JBL',
    description: 'Loud, clear and water resistant Bluetooth speaker.',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85',
    featured: true
  },
  {
    id: 11,
    name: 'Smartwatch',
    category: 'smartwatches',
    brand: 'Various',
    description: 'Track steps, calls and notifications from your wrist.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 12,
    name: 'Fast Charger and Cable',
    category: 'accessories',
    brand: 'Various',
    description: 'Original chargers, cables, cases and screen protectors.',
    image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 13,
    name: 'Wireless Game Pad',
    category: 'gamepads',
    brand: 'Various',
    description: 'Bluetooth controller for phone, PC and console.',
    image: 'https://images.unsplash.com/photo-1592840496694-26d035b52b48?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 14,
    name: '20,000mAh Power Bank',
    category: 'powerbanks',
    brand: 'Various',
    description: 'Charge your phone several times on one charge.',
    image: 'https://cdn.mwave.com.au/images/400/belkin_boostcharge_2000mah_power_bank_space_grey_ac79332_12998.jpg',
    featured: true
  },

  // NEW APPLE PHONES
  {
    id: 15,
    name: 'iPhone 11',
    category: 'phones',
    brand: 'Apple',
    description: 'In stock in white, green, blue and red — 64GB and 256GB. Genuine units, tested and ready to use.',
    image: '/images/iphone-11-12-13-colors.jpg',
    newArrival: true,
    specs: [
      '6.1-inch Liquid Retina HD display',
      'A13 Bionic chip with Face ID',
      'Dual 12MP wide + ultra-wide rear cameras',
      '64GB, 128GB or 256GB storage',
      'Colours in the shop: white, green, blue and red',
      'iCloud unlocked, battery and camera checked on every unit'
    ]
  },
  {
    id: 16,
    name: 'iPhone 12',
    category: 'phones',
    brand: 'Apple',
    description: 'OLED display, A14 Bionic chip and 5G connectivity.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Iphone-12-product--red.png',
    specs: [
      '6.1-inch Super Retina XDR OLED display',
      'A14 Bionic chip with 5G',
      'Dual 12MP wide + ultra-wide cameras',
      '64GB, 128GB or 256GB storage',
      'Ceramic Shield front, MagSafe charging'
    ]
  },
  {
    id: 17,
    name: 'iPhone 13',
    category: 'phones',
    brand: 'Apple',
    description: 'Advanced dual camera system and A15 Bionic chip. 128GB units available in red, blue and white.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/IPhone%2013.jpg',
    specs: [
      '6.1-inch Super Retina XDR OLED display',
      'A15 Bionic chip',
      'Dual 12MP cameras with sensor-shift stabilisation',
      '128GB or 256GB storage',
      'Battery health and parts checked before sale'
    ]
  },
  {
    id: 18,
    name: 'iPhone 17 Pro',
    category: 'phones',
    brand: 'Apple',
    description: 'The latest Pro iPhone, in stock in silver, deep blue and cosmic orange.',
    image: '/images/iphone-17-pro-colors.jpg',
    featured: true,
    newArrival: true,
    specs: [
      '6.3-inch Super Retina XDR display with ProMotion',
      'A19 Pro chip',
      '48MP Pro Fusion camera system with 8x optical-quality zoom',
      'Aluminium unibody with Ceramic Shield front',
      '256GB, 512GB or 1TB storage',
      'Sealed box with warranty'
    ]
  },
  {
    id: 19,
    name: 'iPhone 18 Pro',
    category: 'phones',
    brand: 'Apple',
    description: 'Apple iPhone 18 Pro smartphone.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/IPhone%2018%20Pro%20%2801%29.jpg'
  },

  // SONY XPERIA
  {
    id: 20,
    name: 'Sony Xperia 10 V (Mark 5)',
    category: 'phones',
    brand: 'Sony',
    description: 'Sony Xperia smartphone with a slim design and OLED display.',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=85'
  },

  // GOOGLE PIXEL PHONES
  {
    id: 21,
    name: 'Google Pixel 3a',
    category: 'phones',
    brand: 'Google',
    description: 'Google Pixel phone with a clean Android experience.',
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 22,
    name: 'Google Pixel 6a',
    category: 'phones',
    brand: 'Google',
    description: 'Google Tensor-powered Pixel with an excellent camera.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Google%20Pixel%206a%20back.jpg'
  },
  {
    id: 23,
    name: 'Google Pixel 7a',
    category: 'phones',
    brand: 'Google',
    description: 'Google Pixel with an advanced camera and smooth performance.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Google%20Pixel%207A.jpg'
  },

  // LAPTOPS AND AUDIO IN STOCK NOW
  {
    id: 24,
    name: 'Lenovo ThinkPad Business Laptop',
    category: 'laptops',
    brand: 'Lenovo',
    description: 'Grade-A ThinkPads with the keyboard and build quality business users ask for.',
    image: '/images/lenovo-thinkpad-laptops.jpg',
    featured: true,
    newArrival: true,
    specs: [
      '14-inch Full HD anti-glare display',
      'Intel Core i5 or i7 processor',
      '8GB–16GB RAM and 256GB–512GB SSD',
      'Spill-resistant ThinkPad keyboard and TrackPoint',
      'Windows 11 Pro installed and updated',
      'Grade-A units, fully tested with charger included'
    ]
  },
  {
    id: 25,
    name: 'HP EliteBook 840',
    category: 'laptops',
    brand: 'HP',
    description: 'Slim silver EliteBooks — light enough for daily carrying, strong enough for office work.',
    image: '/images/hp-elitebook-laptops.jpg',
    newArrival: true,
    specs: [
      '14-inch Full HD display',
      'Intel Core i5 or i7 processor',
      '8GB–16GB RAM and 256GB–512GB SSD',
      'Aluminium body with Bang & Olufsen audio',
      'Windows 11 Pro installed and updated',
      'Grade-A units, fully tested with charger included'
    ]
  },
  {
    id: 26,
    name: 'HP Pavilion 15',
    category: 'laptops',
    brand: 'HP',
    description: 'Brand new, sealed in box — a silver 15-inch laptop for school, office and home.',
    image: '/images/hp-pavilion-laptop.jpg',
    featured: true,
    newArrival: true,
    specs: [
      '15.6-inch Full HD display',
      'Intel Core i3 / i5 or AMD Ryzen 5',
      '8GB–16GB RAM and 256GB–512GB SSD',
      'Silver finish with full keyboard and number pad',
      'Windows 11 pre-installed',
      'Brand new in the sealed box with warranty'
    ]
  },
  {
    id: 27,
    name: 'JBL Flip 6 & Onyx Studio 8',
    category: 'speakers',
    brand: 'JBL',
    description: 'Original JBL sound in stock now — the Flip 6 for going out, the Onyx Studio 8 for the house.',
    image: '/images/jbl-flip6-onyx-studio8.jpg',
    featured: true,
    newArrival: true,
    specs: [
      'Flip 6: IP67 waterproof and dustproof, up to 12 hours playtime',
      'Flip 6: Bluetooth 5.1 with PartyBoost to link speakers',
      'Onyx Studio 8: 50W of room-filling sound with carry handle',
      'Onyx Studio 8: up to 8 hours playtime',
      'Comes in colours such as black, blue, red and teal',
      'Original JBL units with a receipt from the shop'
    ]
  }
]