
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
    description: 'Dual-camera iPhone with Liquid Retina display.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/IPhone%2011%20Product%20Red%20128g.jpg'
  },
  {
    id: 16,
    name: 'iPhone 12',
    category: 'phones',
    brand: 'Apple',
    description: 'OLED display, A14 Bionic chip and 5G connectivity.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Iphone-12-product--red.png'
  },
  {
    id: 17,
    name: 'iPhone 13',
    category: 'phones',
    brand: 'Apple',
    description: 'Advanced dual camera system and A15 Bionic chip.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/IPhone%2013.jpg'
  },
  {
    id: 18,
    name: 'iPhone 17',
    category: 'phones',
    brand: 'Apple',
    description: 'Apple iPhone 17 smartphone.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/IPhone%2017%20%28Mist%20Blue%29%20-%201.jpg'
  },
  {
    id: 19,
    name: 'iPhone 18 Pro',
    category: 'phones',
    brand: 'Apple',
    description: 'Apple iPhone 18 Pro smartphone.',
    image: 'https://www.google.com/imgres?q=iphone%2018%20pro%20max&imgurl=https%3A%2F%2Fmedia.johnlewiscontent.com%2Fi%2FJohnLewis%2F115930182%3Ffmt%3Dauto%26%24background-off-white%24&imgrefurl=https%3A%2F%2Fwww.johnlewis.com%2Fapple-iphone-18-pro-max-ios-6-9-inch-5g-sim-free-256gb%2Fblack%2Fp115930260&docid=V3jCiiJraTXfrM&tbnid=tPz0MAiZOt9ziM&vet=12ahUKEwjl9tTN1q2YAxWcZ0EAHc4MC1kQnPAOegQIchAA..i&w=2250&h=3000&hcb=2&itg=1&ved=2ahUKEwjl9tTN1q2YAxWcZ0EAHc4MC1kQnPAOegQIchAA'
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
  }
]