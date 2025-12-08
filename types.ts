export interface Doctor {
  id: string;
  name: string;
  role: string;
  specialty: string;
  bio: string;
  image: string;
  isGermanSpeaker?: boolean;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  detailedPoints: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  quote: string;
  rating: number;
}

export interface Review {
    id: string;
    name: string;
    rating: number;
    comment: string;
    date: string;
}

export enum Language {
  ENGLISH = 'EN',
  ARABIC = 'AR',
  GERMAN = 'DE'
}

export interface TranslationResource {
  nav: {
    home: string;
    team: string;
    services: string;
    contact: string;
    bookNow: string;
    gallery: string;
    privacy: string;
  };
  home: {
    heroTitle: string;
    heroSubtitle: string;
    heroGoal: string;
    welcomeTitle: string;
    welcomeText: string;
    bookBtn: string;
    servicesBtn: string;
    uniqueTitle: string;
    uniqueText: string;
    visionTitle: string;
    visionPoints: Array<{ title: string; desc: string }>;
    servicesTitle: string;
    servicesSubtitle: string;
    readMore: string;
    quotesTitle: string;
    patientStories: string;
    recentReviews: string;
    writeReview: string;
    reviewOnGoogle: string;
    cancel: string;
    submitReview: string;
    weAccept: string;
  };
  team: {
    title: string;
    subtitle: string;
    speaksGerman: string;
    doctors: Doctor[];
  };
  servicesPage: {
    title: string;
    subtitle: string;
    desc: string;
    keyProcedures: string;
    bookConsultation: string;
    items: Service[];
  };
  contact: {
    title: string;
    subtitle: string;
    getInTouch: string;
    ourLocation: string;
    phoneNumbers: string;
    emailAddress: string;
    workingHours: string;
    open247: string;
    requestAppointment: string;
    form: {
      firstName: string;
      lastName: string;
      phone: string;
      service: string;
      date: string;
      message: string;
      submit: string;
    }
  };
  gallery: {
    title: string;
    subtitle: string;
    ctaTitle: string;
    ctaText: string;
    ctaBtn: string;
    categories: Record<string, string>;
  };
  footer: {
    about: string;
    treatments: string;
    clinic: string;
    contact: string;
    rights: string;
    designed: string;
  }
}