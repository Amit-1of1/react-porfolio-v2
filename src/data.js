// All business content lives here so it can be updated without touching layout code.
// Source: Idliyala menu boards and delivery flyer.

export const brand = {
  name: 'Idliyala',
  tagline: 'Daily Fresh Idli',
  heroTitle: ['Soft idlis.', 'Crispy vadas.', 'Fresh every day.'],
  intro:
    'Idliyala is a South Indian kitchen in Kolkata built around the classics: pillowy idlis, golden dosas, loaded uttapams and crunchy vadas, served hot with sambar, coconut chutney and our red onion-garlic chutney, and delivered to your door.',
  phoneDisplay: '99033 22982',
  phone: '+919903322982',
  whatsapp: '919903322982',
  deliveryCharge: 50,
  minOrder: 100,
  // Delivery hours, every day, e.g. { opens: '07:30', closes: '22:00' }. Left out of search data until set.
  hours: { opens: '08:00', closes: '20:00', label: '8 am to 8 pm, all 7 days' },
  // Google Business Profile (Maps listing).
  googleMaps: 'https://maps.google.com/?cid=14104414144031816428',
  // "Ask for reviews" link from Google Business Profile (https://g.page/r/.../review). Until set, the button opens the Maps listing.
  reviewLink: null,
  city: 'Kolkata',
  // Date the menu, prices and delivery details were last checked. Update it
  // whenever they change: it is shown on the site and given to search engines.
  updated: '2026-11-12',
  updatedLabel: '12 November 2026',
  // IndexNow key (public/<key>.txt): lets Bing, and so ChatGPT search, hear about updates quickly.
  indexNowKey: '427219c46dc3b3499a425a5c86c50086',
}

// Official profiles of Idliyala on other sites (Google, Bing, Apple Maps, Justdial,
// Instagram, Facebook...). Add each one here as soon as it is live: they become
// the "sameAs" links in search data, the footer and llms.txt, which tells Google
// and AI assistants that all these listings are the same business.
// Shape: { name: 'Instagram', url: 'https://www.instagram.com/idliyala/' }
export const profiles = [
  { name: 'Google Maps', url: brand.googleMaps },
]

// Ready-made descriptions of Idliyala, word for word the same everywhere: the
// /press/ page, directory listings and social profiles. Keep listings consistent
// with these (same name, phone and hours) so search engines trust them.
export const blurbs = {
  short: 'Pure veg South Indian food delivery in Kolkata: fresh idli, vada, dosa and uttapam, 8 am to 8 pm daily.',
  medium:
    'Idliyala (Daily Fresh Idli) is a 100% pure vegetarian South Indian kitchen in Kolkata. We deliver fresh idli, vada, dosa, uttapam and upma across Salt Lake, Lake Town, Dum Dum, VIP Road and nearby areas, 8 am to 8 pm daily. Order on idliyala.com or WhatsApp 99033 22982.',
}

// The three complimentary sides that come with every dish.
export const sides = {
  full: 'sambar, coconut chutney and a red chutney made with onion and garlic',
  short: 'Complimentary: Sambar, Coconut Chutney, Red Chutney (onion-garlic)',
}

// Dishes shown in the Favourites quick-order strip, by their exact menu name.
export const favourites = [
  'Idli (3 pcs)', 'Vada (3 pcs)', 'Masala Dosa', 'Mysore Masala Dosa',
  'Onion Tomato Uttapam', 'Fried Idli', 'Rava Masala Dosa', "Idliyala's Special Dosa",
]

// Photos in the carousel above the facts strip. Each id needs
// public/images/showcase/<id>-wide.webp (1600x563) and <id>-phone.webp (900x506).
export const showcaseSlides = [
  { id: 'idli', name: 'Idli (3 pcs)', alt: 'Three soft idlis on a banana leaf with sambar, coconut chutney and red chutney' },
]

export const highlights = [
  { icon: '🌅', title: 'Made fresh daily', text: 'Batter, sambar and chutneys prepared fresh every day. Nothing sits overnight.' },
  { icon: '🍃', title: 'Authentic taste', text: 'Classic South Indian recipes, from a simple plain dosa to our loaded specials.' },
  { icon: '🛵', title: 'Home delivery', text: `Delivered hot across north and east Kolkata on orders of ₹100 and above.` },
  { icon: '📱', title: 'Easy online ordering', text: 'Pick your dishes and send your order to us on WhatsApp in one tap.' },
]

const item = (name, price, extra = {}) => ({ name, price, ...extra })

export const menu = [
  {
    id: 'idli-vada',
    category: 'Idli & Vada',
    blurb: 'Steamed soft, served with sambar and both chutneys.',
    image: '/images/idli-plate.jpg',
    items: [
      item('Idli (3 pcs)', 50, { popular: true, noAddOns: true }),
      item('Vada (3 pcs)', 50, { noAddOns: true }),
      item('Masala Idli', 70),
      item('Butter Masala Idli', 90),
      item('Fried Idli', 80),
      item('Butter Fried Idli', 100),
      item('Ghee Fried Idli', 100),
      item('Upma', 60, { noAddOns: true }),
    ],
  },
  {
    id: 'plain-dosa',
    category: 'Plain Dosa',
    blurb: 'Thin, golden and crisp.',
    image: '/images/dosa-plate.jpg',
    items: [
      item('Plain Dosa', 60, { popular: true }),
      item('Butter Plain Dosa', 80),
      item('Onion Plain Dosa', 70),
      item('Onion Butter Plain Dosa', 90),
      item('Rava Plain Dosa', 80),
      item('Rava Butter Plain Dosa', 100),
      item('Garlic Plain Dosa', 80),
      item('Chilli Plain Dosa', 65),
      item('Mysore Plain Dosa', 80),
      item('Mysore Butter Plain Dosa', 100),
      item('Schezwan Plain Dosa', 80),
    ],
  },
  {
    id: 'masala-dosa',
    category: 'Masala Dosa',
    blurb: 'Filled with spiced potato masala.',
    image: '/images/dosa-plate.jpg',
    items: [
      item('Masala Dosa', 70, { popular: true }),
      item('Butter Masala Dosa', 90),
      item('Rava Masala Dosa', 90),
      item('Butter Rava Masala Dosa', 110),
      item('Mysore Masala Dosa', 90),
      item('Garlic Masala Dosa', 100),
      item('Dhaniya Masala Dosa', 90),
      item('Ghee Masala Dosa', 90),
      item('Schezwan Masala Dosa', 90),
      item('Special Masala Dosa', 150),
      item('Pizza Dosa', 200),
      item("Idliyala's Special Dosa", 250, { popular: true }),
    ],
  },
  {
    id: 'uttapam',
    category: 'Uttapam',
    blurb: 'Thick, fluffy and generously topped.',
    image: null,
    items: [
      item('Plain Uttapam', 60),
      item('Butter Plain Uttapam', 80),
      item('Masala Uttapam', 90),
      item('Butter Masala Uttapam', 110),
      item('Onion Uttapam', 70),
      item('Butter Onion Uttapam', 90),
      item('Onion Tomato Uttapam', 75, { popular: true }),
      item('Butter Onion Tomato Uttapam', 95),
      item('Onion Chilli Uttapam', 80),
      item('Butter Onion Chilli Uttapam', 100),
      item('Mix Veg Uttapam', 85),
      item('Butter Mix Veg Uttapam', 105),
      item('Cheese Masala Uttapam', 115),
      item('Butter Cheese Masala Uttapam', 135),
      item('Mysore Masala Uttapam', 120),
      item('Mysore Butter Masala Uttapam', 140),
      item('Coconut Uttapam', 90),
      item('Tomato Uttapam', 70),
    ],
  },
]

// Plain Idli, Vada and Upma are served as they are: no add-ons.
const noAddOnNames = new Set(menu.flatMap((m) => m.items.filter((i) => i.noAddOns).map((i) => i.name)))
export const allowsAddOns = (name) => !noAddOnNames.has(name)
export const addOnsLabel = 'Add-ons for any dish except plain Idli, Vada and Upma'

// Extras a customer can add to any dish, priced per portion. Customers can add
// as many portions of each as they like; set `max` on one to cap it.
export const addOns = [
  { id: 'butter', name: 'Amul Butter', price: 20 },
  { id: 'cheese', name: 'Amul Cheese', price: 25 },
  { id: 'schezwan', name: 'Schezwan', price: 20 },
  { id: 'ghee', name: 'Ghee', price: 20 },
  // Paid extras on top of the complimentary sambar and chutneys every dish gets.
  { id: 'special-coconut-chutney', name: 'Special Coconut Chutney (100\u00a0ml)', price: 25 },
  { id: 'extra-sambar', name: 'Extra Sambar (150\u00a0ml)', price: 25 },
  { id: 'extra-coconut-chutney', name: 'Extra Coconut Chutney (100\u00a0ml)', price: 15 },
  { id: 'extra-red-chutney', name: 'Extra Red Chutney (25\u00a0ml)', price: 10 },
]

export const deliveryAreas = [
  'Bidhannagar', 'Salt Lake', 'Ultadanga', 'Kankurgachi', 'Phool Bagan', 'Golaghata',
  'Lake Town', 'Bangur', 'Dum Dum Park', 'Kestopur', 'Baguiati', 'Raghunathpur',
  'Tegharia', "Haldiram's", 'Airport', 'Joda Mandir', 'Chinar Park', 'CC-2',
  'Kalindi', 'Shyamnagar', 'Jessore Road', 'Nagerbazar',
]

// The same delivery areas, grouped by the part of Kolkata they are in, with the
// other spellings people type ("Baguihati", "Laketown"). Used on /delivery/, in
// search data and in llms.txt so local and AI searches match every area.
// Every name in deliveryAreas must appear in exactly one group.
export const areaGroups = [
  {
    id: 'salt-lake',
    ask: 'Salt Lake (Bidhannagar)',
    name: 'Salt Lake (Bidhannagar)',
    where: 'the Salt Lake satellite township in east Kolkata',
    areas: ['Salt Lake', 'Bidhannagar'],
    aka: { 'Salt Lake': ['Saltlake', 'Salt Lake City'], Bidhannagar: ['Bidhan Nagar'] },
  },
  {
    id: 'ultadanga',
    ask: 'Ultadanga, Kankurgachi and Phool Bagan',
    name: 'Ultadanga, Kankurgachi and Phool Bagan',
    where: 'the neighbourhoods between Salt Lake and central Kolkata',
    areas: ['Ultadanga', 'Kankurgachi', 'Phool Bagan', 'Golaghata'],
    aka: { Ultadanga: ['Ultodanga'], Kankurgachi: ['Kankurgachhi'], 'Phool Bagan': ['Phoolbagan', 'Phulbagan'] },
  },
  {
    id: 'dum-dum',
    short: 'on the Dum Dum side',
    ask: 'Lake Town, Bangur and Dum Dum',
    name: 'Lake Town, Bangur and Dum Dum',
    where: 'the Lake Town, Bangur and Dum Dum side of north Kolkata, along Jessore Road',
    areas: ['Lake Town', 'Bangur', 'Dum Dum Park', 'Kalindi', 'Shyamnagar', 'Nagerbazar', 'Jessore Road'],
    aka: { 'Lake Town': ['Laketown'], Bangur: ['Bangur Avenue'], 'Dum Dum Park': ['Dumdum Park'], Nagerbazar: ['Nager Bazar'] },
  },
  {
    id: 'vip-road',
    short: 'along VIP Road',
    ask: 'Kestopur, Baguiati and VIP Road',
    name: 'VIP Road: Kestopur, Baguiati and the Airport side',
    where: 'the stretch along VIP Road towards Kolkata Airport',
    areas: ['Kestopur', 'Baguiati', 'Raghunathpur', 'Tegharia', "Haldiram's", 'Joda Mandir', 'Airport'],
    aka: { Kestopur: ['Keshtopur'], Baguiati: ['Baguihati'], "Haldiram's": ['Haldiram VIP Road'], Airport: ['Kolkata Airport area'] },
  },
  {
    id: 'chinar-park',
    ask: 'Chinar Park and City Centre 2',
    name: 'Chinar Park and City Centre 2',
    where: 'the Rajarhat Main Road side, near City Centre 2',
    areas: ['Chinar Park', 'CC-2'],
    aka: { 'CC-2': ['City Centre 2', 'City Center 2'] },
  },
]

// One question per group, e.g. "Does Idliyala deliver in Salt Lake?", answered plainly.
const listAnd = (xs) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}` : xs[0])
export const areaFaqs = areaGroups.map((g) => ({
  q: `Does Idliyala deliver South Indian food in ${g.ask}?`,
  a: `Yes. Idliyala delivers fresh, 100% pure veg idli, vada, dosa and uttapam to ${listAnd(g.areas)}, ${brand.hours.label}. Delivery is ₹${brand.deliveryCharge} on orders of ₹${brand.minOrder} or more. Order on idliyala.com or WhatsApp ${brand.phoneDisplay}.`,
}))

// Real customer reviews only. The section stays hidden while this is empty.
// Shape: { name: 'Customer name', rating: 5, text: 'Review text', source: 'Google' }
export const reviews = []

// Layout-only placeholders shown on preview deployments while real reviews are
// collected (never on the live site). Delete once `reviews` has real entries.
export const sampleReviews = [
  { name: '[First name]', area: '[Area]', rating: 5, text: '[Sample] The customer\'s real words go here, for example what they ordered and how it tasted.', source: 'Google', date: '[date]' },
  { name: '[First name]', area: '[Area]', rating: 5, text: '[Sample] A second real review, shown exactly as the customer wrote it on Google.', source: 'Google', date: '[date]' },
  { name: '[First name]', area: '[Area]', rating: 5, text: '[Sample] A third real review. Long reviews are trimmed with a "Read on Google" link.', source: 'Google', date: '[date]' },
]

// Shown on the page and also published as FAQ structured data for search engines.
export const faqs = [
  {
    q: 'What is Idliyala?',
    a: 'Idliyala ("Daily Fresh Idli") is a 100% pure vegetarian South Indian food delivery kitchen in Kolkata. It makes idli, vada, dosa, uttapam and upma fresh every day and delivers them across north and east Kolkata, including Salt Lake, Lake Town, Dum Dum Park, Baguiati and Kestopur, from 8 am to 8 pm daily. Orders are placed on idliyala.com or on WhatsApp at 99033 22982.',
  },
  {
    q: 'Where does Idliyala deliver in Kolkata?',
    a: `We deliver across north and east Kolkata: ${areaGroups.map((g, n) => `${n === areaGroups.length - 1 ? 'and ' : ''}${g.short ? `${g.short}, ` : ''}${listAnd(g.areas)}`).join('; ')}. Not sure about your street? WhatsApp us on ${brand.phoneDisplay}.`,
  },
  {
    q: 'Where can I get South Indian food near me in Kolkata?',
    a: `If you live in north or east Kolkata, Idliyala is the South Indian kitchen near you: we deliver fresh, pure veg idli, vada, dosa and uttapam to Salt Lake, Bidhannagar, Ultadanga, Lake Town, Bangur, Dum Dum, Nagerbazar, Kestopur, Baguiati, VIP Road, Chinar Park and nearby areas, ${brand.hours.label}. Order on idliyala.com or WhatsApp ${brand.phoneDisplay}.`,
  },
  {
    q: 'What is the delivery charge and minimum order?',
    a: `Delivery is ₹${brand.deliveryCharge} per order and the minimum order is ₹${brand.minOrder}.`,
  },
  {
    q: 'What are your delivery hours?',
    a: 'We deliver from 8 am to 8 pm, all 7 days of the week.',
  },
  {
    q: 'Can I order South Indian breakfast for home delivery?',
    a: 'Yes. Orders start at 8 am every day, so idli, vada, upma and dosa can reach you hot for breakfast, and we keep cooking through lunch and evening snacks until 8 pm.',
  },
  {
    q: 'What should I order at Idliyala?',
    a: "Popular picks are Idli (3 pcs) for ₹50, Plain Dosa for ₹60, Masala Dosa for ₹70, Onion Tomato Uttapam for ₹75 and Idliyala's Special Dosa for ₹250. Add Amul butter or cheese, or extra sambar and chutneys, to any dish except plain Idli, Vada and Upma.",
  },
  {
    q: 'How do I order?',
    a: 'Add dishes and any add-ons on this website, enter your address and tap Send order: your order opens in WhatsApp, ready to send to our kitchen. You can also call or WhatsApp us on 99033 22982.',
  },
  {
    q: 'How can I pay?',
    a: 'No payment is taken on this website. Send your order on WhatsApp and we will confirm how to pay along with your delivery time.',
  },
  {
    q: 'What comes with every dish?',
    a: 'Every dish comes with three complimentary sides: sambar, coconut chutney and a red chutney made with onion and garlic. You can add Amul butter, cheese, schezwan or ghee to any dish except plain Idli, Vada and Upma, which are served as they are. Want more on the side? Add Extra Sambar (150 ml) for ₹25, Extra Coconut Chutney (100 ml) for ₹15, Extra Red Chutney (25 ml) for ₹10 or our Special Coconut Chutney (100 ml) for ₹25.',
  },
  {
    q: 'How much does a South Indian breakfast for two cost?',
    a: 'A typical order of 2 plates of Idli (3 pcs) at ₹50 each and 1 Masala Dosa at ₹70 comes to ₹170, plus ₹50 delivery, so ₹220 in total. Sambar, coconut chutney and red chutney come complimentary with every dish.',
  },
  {
    q: 'What is the cheapest dish at Idliyala?',
    a: 'Idli (3 pcs) and Vada (3 pcs) are ₹50 each, and Plain Dosa and Plain Uttapam are ₹60. The minimum order is ₹100, so two plates are enough to order.',
  },
  {
    q: 'Do you deliver on Sundays?',
    a: 'Yes. Idliyala delivers every day of the week, including Sundays, from 8 am to 8 pm.',
  },
  {
    q: 'Does the red chutney have onion and garlic?',
    a: 'Yes. The red chutney is made with onion and garlic. Sambar and coconut chutney also come with every dish.',
  },
  {
    q: 'Is the food vegetarian?',
    a: 'Yes. Idliyala is a 100% pure vegetarian kitchen, and the batter, sambar and chutneys are made fresh every day.',
  },
]

// URL slug for each delivery area's page, e.g. "Dum Dum Park" -> "dum-dum-park".
export const areaSlug = (area) => area.toLowerCase().replace(/'/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

// Short plain descriptions of the classic dishes, used on the /menu/ page and in
// search data so search engines and AI assistants know what each dish is.
// "Butter ..." and "Ghee ..." variants reuse the base dish with a note.
const dishInfo = {
  'Idli (3 pcs)': 'Three soft steamed rice-and-lentil cakes.',
  'Vada (3 pcs)': 'Three crispy fried urad dal vadas (medu vada).',
  'Masala Idli': 'Idli pieces tossed with onion, tomato and South Indian spices.',
  'Fried Idli': 'Idli pieces pan-fried until crisp outside and soft inside.',
  Upma: 'Savoury semolina (rava) cooked with mustard seeds, curry leaves and vegetables.',
  'Plain Dosa': 'Thin, crisp rice-and-lentil crepe.',
  'Onion Plain Dosa': 'Crisp dosa topped with chopped onions.',
  'Rava Plain Dosa': 'Lacy, extra-crisp dosa made with semolina batter.',
  'Garlic Plain Dosa': 'Crisp dosa spread with a spicy garlic chutney.',
  'Chilli Plain Dosa': 'Crisp dosa topped with green chillies.',
  'Mysore Plain Dosa': 'Crisp dosa spread with spicy red Mysore chutney.',
  'Schezwan Plain Dosa': 'Crisp dosa spread with spicy schezwan sauce.',
  'Masala Dosa': 'Crisp dosa filled with spiced potato masala.',
  'Rava Masala Dosa': 'Lacy semolina dosa filled with spiced potato masala.',
  'Mysore Masala Dosa': 'Dosa spread with spicy red Mysore chutney and filled with potato masala.',
  'Garlic Masala Dosa': 'Masala dosa spread with a spicy garlic chutney.',
  'Dhaniya Masala Dosa': 'Masala dosa with fresh coriander (dhaniya).',
  'Schezwan Masala Dosa': 'Masala dosa spread with spicy schezwan sauce.',
  'Plain Uttapam': 'Thick, fluffy rice-and-lentil pancake.',
  'Masala Uttapam': 'Thick uttapam with spiced potato masala.',
  'Onion Uttapam': 'Thick uttapam topped with onions.',
  'Onion Tomato Uttapam': 'Thick uttapam topped with onions and tomatoes.',
  'Onion Chilli Uttapam': 'Thick uttapam topped with onions and green chillies.',
  'Mix Veg Uttapam': 'Thick uttapam topped with mixed vegetables.',
  'Cheese Masala Uttapam': 'Masala uttapam topped with cheese.',
  'Mysore Masala Uttapam': 'Uttapam with spicy red Mysore chutney and potato masala.',
  'Coconut Uttapam': 'Thick uttapam topped with grated coconut.',
  'Tomato Uttapam': 'Thick uttapam topped with tomatoes.',
}

export function dishDescription(name) {
  if (dishInfo[name]) return dishInfo[name]
  for (const fat of ['Butter', 'Ghee']) {
    const base = name.replace(`${fat} `, '')
    if (base !== name && dishInfo[base]) return `${dishInfo[base].replace(/\.$/, '')}, finished with ${fat.toLowerCase()}.`
  }
  return ''
}

// Landing pages for the dishes people search for by name, e.g. "idli delivery
// kolkata". Each lists the menu items whose name matches `match`.
export const dishPages = [
  {
    slug: 'idli', name: 'Idli', match: /Idli\b/,
    intro: 'Soft, fluffy idlis steamed fresh every morning from our own rice-and-lentil batter. Order a plate of 3 for ₹50, or try masala idli and crisp fried idli with butter or ghee.',
  },
  {
    slug: 'vada', name: 'Vada', match: /^Vada/,
    intro: 'Crispy medu vada made from urad dal, fried golden outside and soft inside. A plate of 3 is ₹50 and pairs perfectly with a plate of idli for a classic idli-vada breakfast.',
  },
  {
    slug: 'dosa', name: 'Dosa', match: /Plain Dosa/,
    intro: 'Thin, golden and crisp dosas made on the tawa to order: plain, onion, rava, garlic, Mysore and schezwan, from ₹60.',
  },
  {
    slug: 'masala-dosa', name: 'Masala Dosa', match: /Masala Dosa|Special Dosa|Pizza Dosa/,
    intro: "Crisp dosa filled with our spiced potato masala, from the classic Masala Dosa at ₹70 to Mysore, rava and the loaded Idliyala's Special Dosa.",
  },
  {
    slug: 'uttapam', name: 'Uttapam', match: /Uttapam/,
    intro: 'Thick, fluffy uttapam topped generously with onion, tomato, chilli, vegetables, cheese or coconut, from ₹60.',
  },
]
