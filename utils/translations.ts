import { Language, TranslationResource } from '../types';
import { DOCTORS, SERVICES, CONTACT_INFO, HOME_CONTENT } from '../constants';

const english: TranslationResource = {
  nav: {
    home: 'Home',
    team: 'Our Team',
    services: 'Services',
    contact: 'Contact',
    bookNow: 'Book Now',
    gallery: 'Gallery',
    privacy: 'Privacy Policy'
  },
  home: {
    heroTitle: 'Where smiles come to life in Dubai',
    heroSubtitle: 'Your attractive smile is our key to your successful life.',
    heroGoal: '"Our goal is To provide every patient a dental experience that matches their expectations while building a relationship based on trust & exceptional customer service."',
    welcomeTitle: 'Welcome to Royal Crown Dental Clinic',
    welcomeText: HOME_CONTENT.welcome,
    bookBtn: 'Book Appointment',
    servicesBtn: 'Our Services',
    uniqueTitle: 'What makes us unique?',
    uniqueText: HOME_CONTENT.unique,
    visionTitle: 'Our Vision',
    visionPoints: HOME_CONTENT.vision.points,
    servicesTitle: 'Our Dental Services',
    servicesSubtitle: 'Comprehensive care for your perfect smile.',
    readMore: 'Read More',
    quotesTitle: 'What has been said about the beautiful smile',
    patientStories: 'Patient Stories',
    recentReviews: 'Recent Reviews',
    writeReview: 'Write a Review',
    reviewOnGoogle: 'Review on Google (Recommended)',
    cancel: 'Cancel',
    submitReview: 'Submit Review',
    weAccept: 'We Accept'
  },
  team: {
    title: 'Meet Our Doctors',
    subtitle: 'Dedicated experts committed to your perfect smile.',
    speaksGerman: 'Speaks German',
    doctors: DOCTORS
  },
  servicesPage: {
    title: 'World-Class Treatments',
    subtitle: 'Comprehensive Care',
    desc: 'From routine check-ups to complex full-mouth rehabilitation, we use the latest technology to ensure your comfort and safety.',
    keyProcedures: 'Key Procedures',
    bookConsultation: 'Book Consultation',
    items: SERVICES
  },
  contact: {
    title: 'Contact Us',
    subtitle: 'We are here for you 24/7. Visit us or book online.',
    getInTouch: 'Get in Touch',
    ourLocation: 'Our Location',
    phoneNumbers: 'Phone Numbers',
    emailAddress: 'Email Address',
    workingHours: 'Working Hours',
    open247: 'Open 24 Hours / 7 Days a week',
    requestAppointment: 'Request Appointment',
    form: {
      firstName: 'First Name',
      lastName: 'Last Name',
      phone: 'Phone Number',
      service: 'Select Service',
      date: 'Date',
      message: 'Message (Optional)',
      submit: 'SUBMIT REQUEST'
    }
  },
  gallery: {
    title: 'Smile Gallery',
    subtitle: 'Real results from our real patients. Let us take you beyond your expectations.',
    ctaTitle: 'Ready for your transformation?',
    ctaText: 'See life from a new perspective. Contact our team to book your appointment.',
    ctaBtn: 'Book Your Appointment',
    categories: {
        'Orthodontics': 'Orthodontics',
        'Lumineers': 'Lumineers',
        'Implants': 'Implants',
        'Aligners': 'Aligners',
        'Filling': 'Filling'
    }
  },
  footer: {
    about: 'Where smiles come to life in Dubai. Providing exceptional dental care with a commitment to perfection and integrity, 24/7.',
    treatments: 'Treatments',
    clinic: 'Clinic',
    contact: 'Get in Touch',
    rights: 'Royal Crown Dental Clinic. All rights reserved.',
    designed: 'Designed with excellence in Dubai.'
  }
};

const arabic: TranslationResource = {
    nav: {
      home: 'الرئيسية',
      team: 'فريقنا',
      services: 'خدماتنا',
      contact: 'اتصل بنا',
      bookNow: 'احجز الآن',
      gallery: 'المعرض',
      privacy: 'سياسة الخصوصية'
    },
    home: {
      heroTitle: 'حيث تبتسم الحياة في دبي',
      heroSubtitle: 'ابتسامتك الجذابة هي مفتاحك لحياة ناجحة.',
      heroGoal: '"هدفنا هو تزويد كل مريض بتجربة علاج أسنان تفوق توقعاته مع بناء علاقة قائمة على الثقة وخدمة العملاء الاستثنائية."',
      welcomeTitle: 'مرحبًا بكم في عيادة رويال كراون للأسنان',
      welcomeText: 'مرحبًا بكم في عيادة رويال كراون للأسنان، حيث تنبض الابتسامات بالحياة في دبي. فريقنا المكون من 7 متخصصين متواجد هنا على مدار 24 ساعة لتقديم أفضل رعاية للأسنان، من الفحوصات الروتينية إلى التجميل.',
      bookBtn: 'احجز موعداً',
      servicesBtn: 'خدماتنا',
      uniqueTitle: 'ما الذي يميزنا؟',
      uniqueText: 'ما يميز عيادتنا هو التزامنا بالرعاية الشخصية. نحن نعطي الأولوية لاحتياجات كل مريض الفريدة، ونقدم خطط علاج مخصصة، وتكنولوجيا متقدمة، وبيئة دافئة ومرحبة.',
      visionTitle: 'رؤيتنا',
      visionPoints: [
          { title: "الالتزام بالكمال", desc: "نؤمن بأن الكمال هو نهج في كل ما نقوم به وليس مجرد هدف." },
          { title: "العمل الجماعي", desc: "نحترم بعضنا البعض شخصياً ومهنياً. نؤمن بأن نجاحنا يعتمد على عملنا الجماعي." },
          { title: "النزاهة", desc: "النزاهة هي أساس كل ما نقوم به ونؤمن بفعل الأشياء الصحيحة." },
          { title: "التواضع", desc: "نحن ممتنون لنجاحنا ولكننا سنظل متواضعين دائماً." }
      ],
      servicesTitle: 'خدماتنا السنية',
      servicesSubtitle: 'رعاية شاملة لابتسامتك المثالية.',
      readMore: 'اقرأ المزيد',
      quotesTitle: 'ماذا قيل عن الابتسامة الجميلة',
      patientStories: 'قصص المرضى',
      recentReviews: 'أحدث المراجعات',
      writeReview: 'اكتب مراجعة',
      reviewOnGoogle: 'مراجعة على Google (موصى به)',
      cancel: 'إلغاء',
      submitReview: 'إرسال المراجعة',
      weAccept: 'نحن نقبل'
    },
    team: {
      title: 'قابل أطباءنا',
      subtitle: 'خبراء متفانون ملتزمون بابتسامتك المثالية.',
      speaksGerman: 'يتحدث الألمانية',
      doctors: DOCTORS.map(d => ({
          ...d,
          role: d.id === 'dr-ramadan' ? 'المؤسس والمدير العام' : (d.id === 'dr-amm-blich' ? 'أخصائي تقويم أسنان' : (d.id === 'dr-hossam' ? 'خبير علاج الجذور' : 'أخصائي أسنان')),
          specialty: d.id === 'dr-ramadan' ? 'زراعة وتجميل الأسنان' : (d.id === 'dr-amm-blich' ? 'تقويم الأسنان (انفيزلاين)' : (d.id === 'dr-hossam' ? 'علاج جذور وترميم' : 'طب وجراحة الليزر')),
          bio: d.id === 'dr-ramadan' ? 'أحد الخبراء في زراعة وتجميل الأسنان في دبي. حصل على دبلوم الزراعة من جامعة إشبيلية. أسس العيادة في 2014.' : 
               d.id === 'dr-amm-blich' ? 'أحد خبراء تقويم الأسنان في الإمارات. ماجستير من جامعة الإسكندرية. متخصص في الإنفزلاين والحالات المعقدة.' :
               d.id === 'dr-hossam' ? 'تخرج من جامعة MSA بمصر. لديه دبلوم تجميل وبرنامج علاج جذور. خبرة في المستشفيات العسكرية والخاصة.' :
               'طبيب أسنان أخصائي بخبرة تزيد عن 13 عاماً. دبلوم ليزر وعضوية ألمانية. يتحدث الألمانية.'
      }))
    },
    servicesPage: {
      title: 'علاجات عالمية المستوى',
      subtitle: 'رعاية شاملة',
      desc: 'من الفحوصات الروتينية إلى إعادة تأهيل الفم بالكامل، نستخدم أحدث التقنيات لضمان راحتك وسلامتك.',
      keyProcedures: 'الإجراءات الرئيسية',
      bookConsultation: 'احجز استشارة',
      items: SERVICES.map(s => ({
          ...s,
          title: s.title === 'Dental Implant' ? 'زراعة الأسنان' : (s.title === 'Orthodontics' ? 'تقويم الأسنان' : (s.title === 'Porcelain Veneers' ? 'قشور البورسلين' : (s.title === 'Root Canal Treatment' ? 'علاج الجذور' : (s.title === 'Laser Dentistry' ? 'طب الأسنان بالليزر' : (s.title === '24/7 Emergency' ? 'طوارئ 24/7' : (s.title === 'Children Dentistry' ? 'طب أسنان الأطفال' : 'طب الأسنان المهدئ')))))),
          description: s.title === 'Dental Implant' ? 'استعادة الابتسامة مع زراعة الأسنان. المعيار الذهبي لتعويض الأسنان.' : (s.title === 'Orthodontics' ? 'تصحيح الابتسامة باستخدام التقويم. عندما تكون أسنانك محاذاة بشكل صحيح، يقل خطر التسوس.' : 'وصف الخدمة متاح عند الطلب للترجمة الكاملة.'),
          detailedPoints: ['إجراءات متقدمة', 'عناية فائقة', 'نتائج دائمة', 'أحدث التقنيات']
      }))
    },
    contact: {
      title: 'اتصل بنا',
      subtitle: 'نحن هنا من أجلك 24/7. قم بزيارتنا أو احجز عبر الإنترنت.',
      getInTouch: 'تواصل معنا',
      ourLocation: 'موقعنا',
      phoneNumbers: 'أرقام الهاتف',
      emailAddress: 'البريد الإلكتروني',
      workingHours: 'ساعات العمل',
      open247: 'مفتوح 24 ساعة / 7 أيام في الأسبوع',
      requestAppointment: 'طلب موعد',
      form: {
        firstName: 'الاسم الأول',
        lastName: 'اسم العائلة',
        phone: 'رقم الهاتف',
        service: 'اختر الخدمة',
        date: 'التاريخ',
        message: 'رسالة (اختياري)',
        submit: 'إرسال الطلب'
      }
    },
    gallery: {
      title: 'معرض الابتسامات',
      subtitle: 'نتائج حقيقية من مرضانا الحقيقيين. دعنا نأخذك إلى ما وراء توقعاتك.',
      ctaTitle: 'هل أنت مستعد للتحول؟',
      ctaText: 'شاهد الحياة من منظور جديد. اتصل بفريقنا لحجز موعدك.',
      ctaBtn: 'احجز موعدك',
      categories: {
        'Orthodontics': 'تقويم الأسنان',
        'Lumineers': 'لومينير',
        'Implants': 'زراعة الأسنان',
        'Aligners': 'التقويم الشفاف',
        'Filling': 'الحشوات'
      }
    },
    footer: {
      about: 'حيث تبتسم الحياة في دبي. تقديم رعاية أسنان استثنائية مع الالتزام بالكمال والنزاهة، 24/7.',
      treatments: 'العلاجات',
      clinic: 'العيادة',
      contact: 'تواصل معنا',
      rights: 'عيادة رويال كراون للأسنان. جميع الحقوق محفوظة.',
      designed: 'صمم بامتياز في دبي.'
    }
  };

const german: TranslationResource = {
    nav: {
      home: 'Startseite',
      team: 'Unser Team',
      services: 'Leistungen',
      contact: 'Kontakt',
      bookNow: 'Termin Buchen',
      gallery: 'Galerie',
      privacy: 'Datenschutz'
    },
    home: {
      heroTitle: 'Wo Lächeln in Dubai zum Leben erwacht',
      heroSubtitle: 'Ihr attraktives Lächeln ist unser Schlüssel zu Ihrem erfolgreichen Leben.',
      heroGoal: '"Unser Ziel ist es, jedem Patienten eine Zahnarzterfahrung zu bieten, die seinen Erwartungen entspricht, und dabei eine Beziehung aufzubauen, die auf Vertrauen und aussergewöhnlichem Kundenservice basiert."',
      welcomeTitle: 'Willkommen bei der Royal Crown Dental Clinic',
      welcomeText: 'Willkommen bei der Royal Crown Dental Clinic, wo Lächeln in Dubai zum Leben erwacht. Unser engagiertes Team von 7 Spezialisten ist rund um die Uhr für Sie da, um erstklassige zahnärztliche Versorgung zu bieten, von Routineuntersuchungen bis hin zu kosmetischen Verwandlungen.',
      bookBtn: 'Termin Vereinbaren',
      servicesBtn: 'Unsere Leistungen',
      uniqueTitle: 'Was uns einzigartig macht?',
      uniqueText: 'Was unsere Zahnklinik auszeichnet, ist unser Engagement für personalisierte Pflege. Wir priorisieren die einzigartigen Bedürfnisse jedes Patienten und bieten massgeschneiderte Behandlungspläne, fortschrittliche Technologie und eine warme, einladende Umgebung.',
      visionTitle: 'Unsere Vision',
      visionPoints: [
          { title: "Engagement für Perfektion", desc: "Wir glauben, dass Perfektion eine Einstellung zu allem ist, was wir tun, und nicht nur ein Ziel." },
          { title: "Teamarbeit", desc: "Wir respektieren einander persönlich und professionell. Wir glauben, dass unser Erfolg von unserer Teamarbeit abhängt." },
          { title: "Integrität", desc: "Integrität ist die Grundlage von allem, was wir tun." },
          { title: "Bescheidenheit", desc: "Wir sind dankbar für unseren Erfolg, werden aber immer bescheiden bleiben." }
      ],
      servicesTitle: 'Unsere Zahnärztlichen Leistungen',
      servicesSubtitle: 'Umfassende Pflege für Ihr perfektes Lächeln.',
      readMore: 'Mehr Lesen',
      quotesTitle: 'Was über das schöne Lächeln gesagt wurde',
      patientStories: 'Patientengeschichten',
      recentReviews: 'Aktuelle Bewertungen',
      writeReview: 'Bewertung schreiben',
      reviewOnGoogle: 'Bewertung auf Google (Empfohlen)',
      cancel: 'Abbrechen',
      submitReview: 'Bewertung absenden',
      weAccept: 'Wir akzeptieren'
    },
    team: {
      title: 'Treffen Sie unsere Ärzte',
      subtitle: 'Engagierte Experten für Ihr perfektes Lächeln.',
      speaksGerman: 'Spricht Deutsch',
      doctors: DOCTORS.map(d => ({
          ...d,
          role: d.id === 'dr-ramadan' ? 'Gründer & Geschäftsführer' : (d.id === 'dr-amm-blich' ? 'Kieferorthopäde' : (d.id === 'dr-hossam' ? 'Experte für Wurzelbehandlung' : 'Fachzahnarzt')),
          specialty: d.id === 'dr-ramadan' ? 'Implantologie & Kosmetische Zahnmedizin' : (d.id === 'dr-amm-blich' ? 'Kieferorthopädie (Invisalign)' : (d.id === 'dr-hossam' ? 'Restaurative Zahnheilkunde' : 'Laserzahnheilkunde')),
          bio: d.id === 'dr-ramadan' ? 'Einer der Experten für Implantologie und kosmetische Zahnmedizin in Dubai. Diplom der Implantologie Universität Sevilla (2006).' : 
               d.id === 'dr-amm-blich' ? 'Einer der Experten Kieferorthopäden in den VAE. Master in Kieferorthopädie Universität Alexandria (2008).' :
               d.id === 'dr-hossam' ? 'Absolvent der MSA Universität, Ägypten 2017. Erfahrung in Armeekrankenhäusern und Privatkliniken.' :
               'Fachzahnarzt mit mehr als 13 Jahren Erfahrung. DGZI-Mitgliedschaft aus Deutschland (2015). Spricht Deutsch.'
      }))
    },
    servicesPage: {
      title: 'Weltklasse Behandlungen',
      subtitle: 'Umfassende Pflege',
      desc: 'Von Routineuntersuchungen bis hin zur komplexen Gesamtsanierung nutzen wir modernste Technologie für Ihren Komfort und Ihre Sicherheit.',
      keyProcedures: 'Hauptverfahren',
      bookConsultation: 'Beratung Buchen',
      items: SERVICES.map(s => ({
          ...s,
          title: s.title === 'Dental Implant' ? 'Zahnimplantat' : (s.title === 'Orthodontics' ? 'Kieferorthopädie' : (s.title === 'Porcelain Veneers' ? 'Porzellan-Veneers' : (s.title === 'Root Canal Treatment' ? 'Wurzelbehandlung' : (s.title === 'Laser Dentistry' ? 'Laserzahnheilkunde' : (s.title === '24/7 Emergency' ? '24/7 Notdienst' : (s.title === 'Children Dentistry' ? 'Kinderzahnheilkunde' : 'Sedierungszahnmedizin')))))),
          description: s.title === 'Dental Implant' ? 'Wiederherstellung des Lächelns mit Zahnimplantaten. Der goldene Standard für modernen Zahnersatz.' : 'Umfassende Beschreibung auf Anfrage verfügbar.',
          detailedPoints: ['Moderne Verfahren', 'Sanfte Pflege', 'Dauerhafte Ergebnisse', 'Neueste Technologie']
      }))
    },
    contact: {
      title: 'Kontaktieren Sie uns',
      subtitle: 'Wir sind 24/7 für Sie da. Besuchen Sie uns oder buchen Sie online.',
      getInTouch: 'In Kontakt kommen',
      ourLocation: 'Unser Standort',
      phoneNumbers: 'Telefonnummern',
      emailAddress: 'E-Mail-Adresse',
      workingHours: 'Arbeitszeiten',
      open247: 'Geöffnet 24 Stunden / 7 Tage die Woche',
      requestAppointment: 'Termin anfragen',
      form: {
        firstName: 'Vorname',
        lastName: 'Nachname',
        phone: 'Telefonnummer',
        service: 'Leistung wählen',
        date: 'Datum',
        message: 'Nachricht (Optional)',
        submit: 'ANFRAGE SENDEN'
      }
    },
    gallery: {
      title: 'Lächeln Galerie',
      subtitle: 'Echte Ergebnisse von unseren echten Patienten. Lassen Sie sich begeistern.',
      ctaTitle: 'Bereit für Ihre Verwandlung?',
      ctaText: 'Sehen Sie das Leben aus einer neuen Perspektive. Kontaktieren Sie unser Team.',
      ctaBtn: 'Termin Buchen',
      categories: {
        'Orthodontics': 'Kieferorthopädie',
        'Lumineers': 'Lumineers',
        'Implants': 'Implantate',
        'Aligners': 'Aligner',
        'Filling': 'Füllung'
      }
    },
    footer: {
      about: 'Wo Lächeln in Dubai zum Leben erwacht. Bietet aussergewöhnliche zahnärztliche Versorgung mit einem Engagement für Perfektion und Integrität, 24/7.',
      treatments: 'Behandlungen',
      clinic: 'Klinik',
      contact: 'Kontakt',
      rights: 'Royal Crown Dental Clinic. Alle Rechte vorbehalten.',
      designed: 'Mit Exzellenz in Dubai entworfen.'
    }
  };

export const translations = {
  [Language.ENGLISH]: english,
  [Language.ARABIC]: arabic,
  [Language.GERMAN]: german
};