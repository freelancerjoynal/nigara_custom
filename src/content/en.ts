import type { Content } from "./types";

const site = {
  name: "Niagara Custom Water",
  shortName: "Niagara Custom",
  tagline: "Your Bottle, Your Brand.",
  phone: "01740813738",
  phoneInternational: "+8801740813738",
  whatsapp: "https://wa.me/8801740813738",
  address: "Bangla Motor, Kazi Nazrul Islam Avenue, Dhaka, Bangladesh",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://niagaracustomwater.com",
};

const whatsappLink = (message: string) =>
  `${site.whatsapp}?text=${encodeURIComponent(message)}`;

const quoteMessage =
  "Hello Niagara Custom Water, I would like a quote for customized water bottles.";
const chatMessage =
  "Hello Niagara Custom Water, I have a question about customized water bottles.";

export const en: Content = {
  locale: "en",
  name: "English",
  shortName: "EN",
  htmlLang: "en",
  ogLocale: "en_US",

  site,
  whatsapp: {
    quoteUrl: whatsappLink(quoteMessage),
    chatUrl: whatsappLink(chatMessage),
    quoteMessage,
    chatMessage,
  },

  navigation: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/clients", label: "Our Clients" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact", label: "Contact Us" },
  ],

  common: {
    skipToContent: "Skip to content",
    primaryNavigation: "Primary navigation",
    mobileNavigation: "Mobile navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    getQuote: "Get a Quote",
    getQuoteAria: "Get a Quote on WhatsApp",
    needHelp: "Need help?",
    chatWithUs: "Chat with us",
    chatAria: "Chat with us on WhatsApp",
    orChatWithUs: "or chat with us",
    whatsappDirectOrders: "WhatsApp & Direct Orders",
    snowOn: "Turn off snow animation",
    snowOff: "Turn on snow animation",
    snowOnTitle: "Snow animation on",
    snowOffTitle: "Snow animation off",
    videoFallback: "Your browser does not support video playback.",
    scrollToTop: "Scroll back to top",
    topLabel: "Top",
    languageSwitch: "Switch language",
    languageLabel: "Choose language",
    privacyPolicy: "Privacy Policy",
    explore: "Explore",
    businessContact: "Business Contact",
    allRightsReserved: "All rights reserved.",
    madeBy: "Made by",
    close: "Close",
    previous: "Previous",
    next: "Next",
    openMenuAria: "Open menu",
    home: "home",
  },

  meta: {
    defaultTitle: `${site.shortName} | Custom Branded Drinking Water in Bangladesh`,
    titleTemplate: `%s | ${site.shortName}`,
    description:
      "Niagara Custom Water creates customized branded drinking water bottles for restaurants, hotels, cafés, corporate offices and events. Your bottle, your brand.",
    keywords: [
      "custom water bottles",
      "branded drinking water Bangladesh",
      "customized bottle labels",
      "restaurant water branding",
      "corporate water bottles Dhaka",
      "Niagara Custom Water",
    ],
    ogTitle: `${site.shortName} | Your Bottle, Your Brand`,
    ogDescription:
      "Turn ordinary bottled water into a branded experience with custom labels featuring your logo, business name and design.",
    twitterTitle: `${site.shortName} | Your Bottle, Your Brand`,
    twitterDescription:
      "Customized branded drinking water bottles for businesses across Bangladesh.",
    manifestDescription:
      "Customized branded drinking water bottles for businesses in Bangladesh.",
    contactType: "customer service",
    streetAddress: "Kazi Nazrul Islam Avenue, Bangla Motor",
    addressLocality: "Dhaka",
  },

  pages: {
    home: {
      title: "Custom Branded Drinking Water in Bangladesh",
      description:
        "Niagara Custom Water creates personalized drinking water bottles with your logo, name, colors and design for businesses across Bangladesh.",
    },
    about: {
      title: "About Us",
      description:
        "Learn how Niagara Custom Water helps businesses put their own identity on every bottle of drinking water.",
    },
    contact: {
      title: "Contact Us",
      description: `Call ${site.phone} or send us a custom water bottle inquiry. We are here to help with your branding requirements.`,
    },
    gallery: {
      title: "Gallery",
      description:
        "Explore custom water bottle labels, designs and brand presentations from Niagara Custom Water.",
    },
    privacy: {
      title: "Privacy Policy",
      description:
        "How Niagara Custom Water collects, uses and protects the information you share with us.",
    },
  },

  marquee: {
    aria: "Custom branding for businesses in Bangladesh",
    items: [
      "YOUR LOGO",
      "YOUR COLORS",
      "YOUR BOTTLE",
      "YOUR BRAND",
      "RESTAURANTS",
      "HOTELS & CAFÉS",
      "CORPORATE EVENTS",
      "MADE IN BANGLADESH",
    ],
  },

  data: {
    services: [
      {
        number: "01",
        title: "Restaurant Branding",
        description:
          "Customized water bottles featuring your restaurant's logo and identity to create a professional dining experience.",
      },
      {
        number: "02",
        title: "Hotel & Hospitality Branding",
        description:
          "Personalized bottled water solutions for hotels, resorts, and hospitality businesses.",
      },
      {
        number: "03",
        title: "Café & Beverage Business Branding",
        description: "Give your café a unique identity with customized branded water bottles.",
      },
      {
        number: "04",
        title: "Corporate Branding",
        description:
          "Customized bottled water for offices, meetings, conferences, and corporate events.",
      },
      {
        number: "05",
        title: "Event & Occasion Branding",
        description:
          "Personalized water bottles for weddings, parties, exhibitions, seminars, and special occasions.",
      },
      {
        number: "06",
        title: "Custom Label Design",
        description:
          "Customized labels featuring your business name, logo, brand colors, and other required information.",
      },
    ],
    reasons: [
      {
        title: "Your Own Brand Identity",
        description: "Present your business name and logo on every customized water bottle.",
      },
      {
        title: "Professional Presentation",
        description: "Give your customers a more professional and memorable experience.",
      },
      {
        title: "Customized Label Design",
        description: "Create a label that reflects your business identity, style, and brand colors.",
      },
      {
        title: "Business Promotion",
        description:
          "Turn everyday drinking water bottles into an additional branding opportunity.",
      },
      {
        title: "Multiple Business Solutions",
        description:
          "Customized water bottle solutions for restaurants, hotels, cafés, offices, and events.",
      },
      {
        title: "Customer-Focused Service",
        description:
          "We focus on understanding each client's requirements and providing customized solutions accordingly.",
      },
    ],
    orderSteps: [
      {
        number: "01",
        title: "Contact Us",
        description: "Get in touch with Niagara Custom Water and tell us about your requirements.",
      },
      {
        number: "02",
        title: "Share Your Brand Details",
        description: "Send us your business name, logo, preferred colors, and design ideas.",
      },
      {
        number: "03",
        title: "Choose Your Quantity",
        description:
          "Discuss your required bottle quantity and available product options with our team.",
      },
      {
        number: "04",
        title: "Design Approval",
        description: "Review your customized bottle label design and approve the final version.",
      },
      {
        number: "05",
        title: "Order Confirmation",
        description:
          "Confirm your order after discussing the pricing, production timeline, and delivery arrangements.",
      },
      {
        number: "06",
        title: "Delivery",
        description:
          "Your customized bottled water order will be prepared and delivered according to the agreed arrangements.",
      },
    ],
    galleryImages: [
      {
        src: "/pictures/1.jpeg",
        alt: "Custom branded water bottle presentation, close-up view",
        title: "The Bottle, Reimagined",
        caption: "A close look at how a bottle becomes part of your brand.",
        width: 1247,
        height: 1261,
      },
      {
        src: "/pictures/2.jpeg",
        alt: "Branded drinking water bottle design showcase",
        title: "Your Label, Your Identity",
        caption: "Your business name, logo and colors — made visible on every bottle.",
        width: 854,
        height: 1281,
      },
      {
        src: "/pictures/3.jpeg",
        alt: "Customized water bottle label mockup",
        title: "Designed Around You",
        caption: "Label concepts shaped around each client's own brand identity.",
        width: 1024,
        height: 1536,
      },
      {
        src: "/pictures/4.jpeg",
        alt: "Personalized bottled water product photograph",
        title: "Made for Hospitality",
        caption: "A professional detail for restaurants, hotels and cafés.",
        width: 854,
        height: 1281,
      },
      {
        src: "/pictures/5.jpeg",
        alt: "Bottled water branding preview",
        title: "Cool, Clean, Consistent",
        caption: "Mountain-cold presentation with a label that speaks for your business.",
        width: 788,
        height: 1278,
      },
      {
        src: "/pictures/6.jpeg",
        alt: "Custom water bottle branding concept",
        title: "For Every Occasion",
        caption: "From corporate meetings to special events, every bottle can carry your mark.",
        width: 854,
        height: 1281,
      },
      {
        src: "/pictures/7.jpeg",
        alt: "Chilled customized water bottle photograph",
        title: "Chilled to Impress",
        caption: "The cold, crisp feeling that makes a branded bottle memorable.",
        width: 854,
        height: 1281,
      },
      {
        src: "/pictures/8.jpeg",
        alt: "Custom water bottle brand showcase detail",
        title: "Your Brand. Your Bottle.",
        caption: "A simple idea that turns everyday water into a branding experience.",
        width: 457,
        height: 1125,
      },
    ],
    clientReviews: [],
    clientStories: [
      {
        id: "NCW-001",
        image: "/client/1.png",
        client: "Dining Partner",
        sector: "Restaurant",
        project: "Table-ready branded water",
        label: "Logo with warm accent",
        feedback: "The bottles made our table setup feel instantly more premium.",
        detail:
          "A clean restaurant label that keeps the brand visible from the first welcome to the last course.",
      },
      {
        id: "NCW-002",
        image: "/client/2.png",
        client: "Hospitality Partner",
        sector: "Hotel & Resort",
        project: "In-room welcome water",
        label: "Minimal gold detail",
        feedback: "The design matches our rooms and service perfectly.",
        detail: "A refined bottle presentation for guest rooms, front desks and welcome amenities.",
      },
      {
        id: "NCW-003",
        image: "/client/3.png",
        client: "Café Partner",
        sector: "Café & Beverage",
        project: "Counter-side branded bottles",
        label: "Bold logo placement",
        feedback: "Guests notice the label before they even open the bottle.",
        detail: "A compact, high-contrast label built for busy counters and takeaway service.",
      },
      {
        id: "NCW-004",
        image: "/client/4.png",
        client: "Corporate Partner",
        sector: "Corporate",
        project: "Meeting room water",
        label: "Company colours",
        feedback: "Our meeting rooms finally feel consistently branded.",
        detail:
          "A practical corporate bottle that turns everyday meetings into a polished brand touchpoint.",
      },
      {
        id: "NCW-005",
        image: "/client/5.png",
        client: "Event Partner",
        sector: "Event & Occasion",
        project: "Celebration water bottles",
        label: "Occasion-inspired artwork",
        feedback: "The custom labels made the whole day feel personal.",
        detail:
          "A memorable favour bottle designed around the event theme and the host's own identity.",
      },
      {
        id: "NCW-006",
        image: "/client/6.png",
        client: "Boutique Stay",
        sector: "Hospitality",
        project: "Boutique guest amenity",
        label: "Soft neutral palette",
        feedback: "Clean, elegant and exactly on brand.",
        detail: "A calm label treatment that complements boutique interiors without competing with them.",
      },
      {
        id: "NCW-007",
        image: "/client/7.png",
        client: "Restaurant Group",
        sector: "Restaurant",
        project: "Multi-location water branding",
        label: "Consistent group identity",
        feedback: "Every detail looked considered and professional.",
        detail: "One unified bottle design rolled out across multiple dining locations.",
      },
      {
        id: "NCW-008",
        image: "/client/8.png",
        client: "Office Partner",
        sector: "Corporate",
        project: "Client meeting presentation",
        label: "Sharp typography",
        feedback: "A simple upgrade that clients actually remember.",
        detail:
          "An understated bottle that adds quiet confidence to reception areas and client meetings.",
      },
      {
        id: "NCW-009",
        image: "/client/9.png",
        client: "Exhibition Team",
        sector: "Event",
        project: "Booth and conference water",
        label: "High-visibility brand mark",
        feedback: "Our booth felt complete with branded water on the table.",
        detail:
          "A display-friendly bottle that keeps the brand present throughout busy exhibition days.",
      },
      {
        id: "NCW-010",
        image: "/client/10.png",
        client: "Café Chain",
        sector: "Café & Beverage",
        project: "Takeaway bottle range",
        label: "Warm café identity",
        feedback: "The bottles fit our counter and our identity.",
        detail:
          "A repeatable label format that works across a growing café counter and takeaway range.",
      },
      {
        id: "NCW-011",
        image: "/client/12.png",
        client: "Business Partner",
        sector: "Corporate",
        project: "Client gifting water",
        label: "Logo-led layout",
        feedback: "Clear communication and a great final look.",
        detail: "A gifting-ready bottle built around a straightforward logo and colour brief.",
      },
      {
        id: "NCW-012",
        image: "/client/13.png",
        client: "Resort Partner",
        sector: "Hospitality",
        project: "Welcome drink presentation",
        label: "Resort signature style",
        feedback: "The label quality made a strong first impression.",
        detail: "A polished welcome bottle that carries the resort identity from check-in to the room.",
      },
      {
        id: "NCW-013",
        image: "/client/14.png",
        client: "Occasion Partner",
        sector: "Event & Occasion",
        project: "Personal occasion bottles",
        label: "Personalised message",
        feedback: "A small detail that made a big difference.",
        detail:
          "A personalised bottle label created to make the occasion feel thoughtful and complete.",
      },
    ],
  },

  home: {
    hero: {
      kicker: "Premium custom bottled water · Bangladesh",
      titleLines: ["Your Brand.", "Your Bottle.", "Your Identity."],
      lead:
        "Turn an everyday bottle of water into a memorable brand experience. Niagara Custom Water creates personalized drinking water bottles with your logo, name, colors and design.",
      primaryCta: "Start your order",
      secondaryCta: "Discover Niagara",
      points: [
        { icon: "◈", label: "Your logo, your colors" },
        { icon: "✦", label: "Made for every business" },
        { icon: "❄", label: "Crisp, cold presentation" },
      ],
      stats: [
        { value: "6", label: "Business sectors served" },
        { value: "100%", label: "Custom label focus" },
        { value: "1", label: "Bottle, endless identity" },
      ],
      visualAria: "Custom branded client bottles",
      realClientLabels: "REAL CLIENT LABELS",
      madeForYourBrand: "Made for your brand",
      mountainCold: "Mountain cold",
      startingFrom: "Starting from",
      customQuote: "Custom quote",
      scrollToExplore: "Scroll to explore",
    },
    intro: {
      eyebrow: "Why businesses choose Niagara",
      title: {
        before: "A bottle is no longer just water.",
        accent: " It is a brand touchpoint.",
      },
      description:
        "Niagara Custom Water helps restaurants, hotels, cafés, offices, and event teams put their own identity on every bottle. From clean white-label looks to bold full-color designs, your bottle can feel as professional as the rest of your brand.",
      points: [
        {
          title: "Designed around you",
          description: "Share your logo, colors, and idea. We shape the label to fit your business.",
        },
        {
          title: "Clear from start to finish",
          description:
            "Simple steps, practical guidance, and a smooth path from concept to delivery.",
        },
        {
          title: "Great for every occasion",
          description: "Perfect for tables, rooms, meetings, celebrations, and brand-forward events.",
        },
      ],
      imageAlts: {
        main: "Custom water bottle with branded label",
        label: "Sample custom label artwork",
        mockup: "Bottle mockup preview",
      },
    },
    source: {
      eyebrow: "Behind every bottle",
      title: { before: "The source is part of", accent: " the story." },
      description:
        "A label can make water look like yours. The feeling behind it makes people remember it.",
      notes: [
        {
          number: "01",
          title: "A natural starting point",
          text: "Every bottle begins with water, and the place it comes from is part of the impression you make.",
        },
        {
          number: "02",
          title: "A refreshing detail",
          text: "Cold, clear water with your label turns a simple gesture into a memorable brand moment.",
        },
        {
          number: "03",
          title: "Made for your table",
          text: "From meeting rooms to wedding receptions, the bottle feels right at home wherever you serve it.",
        },
      ],
      videoLabel: "Niagara waterfall flowing in motion",
      badge: "❄ The Niagara flow",
      cta: "Learn about Niagara",
    },
    services: {
      eyebrow: "What we do",
      title: { before: "Branding water for", accent: " every table." },
      description:
        "One simple idea, adapted to the way different businesses serve their customers.",
      sideNote: "Custom bottle labels for modern businesses across Bangladesh.",
      allServices: "All services",
      visual: {
        imageAlt: "Custom water bottle label design showcase",
        badge: "Custom label design",
        copy: "Your logo. Your colors. Your story — on every single bottle.",
      },
      overview: {
        eyebrow: "What we do",
        title: {
          before: "Make every bottle a part of",
          accent: " your brand.",
        },
        description:
          "From restaurants and hotels to corporate offices and special occasions, we create bottled water that speaks for your business.",
      },
    },
    valueBand: [
      {
        title: "Your Own Brand Identity",
        description: "Your logo, business name, colors and design on every bottle.",
      },
      {
        title: "Built for Every Business",
        description: "Restaurants, hotels, cafés, offices, corporate events and occasions.",
      },
      {
        title: "Customer-Focused Service",
        description: "Solutions shaped around each client's own requirements.",
      },
    ],
    orderProcess: {
      eyebrow: "How to order",
      title: {
        before: "Getting your own customized bottles is",
        accent: " simple.",
      },
      description: "Six clear steps from your first message to delivery at your door.",
    },
    products: {
      eyebrow: "Product range",
      title: { before: "Bottles that match", accent: " your brand mood." },
      description:
        "From everyday dining to high-profile events, we design bottle labels that feel intentional and premium.",
      items: [
        {
          title: "Clear Bottle Look",
          note: "Clean, minimal branding that fits any table setting.",
          image: "/pictures/1.jpeg",
          accent: "blue",
        },
        {
          title: "Label-Focused Design",
          note: "Showcase your logo, colors and business message with clarity.",
          image: "/pictures/3.jpeg",
          accent: "gold",
        },
        {
          title: "Event-Ready Bottles",
          note: "Great for weddings, launches, corporate events and celebrations.",
          image: "/pictures/7.jpeg",
          accent: "mint",
        },
      ],
      chip: "Custom label ready",
    },
    process: {
      eyebrow: "How it works",
      title: { before: "A simple process,", accent: " a polished result." },
      description:
        "Getting your own customized bottles is easy. Share your brand details, approve the design, and we take care of the rest.",
      badgeValue: "6 steps",
      badgeLabel: "From idea to delivery",
      imageAlt: "Water production and bottling reference image",
    },
    quality: {
      eyebrow: "Quality and presentation",
      title: { before: "Every bottle should feel", accent: " ready for your brand." },
      description:
        "From the first glance to the final table setup, your water bottle should support the impression your business wants to make.",
      points: [
        "A clean, professional look for everyday service",
        "Label designs shaped around your brand identity",
        "A memorable detail customers notice and remember",
        "A simple way to make your business feel more polished",
      ],
      imageAlts: {
        main: "Custom branded bottle close-up",
        small: "Purification and production style visual",
      },
    },
    sectors: {
      eyebrow: "Who it is for",
      title: { before: "Built for businesses that care about", accent: " details." },
      description:
        "Niagara Custom Water works with teams that want every customer touchpoint to feel intentional.",
      items: [
        { title: "Restaurants", image: "/pictures/reference/project-hotel.png" },
        { title: "Hotels & Cafés", image: "/pictures/reference/project-corporate.png" },
        { title: "Corporate Offices", image: "/pictures/reference/project-event.png" },
        { title: "Weddings & Events", image: "/pictures/reference/project-exhibition.png" },
      ],
      note: "Custom bottle branding that fits your space, service, and story.",
    },
    why: {
      eyebrow: "Why Niagara",
      title: { before: "Small bottle.", accent: " Serious branding." },
      description:
        "A simple, practical way to make your business look more considered at every customer touchpoint.",
    },
    gallery: {
      eyebrow: "From the gallery",
      title: { before: "A closer look at", accent: " the details." },
      viewAll: "View full gallery",
    },
    reviews: {
      eyebrow: "Client reviews",
      title: { before: "Trusted by businesses,", accent: " in their own words." },
      description:
        "Real feedback screenshots shared by our clients after receiving their custom branded bottles.",
      previous: "Previous review",
      next: "Next review",
      carouselAria: "Client review screenshots",
      screenshotAlt: "Client review screenshot",
    },
    faq: {
      eyebrow: "Quick answers",
      title: { before: "Questions,", accent: " answered simply." },
      description:
        "If you are planning your first custom bottle order, here are the basics most clients ask before getting started.",
      items: [
        {
          question: "Can I use my own logo and colors?",
          answer:
            "Yes. We build the label around your logo, brand colors, business name, and the details you want on the bottle.",
        },
        {
          question: "Who is this service for?",
          answer:
            "Restaurants, hotels, cafés, offices, event organizers, corporate teams, and anyone who wants branded bottles.",
        },
        {
          question: "How do I start an order?",
          answer:
            "Contact us, share your brand details, choose your quantity, approve the design, then confirm the final order details.",
        },
        {
          question: "Can these be used for events?",
          answer:
            "Absolutely. They work well for weddings, parties, exhibitions, seminars, corporate gatherings, and special occasions.",
        },
      ],
    },
    cta: {
      eyebrow: "Ready when you are",
      title: {
        before: "Start Your Custom Branding Journey",
        accent: " Today!",
      },
      description:
        "Tell us about your business, share your brand details and let's design a bottle your customers will remember.",
      contact: "Contact us",
      orCall: "Or call",
    },
    clientShowcase: {
      viewAll: "View all clients",
      viewAllAria: "View all client bottle stories",
      chooseStory: "Choose a client story",
      showStory: "Show client story",
      bottleAlt: "Custom labelled bottle for",
    },
    clients: {
      eyebrow: "Our clients",
      title: { before: "Real brands.", accent: " Real bottles." },
      description:
        "A closer look at the labels we have created for restaurants, hotels, cafés, offices and special occasions.",
      sideNote: "Select any bottle to open the full client story, project details and feedback.",
      openDetails: "Open details for",
      cardAlt: "Custom labelled water bottle for",
      closeStory: "Close client story",
      storyLabel: "Client story",
      labels: {
        reference: "Reference",
        sector: "Sector",
        project: "Project",
        labelStyle: "Label style",
      },
      previous: "← Previous",
      next: "Next story →",
      order: "Start your own bottle",
    },
  },

  about: {
    hero: {
      eyebrow: "Who we are",
      title: "About Niagara Custom Water",
      description:
        "Niagara Custom Water is a customized bottled drinking water branding and supply business based in Bangladesh. Our main goal is to help businesses create their own identity through personalized drinking water bottles.",
      imageAlt: "Chilled customized water bottle showcase",
      pointOfView: "Our point of view",
      titleBlock: "Branding is not limited to signboards, menus, packaging or advertisements.",
      paragraphs: [
        "Even a simple bottle of drinking water can become a powerful representation of a business. That's why we provide customized water bottle solutions where businesses can showcase their own logo, brand name, colors, and personalized label designs.",
        "We aim to make customized bottled water accessible to restaurants, hotels, cafés, offices, corporate organizations, and event organizers.",
      ],
    },
    philosophy: {
      imageAlt: "Custom branded water bottle showing a personalized label",
      imageCaption: "Every bottle has the potential to represent a brand.",
      eyebrow: "Our philosophy",
      quote:
        "At Niagara Custom Water, we believe every bottle has the potential to represent a brand.",
      footer: "Your Bottle, Your Brand.",
    },
    missionVision: {
      eyebrow: "What drives us",
      title: { before: "Our", accent: " Mission & Vision" },
      mission: {
        label: "01 / Mission",
        title: "Strengthening brand identity, one bottle at a time.",
        description:
          "Our mission is to help businesses strengthen their brand identity through customized bottled drinking water solutions. We aim to:",
        points: [
          "Make personalized bottled water branding accessible to businesses.",
          "Help restaurants and hotels create a professional customer experience.",
          "Provide customized label designs that reflect each client's brand identity.",
          "Build long-term relationships through reliable service and customer satisfaction.",
          "Make every bottle a meaningful part of our clients’ branding journey.",
        ],
      },
      vision: {
        label: "02 / Vision",
        title: "A trusted name in customized water branding.",
        paragraphs: [
          "Our vision is to become a trusted name in Bangladesh's customized bottled water branding industry.",
          "We want to build a business where every restaurant, café, hotel, and organization can have drinking water bottles representing its own brand.",
          "We aspire to expand our customized water bottle solutions across Bangladesh and create new opportunities for businesses to promote their identity in a unique and professional way.",
        ],
      },
    },
    services: {
      eyebrow: "Our services",
      title: { before: "One idea,", accent: " many business settings." },
      description:
        "At Niagara Custom Water, we provide customized bottled water branding solutions for different types of businesses and organizations.",
      sideNote: "Tell us your setting and we will shape the label around it.",
    },
    why: {
      eyebrow: "Why choose us",
      title: { before: "Built around", accent: " your business." },
      cta: "Start your custom branding journey today!",
    },
  },

  contact: {
    hero: {
      eyebrow: "Get in touch",
      title: "Let's put your brand on every bottle.",
      description:
        "Get in touch with Niagara Custom Water and tell us about your requirements. Share your business name, logo, preferred colors and design ideas — we'll take it from there.",
    },
    details: {
      businessContact: {
        title: "Business Contact",
        description: "Call us to discuss your branding requirements.",
        link: "Call now",
      },
      whatsapp: {
        title: "WhatsApp & Direct Orders",
        description: "Contact us for customized orders and business inquiries.",
        link: "Open WhatsApp",
      },
      address: {
        title: "Business Address",
        description: "Find us at:",
      },
      note: "Facebook | WhatsApp | Website Contact Form",
    },
    form: {
      eyebrow: "Request a quote",
      title: { before: "Tell us what your", accent: " brand needs." },
      description:
        "We use your details to prepare a customized water bottle proposal. Your information stays in your browser until you choose to send it.",
      fields: [
        { name: "name", label: "Your name", type: "text", required: true },
        { name: "business", label: "Business name", type: "text", required: true },
        { name: "email", label: "Email address", type: "email", required: true },
        { name: "phone", label: "Phone / WhatsApp", type: "tel" },
      ],
      requirementsLabel: "Your requirements",
      requirementsPlaceholder:
        "Tell us about your business, preferred label design, estimated quantity and delivery timeline.",
      submit: "Prepare my inquiry",
      readyTitle: "Your inquiry is ready,",
      readyDescription:
        "Continue on WhatsApp to send your request directly to our team. You can also call us on",
      continue: "Continue on WhatsApp",
      edit: "Edit details",
      messagePrefix:
        "Hello Niagara Custom Water, I would like to request a custom water bottle quote.",
      labels: {
        name: "Name",
        business: "Business",
        email: "Email",
        phone: "Phone",
        requirements: "Requirements",
        notProvided: "Not provided",
      },
    },
  },

  gallery: {
    hero: {
      eyebrow: "Our work",
      title: "Gallery",
      description:
        "A closer look at how customized water bottles can carry your brand — from label ideas to the finished, chilled bottle on the table.",
    },
    note: "Custom labels, your logo and your brand colors — every bottle is an opportunity to be remembered.",
    openImage: "Open image",
    closeImage: "Close image",
    previousImage: "Previous image",
    nextImage: "Next image",
  },

  privacy: {
    hero: {
      eyebrow: "Legal",
      title: "Privacy Policy",
      description:
        "This policy explains what information Niagara Custom Water collects when you get in touch, how we use it, and the choices available to you.",
    },
    sections: [
      {
        title: "Introduction",
        paragraphs: [
          `Niagara Custom Water ("we", "us", "our") provides customized branded drinking water bottles and label design services from Dhaka, Bangladesh. This Privacy Policy applies to information you share with us through this website, by phone, or through WhatsApp.`,
          "Last updated: 22 November 2026.",
        ],
      },
      {
        title: "Information We Collect",
        paragraphs: [
          "When you use our contact form, we collect the details you choose to provide: your name, business name, email address, phone number and the requirements you describe in the message field.",
          "We do not collect payment card details through this website.",
        ],
        points: [
          "Contact and business details you submit in the inquiry form.",
          "Messages you send us by phone, WhatsApp or other direct channels.",
          "Basic technical information needed to serve the website securely.",
        ],
      },
      {
        title: "How We Use Your Information",
        paragraphs: [
          "We use your information to respond to your inquiry, prepare a customized bottle proposal, discuss label design and quantities, agree pricing and delivery arrangements, and keep a record of our business correspondence.",
          "We do not use your details for automated decision-making or advertising.",
        ],
      },
      {
        title: "Sharing and Disclosure",
        paragraphs: [
          "We do not sell or rent your information. We share it only when needed to deliver our service, for example with team members handling your order, or when required by applicable law.",
          "If you choose to continue your inquiry through WhatsApp, your message is handled by that service under its own privacy terms.",
        ],
      },
      {
        title: "Data Security",
        paragraphs: [
          "We take reasonable administrative and technical steps to protect the information you share with us. No method of transmission over the internet is completely secure, so please avoid sending sensitive information that is not needed for your inquiry.",
        ],
      },
      {
        title: "Cookies and Preferences",
        paragraphs: [
          "This website does not use advertising or tracking cookies. Your language choice is saved in your browser so we can remember it on your next visit, and your snow animation preference is kept in memory for the duration of your visit. Neither is shared with third parties.",
        ],
      },
      {
        title: "Your Choices",
        paragraphs: [
          "You may ask us to access, correct or delete the contact information you have shared with us. You can also choose not to provide certain details, although this may limit our ability to prepare an accurate quote.",
        ],
      },
      {
        title: "Contact Us",
        paragraphs: [
          `For privacy-related questions, contact Niagara Custom Water at ${site.address} or call ${site.phone}.`,
        ],
      },
      {
        title: "Changes to This Policy",
        paragraphs: [
          "We may update this policy to reflect changes in our services or practices. The updated version will be posted on this page with a revised date.",
        ],
      },
    ],
  },

  footer: {
    description:
      "Customized branded drinking water for restaurants, hotels, cafés, offices and events across Bangladesh.",
    explore: "Explore",
    businessContact: "Business Contact",
    whatsappDirectOrders: "WhatsApp & Direct Orders",
    copyright: `© 2026 ${site.name}. All rights reserved.`,
    madeBy: "Made by",
  },

  prompt: {
    eyebrow: "Choose your language",
    title: "How would you like to browse?",
    description: "Select your preferred language. You can change it anytime from the header.",
    english: "English",
    bangla: "বাংলা",
    englishNote: "Continue in English",
    banglaNote: "বাংলায় দেখুন",
    close: "Close",
  },
};
