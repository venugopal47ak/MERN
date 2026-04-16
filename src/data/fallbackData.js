export const locations = [
  {
    city: "Chennai",
    area: "Velachery",
    lat: 12.9815,
    lng: 80.2206
  },
  {
    city: "Chennai",
    area: "Anna Nagar",
    lat: 13.0878,
    lng: 80.2101
  },
  {
    city: "Chennai",
    area: "OMR",
    lat: 12.901,
    lng: 80.2279
  },
  {
    city: "Coimbatore",
    area: "RS Puram",
    lat: 11.0116,
    lng: 76.9558
  }
];

export const heroSlides = [
  {
    id: 1,
    eyebrow: "Hyperlocal repairs, without the platform tax",
    title: "Book trusted technicians in your neighborhood, not from a distant queue.",
    description:
      "Faster slots, direct WhatsApp coordination, and flexible prices from verified local pros.",
    image:
      "https://images.unsplash.com/photo-1556155092-490a1ba16284?auto=format&fit=crop&w=1400&q=80",
    accent: "from-coral/80 via-ember/60 to-transparent"
  },
  {
    id: 2,
    eyebrow: "Built for Tamil Nadu households",
    title: "Tamil or English, cash or online, instant booking or direct chat.",
    description:
      "From electricians to mechanics, everything is designed for local accessibility and quick communication.",
    image:
      "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1400&q=80",
    accent: "from-teal/80 via-mint/50 to-transparent"
  },
  {
    id: 3,
    eyebrow: "Affordable by design",
    title: "Compare nearby providers, see flexible pricing, and choose who fits your budget.",
    description:
      "No hidden commissions in the dark. Users see distance, response speed, and real starter prices upfront.",
    image:
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1400&q=80",
    accent: "from-ink/80 via-coral/40 to-transparent"
  }
];

export const fallbackServices = [
  {
    _id: "svc-1",
    title: "Electrician Visit",
    titleTa: "மின்சார சேவை",
    category: "Electrician",
    slug: "electrician-visit",
    description: "Switchboards, fans, wiring, inverter support, and urgent power faults.",
    image:
      "https://images.unsplash.com/photo-1621905252472-e8bd5eb9f14e?auto=format&fit=crop&w=1200&q=80",
    basePrice: 249,
    tags: ["15 min response", "Local verified"],
    featured: true
  },
  {
    _id: "svc-2",
    title: "Plumber Repair",
    titleTa: "குழாய் பழுது சரிசெய்தல்",
    category: "Plumber",
    slug: "plumber-repair",
    description: "Leaks, pipes, taps, motors, bathroom fittings, and tank work.",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80",
    basePrice: 299,
    tags: ["No hidden charges", "Same-day service"],
    featured: true
  },
  {
    _id: "svc-3",
    title: "Bike & Car Mechanic",
    titleTa: "வாகன மெக்கானிக்",
    category: "Mechanic",
    slug: "bike-car-mechanic",
    description: "Puncture help, jump start, oil change, and doorstep diagnostics.",
    image:
      "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1200&q=80",
    basePrice: 399,
    tags: ["Doorstep fix", "Direct updates"],
    featured: true
  },
  {
    _id: "svc-4",
    title: "AC Service",
    titleTa: "ஏசி சேவை",
    category: "AC Repair",
    slug: "ac-service",
    description: "Cooling issues, wash, gas top-up guidance, and maintenance visits.",
    image:
      "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1200&q=80",
    basePrice: 599,
    tags: ["Season-ready", "Transparent quote"],
    featured: true
  },
  {
    _id: "svc-5",
    title: "Appliance Repair",
    titleTa: "மின் சாதன பழுது",
    category: "Appliance Repair",
    slug: "appliance-repair",
    description: "Washing machine, fridge, mixer, microwave, and more.",
    image:
      "https://images.unsplash.com/photo-1581092919535-7146ff1a590d?auto=format&fit=crop&w=1200&q=80",
    basePrice: 349,
    tags: ["Multi-brand support"],
    featured: false
  },
  {
    _id: "svc-6",
    title: "Deep Home Cleaning",
    titleTa: "வீட்டு சுத்தம்",
    category: "Cleaning",
    slug: "deep-home-cleaning",
    description: "Kitchen, bathroom, sofa, and move-in deep cleaning packages.",
    image:
      "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=1200&q=80",
    basePrice: 799,
    tags: ["Bundle offers"],
    featured: false
  }
];

export const fallbackProviders = [
  {
    _id: "prov-1",
    user: { name: "Arun Kumar", phone: "919840000111" },
    city: "Chennai",
    area: "Velachery",
    serviceCategories: ["Electrician"],
    pricingCatalog: [{ basePrice: 249 }],
    coverImage:
      "https://images.unsplash.com/photo-1621905252472-e8bd5eb9f14e?auto=format&fit=crop&w=1200&q=80",
    ratingAvg: 4.9,
    reviewCount: 183,
    distanceKm: 1.2,
    availableNow: true,
    jobsCompleted: 640,
    responseTimeMinutes: 15,
    experienceYears: 8,
    headline: "15-minute response electrician for homes and offices",
    whatsappLink:
      "https://wa.me/919840000111?text=Hi%20Arun%2C%20I%20found%20you%20on%20NammaServe."
  },
  {
    _id: "prov-2",
    user: { name: "Sathish Plumbing Works", phone: "919840000222" },
    city: "Chennai",
    area: "Anna Nagar",
    serviceCategories: ["Plumber"],
    pricingCatalog: [{ basePrice: 299 }],
    coverImage:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80",
    ratingAvg: 4.8,
    reviewCount: 156,
    distanceKm: 3.8,
    availableNow: true,
    jobsCompleted: 520,
    responseTimeMinutes: 18,
    experienceYears: 11,
    headline: "Leak fixes and motor repairs with transparent pricing",
    whatsappLink:
      "https://wa.me/919840000222?text=Hi%20Sathish%2C%20I%20found%20you%20on%20NammaServe."
  },
  {
    _id: "prov-3",
    user: { name: "Rafiq Mobile Mechanic", phone: "919840000333" },
    city: "Chennai",
    area: "OMR",
    serviceCategories: ["Mechanic"],
    pricingCatalog: [{ basePrice: 399 }],
    coverImage:
      "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1200&q=80",
    ratingAvg: 4.7,
    reviewCount: 101,
    distanceKm: 5.4,
    availableNow: false,
    jobsCompleted: 340,
    responseTimeMinutes: 22,
    experienceYears: 6,
    headline: "Bike and car mechanic for urgent doorstep fixes",
    whatsappLink:
      "https://wa.me/919840000333?text=Hi%20Rafiq%2C%20I%20found%20you%20on%20NammaServe."
  }
];

export const trustStats = [
  { label: "Average rating", value: "4.8+" },
  { label: "Households served", value: "18K+" },
  { label: "Verified local pros", value: "1.2K+" }
];

export const offerBanners = [
  {
    title: "First booking offer",
    subtitle: "Use code NAMMA150 for Rs.150 off above Rs.799",
    color: "from-coral via-amber-300 to-yellow-100"
  },
  {
    title: "WhatsApp fast lane",
    subtitle: "Share the booking instantly and skip back-and-forth calls",
    color: "from-teal via-emerald-300 to-cyan-100"
  },
  {
    title: "Local combo packs",
    subtitle: "Electrician + plumber visit bundles for apartment move-ins",
    color: "from-ink via-slate-500 to-slate-200"
  }
];

export const translations = {
  EN: {
    nav: {
      services: "Services",
      bookings: "My bookings",
      provider: "Provider desk",
      admin: "Admin",
      login: "Login / Register"
    },
    home: {
      searchPlaceholder: "What service do you need? Electrician, AC repair, plumber...",
      trustTitle: "Trusted local services, tuned for speed and affordability",
      categoriesTitle: "Explore services",
      featuredTitle: "Most booked services",
      nearbyTitle: "Nearby providers",
      nearbySubtitle: "See local technicians, distance, price range, and direct WhatsApp access."
    }
  },
  TA: {
    nav: {
      services: "சேவைகள்",
      bookings: "என் முன்பதிவுகள்",
      provider: "பணியாளர் பகுதி",
      admin: "நிர்வாகம்",
      login: "உள்நுழை / பதிவு"
    },
    home: {
      searchPlaceholder:
        "எந்த சேவை வேண்டும்? எலக்ட்ரீஷியன், ஏசி ரிப்பெயர், பிளம்பர்...",
      trustTitle: "உங்கள் அருகிலேயே நம்பகமான மற்றும் மலிவான சேவைகள்",
      categoriesTitle: "சேவைகளை பாருங்கள்",
      featuredTitle: "அதிகம் பதிவு செய்யப்பட்ட சேவைகள்",
      nearbyTitle: "அருகிலுள்ள நிபுணர்கள்",
      nearbySubtitle:
        "தூரம், ஆரம்ப விலை, மற்றும் நேரடி WhatsApp வசதியுடன் உள்ளூர் தொழில்நுட்பர்களை பாருங்கள்."
    }
  }
};

