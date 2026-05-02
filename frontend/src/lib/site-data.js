export const SITE = {
  name: "Shivay Construction",
  owner: "Er. Rakesh Choure",
  role: "Founder & Civil Engineer",
  phone: "+91 8878887207",
  phoneRaw: "+918878887207",
  email: "rakeshchour701@gmail.com",
  location: "Chhindwara, Madhya Pradesh – 480001, India",
  tagline: "Building Strong Roads, Strong Futures",
  subTagline:
    "Expert in CC Roads, Highway Construction & Real Estate Development",
  whatsappMessage:
    "Hello Shivay Construction, I would like to get a quote for a project.",
};

export const WHATSAPP_LINK = `https://wa.me/${SITE.phoneRaw.replace(
  "+",
  ""
)}?text=${encodeURIComponent(SITE.whatsappMessage)}`;

export const TEL_LINK = `tel:${SITE.phoneRaw}`;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export const SERVICES = [
  {
    id: "road-highway",
    title: "Road & Highway Construction",
    blurb:
      "CC roads, highway projects, core cutting and long-term road maintenance at infrastructure-grade quality.",
    items: [
      "CC Road Construction",
      "Highway Projects",
      "Core Cutting",
      "Road Repair & Maintenance",
    ],
    icon: "Construction",
    image:
      "https://images.unsplash.com/photo-1702228194672-146175b6a243?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwzfHxoaWdod2F5JTIwY29uc3RydWN0aW9uJTIwc3Vuc2V0fGVufDB8fHx8MTc3NzY5Mjk4Nnww&ixlib=rb-4.1.0&q=85",
  },
  {
    id: "civil",
    title: "Civil Construction",
    blurb:
      "End-to-end civil execution for residential, commercial and industrial structures with precision engineering.",
    items: [
      "Residential Buildings",
      "Commercial Buildings",
      "Structural Work",
      "Site Development",
    ],
    icon: "Building2",
    image:
      "https://images.unsplash.com/photo-1761896171748-ca4e9c81b5de?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHwzfHxtb2Rlcm4lMjBjb21tZXJjaWFsJTIwYnVpbGRpbmclMjBjb25zdHJ1Y3Rpb258ZW58MHx8fHwxNzc3NjkyOTg2fDA&ixlib=rb-4.1.0&q=85",
  },
  {
    id: "real-estate",
    title: "Real Estate & Builder Services",
    blurb:
      "Buy, sell, build. We help you own the right property or build one – with transparent investment advice.",
    items: [
      "Property Buy & Sell",
      "House Construction",
      "Ready-to-move Homes",
      "Plot Development",
      "Investment Consultation",
    ],
    icon: "Home",
    image:
      "https://images.pexels.com/photos/9514329/pexels-photo-9514329.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
  {
    id: "machinery",
    title: "Machinery Rental Services",
    blurb:
      "Heavy machinery on rent – fully maintained fleet with trained operators for any site.",
    items: [
      "JCB on Rent",
      "Concrete Mixer Machine",
      "Scraper",
      "Road Equipment",
    ],
    icon: "Truck",
    image:
      "https://images.unsplash.com/photo-1759579479871-19dfbc9c39ba?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzOTB8MHwxfHNlYXJjaHwxfHx5ZWxsb3clMjBqY2IlMjBleGNhdmF0b3J8ZW58MHx8fHwxNzc3NjkyOTg2fDA&ixlib=rb-4.1.0&q=85",
  },
  {
    id: "subcontracting",
    title: "Subcontracting Services",
    blurb:
      "Trusted execution partner for large infrastructure firms – skilled labour + engineering supervision.",
    items: [
      "Work with large construction companies",
      "Project execution support",
      "Skilled labor & engineering supervision",
    ],
    icon: "HardHat",
    image:
      "https://images.unsplash.com/photo-1706581324170-d847716c4512?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzJ8MHwxfHNlYXJjaHwyfHxlbmdpbmVlcnMlMjBjb25zdHJ1Y3Rpb24lMjBzaXRlfGVufDB8fHx8MTc3NzY5Mjk5M3ww&ixlib=rb-4.1.0&q=85",
  },
];

export const PROJECTS = [
  {
    id: "nanded",
    title: "Nanded District Project",
    location: "Nanded, Maharashtra",
    type: "Road Infrastructure",
    status: "Completed",
    year: "2023",
    image:
      "https://images.unsplash.com/photo-1706633783585-c4d97777c7a8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzR8MHwxfHNlYXJjaHwxfHxjb21wbGV0ZWQlMjBoaWdod2F5JTIwZHJvbmUlMjB2aWV3fGVufDB8fHx8MTc3NzY5Mjk5M3ww&ixlib=rb-4.1.0&q=85",
  },
  {
    id: "goa",
    title: "Goa Road Work",
    location: "Goa",
    type: "Highway Construction",
    status: "Completed",
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1633286715930-804b9dddf462?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzR8MHwxfHNlYXJjaHw0fHxjb21wbGV0ZWQlMjBoaWdod2F5JTIwZHJvbmUlMjB2aWV3fGVufDB8fHx8MTc3NzY5Mjk5M3ww&ixlib=rb-4.1.0&q=85",
  },
  {
    id: "nagpur",
    title: "Nagpur Development",
    location: "Nagpur, Maharashtra",
    type: "Urban Infrastructure",
    status: "Ongoing",
    year: "2025",
    image:
      "https://images.unsplash.com/photo-1650853073394-ef2de3c14ee1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzR8MHwxfHNlYXJjaHwzfHxjb21wbGV0ZWQlMjBoaWdod2F5JTIwZHJvbmUlMjB2aWV3fGVufDB8fHx8MTc3NzY5Mjk5M3ww&ixlib=rb-4.1.0&q=85",
  },
];

export const WHY_US = [
  {
    title: "Engineer-led Execution",
    desc: "Every project is supervised by civil engineers with real site experience.",
    icon: "HardHat",
  },
  {
    title: "On-time Delivery",
    desc: "Strict timelines, daily progress tracking, zero-surprise handover.",
    icon: "Clock",
  },
  {
    title: "Premium Materials",
    desc: "Only IS-grade cement, steel & aggregates sourced from verified vendors.",
    icon: "ShieldCheck",
  },
  {
    title: "Transparent Pricing",
    desc: "Itemized BOQ, no hidden costs, fair rates across every category.",
    icon: "Receipt",
  },
  {
    title: "Skilled Execution Team",
    desc: "Trained operators, masons, foremen and QC inspectors on every site.",
    icon: "Users",
  },
  {
    title: "Multi-City Track Record",
    desc: "Delivered work in Nanded, Goa, Nagpur & Chhindwara – proven scalability.",
    icon: "MapPin",
  },
];

export const TESTIMONIALS = [
  {
    name: "Mahesh Patil",
    role: "PWD Contractor, Nanded",
    quote:
      "Shivay Construction delivered the CC road stretch two weeks ahead of schedule. Quality is solid – zero rework so far.",
  },
  {
    name: "Rohit Deshmukh",
    role: "Real Estate Developer, Nagpur",
    quote:
      "We subcontracted an entire block to Er. Rakesh's team. Professional execution, clean billing, great site discipline.",
  },
  {
    name: "Aarti Sharma",
    role: "Private Home Owner, Chhindwara",
    quote:
      "They built our home end-to-end. Transparent costs, finished on time, and the finishing quality is outstanding.",
  },
];

export const GALLERY = [
  "https://images.unsplash.com/photo-1702228194672-146175b6a243?crop=entropy&cs=srgb&fm=jpg&w=900&q=80",
  "https://images.unsplash.com/photo-1759579479871-19dfbc9c39ba?crop=entropy&cs=srgb&fm=jpg&w=900&q=80",
  "https://images.unsplash.com/photo-1706633783585-c4d97777c7a8?crop=entropy&cs=srgb&fm=jpg&w=900&q=80",
  "https://images.unsplash.com/photo-1761896171748-ca4e9c81b5de?crop=entropy&cs=srgb&fm=jpg&w=900&q=80",
  "https://images.unsplash.com/photo-1706581324170-d847716c4512?crop=entropy&cs=srgb&fm=jpg&w=900&q=80",
  "https://images.unsplash.com/photo-1633286715930-804b9dddf462?crop=entropy&cs=srgb&fm=jpg&w=900&q=80",
  "https://images.unsplash.com/photo-1650853073394-ef2de3c14ee1?crop=entropy&cs=srgb&fm=jpg&w=900&q=80",
  "https://images.pexels.com/photos/9514329/pexels-photo-9514329.jpeg?auto=compress&cs=tinysrgb&w=900",
];

export const PROJECT_TYPES = [
  "CC Road Construction",
  "Highway / Road Project",
  "Residential Building",
  "Commercial Building",
  "Real Estate / Plot",
  "Machinery on Rent",
  "Subcontracting",
  "Other",
];

export const STATS = [
  { value: "50+", label: "Projects Delivered" },
  { value: "12+", label: "Years of Experience" },
  { value: "4", label: "States Served" },
  { value: "100%", label: "On-time Handovers" },
];
