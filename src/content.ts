export const business = { name: 'Advanced Automobile', tagline: 'A Computerized Car Diagnostic Centre & Trouble Solution Point', bookingUrl: '', corporateEmail: '', logoUrl: '', heroImageUrl: '/images/hero-diagnostics-1920.webp', heroImageSrcSet: '/images/hero-diagnostics-768.webp 768w, /images/hero-diagnostics-1280.webp 1280w, /images/hero-diagnostics-1920.webp 1920w', phone: '+8801790220771', email: 'automobileadvance@gmail.com', mapUrl: 'https://www.google.com/maps/search/?api=1&query=House%202%2C%20Road%201%2C%20Sat%20Masjid%20Housing%2C%20Beribadh%2C%20beside%20Bhanga%20Mosque%2C%20Mohammadpur%2C%20Dhaka-1207%2C%20Bangladesh', address: 'House 2, Road 1, Sat Masjid Housing, Beribadh, beside Bhanga Mosque, Mohammadpur, Dhaka-1207, Bangladesh' };
export const services = [
['diagnostics','Computerized Diagnostics',['Complete computerized engine analysis','Diagnostic reports and engine tune-up','Engine scanning','ABS diagnostics','SRS diagnostics','Powertrain scanning','Sensor condition reporting']],
['engine','Engine Repair & Maintenance',['Valve and tappet adjustment','Common rail vehicle maintenance','Ignition timing adjustment','Engine overhauling','General mechanical work']],
['hybrid','Hybrid Vehicle Services',['Hybrid car maintenance']],
['transmission','Transmission Services',['CVT and ECVT diagnostics','ATF system diagnostics','Transmission work']],
['brakes','Brake & Suspension',['Brake system service','Suspension work','Headlight beam adjustment']],
['ac','Air Conditioning',['Air conditioning work']],
['body','Denting & Painting',['Denting and painting (car, jeep, pickup, delivery van)']],
['fuel','CNG & LPG Services',['CNG and LPG conversion and related services']],
['servicing','Car Wash & Servicing',['Vehicle servicing','Car wash']],
['inspection','Pre-Purchase Inspection',['Pre-purchase inspection']]
].map(([slug,title,items])=>({slug:slug as string,title:title as string,items:items as string[]}));
export const faqs = [{q:'How do I request an appointment?',a:'Use the appointment link when it becomes available. A request is not a confirmed booking.'},{q:'What services are listed?',a:'Explore our service catalogue for diagnostics, maintenance and repair categories.'},{q:'Can I request corporate vehicle services?',a:'Corporate inquiry contact details will be provided after verification.'}];

export const galleryImages = [['Workshop','workshop'],['Diagnostic equipment','diagnostic-equipment'],['Vehicle servicing','vehicle-servicing']].map(([title,name])=>({title,src:`/images/${name}-1200.webp`,srcSet:[480,800,1200].map(w=>`/images/${name}-${w}.webp ${w}w`).join(', '),alt:`Illustrative stock photograph: ${title}`}));
export const corporateClients: {name:string;logoUrl:string}[] = [];
export const corporateTopics = ['Vehicle diagnostics','Scheduled maintenance inquiries','Mechanical repair inquiries'];

// Add only licensed local stock assets; illustrative photography must not imply actual facilities.
export const heroSlides = [
{eyebrow:'Advanced automotive technology',heading:'Precision diagnostics.',highlight:'Confident driving.',description:'Computerized vehicle diagnostics and automotive service solutions.',link:'/services/diagnostics',image:business.heroImageUrl,srcSet:business.heroImageSrcSet},
{eyebrow:'Automotive service & maintenance',heading:'Professional care.',highlight:'Every journey.',description:'Explore our vehicle maintenance and mechanical repair services.',link:'/services/engine',image:'/images/hero-engine-1920.webp',srcSet:'/images/hero-engine-768.webp 768w, /images/hero-engine-1280.webp 1280w, /images/hero-engine-1920.webp 1920w'},
{eyebrow:'Hybrid vehicle services',heading:'Modern technology.',highlight:'Smarter vehicle care.',description:'Discover our hybrid vehicle maintenance services.',link:'/services/hybrid',image:'/images/hero-hybrid-1920.webp',srcSet:'/images/hero-hybrid-768.webp 768w, /images/hero-hybrid-1280.webp 1280w, /images/hero-hybrid-1920.webp 1920w'}
];

// All ten brochure claims confirmed for publication by owner on 2026-12-27.
export const whyChooseUs = [
  {
    "id": "value",
    "title": "Quality service at reasonable cost",
    "description": "Quality automotive service with a focus on reasonable pricing.",
    "approved": true
  },
  {
    "id": "comfort",
    "title": "Hassle-free environment",
    "description": "A convenient, customer-focused workshop environment.",
    "approved": true
  },
  {
    "id": "pricing",
    "title": "No hidden charges",
    "description": "Clear service pricing without hidden charges.",
    "approved": true
  },
  {
    "id": "technicians",
    "title": "Qualified engineers and certified technicians",
    "description": "Automotive care supported by qualified engineers and certified technicians.",
    "approved": true
  },
  {
    "id": "payment",
    "title": "Card payment facility",
    "description": "Convenient card payment options.",
    "approved": true
  },
  {
    "id": "hours",
    "title": "24-hour service",
    "description": "Automotive service available around the clock.",
    "approved": true
  },
  {
    "id": "partner",
    "title": "VROOME service partnership",
    "description": "Partner service centre of VROOME.",
    "approved": true
  },
  {
    "id": "solution",
    "title": "One-stop automobile solution",
    "description": "Comprehensive diagnostics, maintenance and repair in one place.",
    "approved": true
  },
  {
    "id": "cctv",
    "title": "CCTV-protected working area",
    "description": "Workshop working areas protected by CCTV monitoring.",
    "approved": true
  },
  {
    "id": "security",
    "title": "24-hour security guard protection",
    "description": "Round-the-clock security guard protection.",
    "approved": true
  }
];

// Owner requested publication of selected client names; official logo assets pending.
export const clientCandidates = [
  {
    "name": "Bangladesh Investment Development Authority (BIDA)",
    "identification": "readable",
    "approved": true,
    "logoUrl": "",
    "plannedLogo": "/images/clients/bida.webp"
  },
  {
    "name": "SAKA",
    "identification": "readable",
    "approved": true,
    "logoUrl": "",
    "plannedLogo": "/images/clients/saka.webp"
  },
  {
    "name": "POPI",
    "identification": "readable",
    "approved": true,
    "logoUrl": "",
    "plannedLogo": "/images/clients/popi.webp"
  },
  {
    "name": "Popular Pharmaceuticals Ltd.",
    "identification": "owner confirmed",
    "approved": true,
    "logoUrl": "",
    "plannedLogo": "/images/clients/popular-pharma.webp"
  },
  {
    "name": "Popular Diagnostic Centre Ltd.",
    "identification": "owner confirmed",
    "approved": true,
    "logoUrl": "",
    "plannedLogo": "/images/clients/popular-diagnostic.webp"
  },
  {
    "name": "Jayson Pharmaceuticals Ltd.",
    "identification": "tentative",
    "approved": true,
    "logoUrl": "",
    "plannedLogo": "/images/clients/jayson.webp"
  },
  {
    "name": "Silva Pharmaceuticals Limited",
    "identification": "tentative",
    "approved": true,
    "logoUrl": "",
    "plannedLogo": "/images/clients/silva.webp"
  },
  {
    "name": "Bangladesh Red Crescent Society",
    "identification": "tentative",
    "approved": true,
    "logoUrl": "",
    "plannedLogo": "/images/clients/bdrcs.webp"
  }
];
