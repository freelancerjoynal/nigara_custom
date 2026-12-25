export type Locale = "en" | "bn";

export type NavItem = { href: string; label: string };

export type TextItem = { number: string; title: string; description: string };

export type ImageTextItem = {
  src: string;
  alt: string;
  title: string;
  caption: string;
  width: number;
  height: number;
};

export type ClientStoryItem = {
  id: string;
  image: string;
  client: string;
  sector: string;
  project: string;
  label: string;
  feedback: string;
  detail: string;
};

export type ClientReviewItem = {
  id: string;
  image: string;
  alt: string;
};

export type TitleParts = {
  before: string;
  accent: string;
  after?: string;
};

export type SectionCopy = {
  eyebrow: string;
  title: TitleParts;
  description?: string;
};

export type FaqItem = { question: string; answer: string };

export type InquiryFieldName = "name" | "business" | "email" | "phone";

export type PolicySection = {
  title: string;
  paragraphs: string[];
  points?: string[];
};

export type Content = {
  locale: Locale;
  name: string;
  shortName: string;
  htmlLang: string;
  ogLocale: string;

  site: {
    name: string;
    shortName: string;
    tagline: string;
    phone: string;
    phoneInternational: string;
    whatsapp: string;
    address: string;
    url: string;
  };

  whatsapp: {
    quoteUrl: string;
    chatUrl: string;
    quoteMessage: string;
    chatMessage: string;
  };

  navigation: NavItem[];

  common: {
    skipToContent: string;
    primaryNavigation: string;
    mobileNavigation: string;
    openMenu: string;
    closeMenu: string;
    getQuote: string;
    getQuoteAria: string;
    needHelp: string;
    chatWithUs: string;
    chatAria: string;
    orChatWithUs: string;
    whatsappDirectOrders: string;
    snowOn: string;
    snowOff: string;
    snowOnTitle: string;
    snowOffTitle: string;
    videoFallback: string;
    scrollToTop: string;
    topLabel: string;
    languageSwitch: string;
    languageLabel: string;
    privacyPolicy: string;
    explore: string;
    businessContact: string;
    allRightsReserved: string;
    madeBy: string;
    close: string;
    previous: string;
    next: string;
    openMenuAria: string;
    home: string;
  };

  meta: {
    defaultTitle: string;
    titleTemplate: string;
    description: string;
    keywords: string[];
    ogTitle: string;
    ogDescription: string;
    twitterTitle: string;
    twitterDescription: string;
    manifestDescription: string;
    contactType: string;
    streetAddress: string;
    addressLocality: string;
  };

  pages: {
    home: { title: string; description: string };
    about: { title: string; description: string };
    contact: { title: string; description: string };
    gallery: { title: string; description: string };
    privacy: { title: string; description: string };
  };

  marquee: {
    aria: string;
    items: string[];
  };

  data: {
    services: TextItem[];
    reasons: { title: string; description: string }[];
    orderSteps: TextItem[];
    galleryImages: ImageTextItem[];
    clientStories: ClientStoryItem[];
    clientReviews: ClientReviewItem[];
  };

  home: {
    hero: {
      kicker: string;
      titleLines: [string, string, string];
      lead: string;
      primaryCta: string;
      secondaryCta: string;
      points: { icon: string; label: string }[];
      stats: { value: string; label: string }[];
      visualAria: string;
      realClientLabels: string;
      madeForYourBrand: string;
      mountainCold: string;
      startingFrom: string;
      customQuote: string;
      scrollToExplore: string;
    };
    intro: SectionCopy & {
      points: { title: string; description: string }[];
      imageAlts: { main: string; label: string; mockup: string };
    };
    source: SectionCopy & {
      notes: { number: string; title: string; text: string }[];
      videoLabel: string;
      badge: string;
      cta: string;
    };
    services: SectionCopy & {
      sideNote: string;
      allServices: string;
      visual: { imageAlt: string; badge: string; copy: string };
      overview: SectionCopy;
    };
    valueBand: { title: string; description: string }[];
    orderProcess: SectionCopy;
    products: SectionCopy & {
      items: { title: string; note: string; image: string; accent: string }[];
      chip: string;
    };
    process: SectionCopy & {
      badgeValue: string;
      badgeLabel: string;
      imageAlt: string;
    };
    quality: SectionCopy & {
      points: string[];
      imageAlts: { main: string; small: string };
    };
    sectors: SectionCopy & {
      items: { title: string; image: string; slug?: string; excerpt?: string; body?: string }[];
      note: string;
    };
    why: SectionCopy;
    gallery: SectionCopy & { viewAll: string };
    reviews: SectionCopy & {
      previous: string;
      next: string;
      carouselAria: string;
      screenshotAlt: string;
    };
    faq: SectionCopy & { items: FaqItem[] };
    cta: {
      eyebrow: string;
      title: TitleParts;
      description: string;
      contact: string;
      orCall: string;
    };
    clientShowcase: {
      viewAll: string;
      viewAllAria: string;
      chooseStory: string;
      showStory: string;
      bottleAlt: string;
    };
    clients: {
      eyebrow: string;
      title: TitleParts;
      description: string;
      sideNote: string;
      openDetails: string;
      cardAlt: string;
      closeStory: string;
      storyLabel: string;
      labels: { reference: string; sector: string; project: string; labelStyle: string };
      previous: string;
      next: string;
      order: string;
    };
  };

  about: {
    hero: {
      eyebrow: string;
      title: string;
      description: string;
      imageAlt: string;
      pointOfView: string;
      titleBlock: string;
      paragraphs: string[];
    };
    philosophy: {
      imageAlt: string;
      imageCaption: string;
      eyebrow: string;
      quote: string;
      footer: string;
    };
    missionVision: SectionCopy & {
      mission: {
        label: string;
        title: string;
        description: string;
        points: string[];
      };
      vision: {
        label: string;
        title: string;
        paragraphs: string[];
      };
    };
    services: SectionCopy & { sideNote: string };
    why: SectionCopy & { cta: string };
  };

  contact: {
    hero: { eyebrow: string; title: string; description: string };
    details: {
      businessContact: { title: string; description: string; link: string };
      whatsapp: { title: string; description: string; link: string };
      address: { title: string; description: string };
      note: string;
    };
    form: {
      eyebrow: string;
      title: TitleParts;
      description: string;
      fields: { name: InquiryFieldName; label: string; type: string; required?: boolean }[];
      requirementsLabel: string;
      requirementsPlaceholder: string;
      submit: string;
      readyTitle: string;
      readyDescription: string;
      continue: string;
      edit: string;
      messagePrefix: string;
      labels: {
        name: string;
        business: string;
        email: string;
        phone: string;
        requirements: string;
        notProvided: string;
      };
    };
  };

  gallery: {
    hero: { eyebrow: string; title: string; description: string };
    note: string;
    openImage: string;
    closeImage: string;
    previousImage: string;
    nextImage: string;
  };

  privacy: {
    hero: { eyebrow: string; title: string; description: string };
    sections: PolicySection[];
  };

  footer: {
    description: string;
    explore: string;
    businessContact: string;
    whatsappDirectOrders: string;
    copyright: string;
    madeBy: string;
  };

  prompt: {
    eyebrow: string;
    title: string;
    description: string;
    english: string;
    bangla: string;
    englishNote: string;
    banglaNote: string;
    close: string;
  };
};
