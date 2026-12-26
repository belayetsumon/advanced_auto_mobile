export const business = { name: 'Advanced Automobile', tagline: 'A Computerized Car Diagnostic Centre & Trouble Solution Point', bookingUrl: '', corporateEmail: '', logoUrl: '', heroImageUrl: '/images/hero-diagnostics-1920.webp', heroImageSrcSet: '/images/hero-diagnostics-768.webp 768w, /images/hero-diagnostics-1280.webp 1280w, /images/hero-diagnostics-1920.webp 1920w', phone: '', email: '', mapUrl: '', address: 'Mohammadpur, Dhaka — full address pending verification' };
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

// Brochure-derived claims: publish only after owner confirms current accuracy.
export const whyChooseUs = [
  {
    "id": "value",
    "title": "Value-focused service",
    "description": "Discuss service scope and pricing with the workshop.",
    "approved": false
  },
  {
    "id": "comfort",
    "title": "Hassle-free service experience",
    "description": "Discuss your vehicle requirements and appointment options.",
    "approved": false
  },
  {
    "id": "pricing",
    "title": "Transparent service inquiries",
    "description": "Confirm pricing and applicable charges before agreeing to work.",
    "approved": false
  },
  {
    "id": "technicians",
    "title": "Technical expertise",
    "description": "Explore diagnostic and mechanical service categories.",
    "approved": false
  },
  {
    "id": "payment",
    "title": "Card payment facility",
    "description": "Card payment availability requires confirmation.",
    "approved": false
  },
  {
    "id": "hours",
    "title": "24-hour service",
    "description": "Round-the-clock service availability requires confirmation.",
    "approved": false
  },
  {
    "id": "partner",
    "title": "VROOME partnership",
    "description": "Current partnership status requires confirmation.",
    "approved": false
  },
  {
    "id": "solution",
    "title": "One-stop automotive solutions",
    "description": "Explore our ten automotive service categories.",
    "approved": false
  },
  {
    "id": "cctv",
    "title": "CCTV-protected working area",
    "description": "Current CCTV coverage requires confirmation.",
    "approved": false
  },
  {
    "id": "security",
    "title": "24-hour security protection",
    "description": "Current security arrangements require confirmation.",
    "approved": false
  }
];
