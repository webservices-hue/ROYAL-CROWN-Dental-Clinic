import { Doctor, Service, Testimonial } from './types';

export const SOCIAL_LINKS = {
  facebook: 'https://www.facebook.com/royalcrowndental',
  instagram: 'https://www.instagram.com/royalcrowndental/#',
  youtube: 'https://www.youtube.com/@royalcrowndentalclinic'
};

export const GOOGLE_REVIEW_URL = "https://www.google.com/maps/place/Royal+Crown+Dental+Clinic/@25.2487463,55.3375688,17z/data=!3m1!4b1!4m6!3m5!1s0x3e5f5d18b9c655c9:0x1b7929c150d5f8ff!8m2!3d25.2487463!4d55.3375688!16s%2Fg%2F11gf08h_w0?entry=ttu&g_ep=EgoyMDI1MTIwMi4wIKXMDSoASAFQAw%3D%3D";

export const LOGO_URL = 'https://lh3.googleusercontent.com/utBujownIP-Or9ebQ52xHvN7QWWSvKoykaWD1oAXpQFfxrwQOcHf-GcaOEUM6TIvheLxK0kGtBAE1iotEku5regdGw_GK2k26CU=s0';

export const GALLERY_ITEMS = [
  {
    category: 'Orthodontics',
    images: ['https://lh3.googleusercontent.com/LDz1HNLK-m7oXn-imiC8IIfEmwqaagkotwNgVKdPIdHGBUmt2OBQWZQ7iXgF6b1Giyc1XSj1I1AhzPqDhtjDMGEAsIz3WzT6MQ=w659']
  },
  {
    category: 'Lumineers',
    images: [
      'https://lh3.googleusercontent.com/gCpnCznflSH4iexJYqQwgJMRGrYrDuIAiRVhJutUKuHDl_4JDAfoVFj1VSLFfUwo1F8kBPD_IZ2lEj3uJn4Rp2Vux8txJdlASA=w624',
      'https://lh3.googleusercontent.com/d_21mZ4uIs6wwoWeYPcFFynmaDSm8fKXZG1pqhr_R5JIcqgjAg8tPh9pB8QWtUVtjvfR99lTlNAp5uu1eg9F_kMMUTR8_RwiCA=w659'
    ]
  },
  {
    category: 'Implants',
    images: [
      'https://lh3.googleusercontent.com/amViUI46X1qwyuPYiFB6xRLXa_ieOwn4U49Z5NjxNqAvcYTMoIBWIIzNYVmxYf252w87nyWEXalqB6JuDSZmI7lUlQ6iOeuskw=w579',
      'https://lh3.googleusercontent.com/AQGkLv_BnU-YazW5kG87p0FUFHBgvKJyc9JyJMnvV7EAOAUr5kBYGrCxV5BkDL0GifyVwz_qCPvpt3fWhWuGHVluY1PLHv4Ofg=w561'
    ]
  },
  {
    category: 'Aligners',
    images: [
      'https://lh3.googleusercontent.com/32dhNgURecqY7Wrki4FFZIlx0L4Sy31byqDGHjh-roi2DWsjgBUnz1aq6sIpJxYrXdOKzTvp8N6-C7GX1fQYfJprTJBi9VHOTp8A=w633',
      'https://lh3.googleusercontent.com/6cINLv2VY_rbUtdgXaB_qyyMWWjd8sC1W4oDzkrDjuYhd7UCdBlv3Da1YuE8hGvQWG4hBbMw6qtaSLjG1xGkUEVH_a34vHAok98=w767'
    ]
  },
  {
    category: 'Filling',
    images: [
      'https://lh3.googleusercontent.com/x0Pf3s2KfAfpRtsOZwdEstmluAc8ERIeHoLMS7RWedcsDEMXDu827wC1VNtOtYHik5ftgJCp_76q2SoX90SH5OKr6PZe6uud1CQ=w606',
      'https://lh3.googleusercontent.com/eg3wrchEk4KvTYIWI9qI9PrItMNl8phoc9ysYZpQeH2aJjxPHHHwJRq0Xki5OUJuZSv3i6_jPkaP0UEIneVQz0wZ1IucBW-OjP8=w659'
    ]
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: 'dr-ramadan',
    name: 'Dr. Ahmed Ramadan',
    role: 'Founder & Managing Director',
    specialty: 'Implantology & Cosmetic Dentistry',
    bio: 'Dr. Ahmed Ramadan is one of the experts in implantology and Cosmetic dentistry in Dubai. He completed his diploma of implantology from Sevilla University of Spain in 2006. In 2008, he moved to Dubai and established Royal Crown Dental Clinic in 2014. His passion for Cosmetic Dentistry has led him to attend numerous advanced courses around the world.',
    image: 'https://lh3.googleusercontent.com/ScNPgb_WezXuzsKrZ9gmW1o_muzZC5gTYTXrJuTIILpvL-tgeUrgVm3cslUctfrQd8G-2ye6cBFmbeA24KO4EI9aofSm2BpBpac=w441'
  },
  {
    id: 'dr-amm-blich',
    name: 'Dr. Ammar Blich',
    role: 'Specialist Orthodontist',
    specialty: 'Orthodontics (Invisalign)',
    bio: 'Dr. Ammar Blich is one of the expert Orthodontists in UAE. Masters in Orthodontics from Alexandria University (2008). His special interest is in Invisalign and self-ligating braces. He was a leading Invisalign Provider and treats the most complicated cases for both adults and children.',
    image: 'https://lh3.googleusercontent.com/g1yUOpdMkeaG6xjlHj1g_HJecph3ElyjZuIwd8moUVC4URNCXnDY291cnYW_sdaeIXoi_xT-F5XBJazsxR2oq0_y3ptoe1JicQOV=w441'
  },
  {
    id: 'dr-hossam',
    name: 'Dr. Hossam Hassan',
    role: 'Restorative & Root Canal Expert',
    specialty: 'Restorative Dentistry',
    bio: 'Graduated from MSA university, Egypt 2017. He has attended cosmetic diploma and endodontic program. Practice Dental care in army hospitals and private clinics, he has experience dealing with emergencies and extractions.',
    image: 'https://lh3.googleusercontent.com/1_TWIktQVHUvu-UCVAEE_Pi-tLGXU38uvruAL98qElPoC3ppuL52h8IIsuZnObLimgnlX1Q6278Qkpvq8jsttR1uoU3y9e_gaUmU=w441'
  },
  {
    id: 'dr-amir',
    name: 'Dr. Amir Lila',
    role: 'Specialist Dentist',
    specialty: 'Laser Dentistry & Surgery',
    bio: 'Specialist dentist with more than 13 years of experience. BDS Oral and Dental Surgery Cairo Egypt 2007. Diploma in Laser Dentistry 2010. DGZI membership from Germany (2015). MFD 2018. Speaks German.',
    image: 'https://lh3.googleusercontent.com/iQbueSX07E_sVOVuAsAukGsD8tFuUoMtTBU2xjQqPFQUjisnzFVyj7wfigTjMGW56gTzuw5bUaUK_kNj0bw69BcMgoXVn0K9rtY=w549',
    isGermanSpeaker: true
  },
];

export const SERVICES: Service[] = [
  {
    id: 'implants',
    title: 'Dental Implant',
    description: 'Restoring Smile With Dental Implant Treatments. The golden standard for modern-day tooth replacement.',
    icon: 'Anchor',
    detailedPoints: ['Single Tooth Implants', 'All-on-4® Full Arch', '3D Guided Surgery', 'Permanent Results']
  },
  {
    id: 'ortho',
    title: 'Orthodontics',
    description: 'Smile Correction Using Orthodontic Braces. When your teeth are properly aligned, they are at a lower risk of decay.',
    icon: 'AlignJustify',
    detailedPoints: ['Metal & Ceramic Braces', 'Damon System', 'Invisalign', 'Myofunctional Braces for Kids']
  },
  {
    id: 'veneers',
    title: 'Porcelain Veneers',
    description: 'Enhance Your Smile With Porcelain Veneers. Ultra-thin veneers crafted from durable, attractive shades of porcelain.',
    icon: 'Sparkles',
    detailedPoints: ['Smile Makeover', 'Custom Shaping', 'Hollywood Smile', 'Stain Resistant']
  },
  {
    id: 'root-canal',
    title: 'Root Canal Treatment',
    description: 'Saving teeth one root at a time. Restoring the tooth from the inside instead of removing it.',
    icon: 'Activity',
    detailedPoints: ['Pain-free Procedure', 'Microscope Endodontics', 'Tooth Preservation', 'Infection Removal']
  },
  {
    id: 'laser',
    title: 'Laser Dentistry',
    description: 'Minimally invasive, advanced care techniques. Extremely safe and effective for gum treatment.',
    icon: 'Zap',
    detailedPoints: ['Gum Depigmentation', 'Soft Tissue Therapy', 'Faster Recovery', 'Pain Relief']
  },
  {
    id: 'emergency',
    title: '24/7 Emergency',
    description: 'Immediate help anytime, day or night. We never close.',
    icon: 'Ambulance',
    detailedPoints: ['Toothache Relief', 'Broken Teeth', 'Emergency Extractions', 'Trauma Care']
  },
  {
    id: 'kids',
    title: 'Children Dentistry',
    description: 'Taking care of your child\'s dental health is vital for their lifelong smile.',
    icon: 'Baby',
    detailedPoints: ['Early Prevention', 'Fluoride', 'Gentle Care', 'Habit Correction']
  },
  {
    id: 'sedation',
    title: 'Sedation Dentistry',
    description: 'Relaxing atmosphere to minimize anxiety using laughing gas.',
    icon: 'Moon',
    detailedPoints: ['Nitrous Oxide', 'Anxiety Free', 'Calm Environment', 'Pain Free']
  }
];

// Content specific for the Home Page services section with images
export const HOME_SERVICES_IMAGES = [
  {
    title: 'Dental implant',
    desc: 'Restoring Smile With Dental Implant Treatments',
    image: 'https://lh3.googleusercontent.com/84XdUtZaCuGYA1c9ZubO12NmKCDK_Pld2dYfxLZ4duJzXAvJ5WG6-QKQAW9brbyEiMeGxTuN3l0zYsZKcn5rtNns36uu0KDDCCCl=w1064'
  },
  {
    title: 'Root Canal Treatment',
    desc: 'Saving teeth one root at a time',
    image: 'https://lh3.googleusercontent.com/8hy3jQW8dh7frxyvKhPt4pScrmxhm_QUHeJh0OIwMC97mrNih9yuP-QnclrKtVvKvmfbnHwiLqDxVDmbEKZEZlYr-oEgODAxIjY=w419'
  },
  {
    title: 'Orthodontics',
    desc: 'Smile Correction Using Orthodontic Braces',
    image: 'https://lh3.googleusercontent.com/ZYxVN_GbaGcHpBJsg1vO0rZPwTFEnhq512r8rWWyZO0ARs9n28jJBBvq8x0aFJlpL8WJob6kYg-c4IXjzCCYKr7OoM84-fqLG8HR=s0'
  },
  {
    title: 'Filling',
    desc: 'Restoring smiles with precision and care',
    image: 'https://lh3.googleusercontent.com/wyh9v-vy1lZYLkV5aOPZqC6crusyKXA90FJJhL8BP6sqwHu9qzx2nGCM3jvs5W_J49iSOQZzcsPdiTylBEmHwbFtuumoBAvOFw=w852'
  },
  {
    title: 'Porcelain veneers',
    desc: 'Enhance Your Smile With Porcelain Veneers',
    image: 'https://lh3.googleusercontent.com/jpj9KOuPIXRpNdq1oyoIbvQLlpCsaKRdcLW9RXlR41rFggwH3dKopW1mq9Ck2uFBjUgmq5ZICl3PEUXJZYbwn6SiIE0Yb5sbpic=w546'
  },
  {
    title: 'Crowns',
    desc: 'Elevating your dental royalty with lasting strength and beauty',
    image: 'https://lh3.googleusercontent.com/cePrkU0Z8FdWhqsAFW5eRbkki9bzTd_hGC95fK-tIMgEIrGv5SUESRX7AbMsW0ZGZl4NHsrYqoQ3slXfTIjzrSCNTdd8pK3PJPvL=s0'
  }
];

export const SMILE_QUOTES = [
  {
    name: 'Dalai Lama',
    quote: 'A simple smile. That’s the start of opening your heart and being compassionate to others.',
    image: 'https://lh3.googleusercontent.com/JsupXbVzSY9-5vn1U36XVL-qWcw1zxIpDNzNvH0xvlf7Bjlh7eBJ2rkQYQX9FAMGHiqddTQ5tV9x77Gv0QxQ45PwkN_uKCwAbIQ=w1064'
  },
  {
    name: 'William Shakespeare',
    quote: "A smile cures the wounding of a frown",
    image: 'https://lh3.googleusercontent.com/t9BPCINaCMb0R8r65IzyGbTiw5SC3KH-5L4sMAaUWNIq-i9NFO3EVegE7g6enx9FZ8Fmn0ywyD_k95h_gep-wEYpkVcZIaaH=w1064'
  },
  {
    name: 'Dr. Seuss',
    quote: "Don’t cry because it’s over; smile because it happened.",
    image: 'https://lh3.googleusercontent.com/OCYww3VTmTgXUDpwsFxtLhLY3-LOOYyQhgDEp5nyoMrWOyESsf6n6ryrs7-YpVucAvpnwHp8xMNQW0rxd1osoLRzWDxlYmqml3DS=w1064'
  }
];

export const TESTIMONIAL_IMAGES = [
  'https://lh3.googleusercontent.com/j2RcAJfGzfywpDGn1Phx7Zk_6MmUXq6XfPJqzGHU8m4594rOyt4tnjMitqMS47KcaeQyhbyGIKqKwBoH_zBUlNlSftLHq8qTd5Q=w795',
  'https://lh3.googleusercontent.com/FnkR6GbWqkLtmcF3bXH7_5r5sKw4GSKGawE5PBrlWWsHyRp0ZATiymSLhZVwweOHbZn5FSqjvtGJwLHxi398sbfW1njrHnZzple_=w795'
];

export const INSURANCE_LOGOS = [
  'https://lh3.googleusercontent.com/dshYKtKXSiPR2iH2dFINxXrOoKECkRxGufjL7snNZKcDx0SnuSELyGIRO2g7yuqvvZ9G91Twrn4ZaYd2P-FdVSSBGaivA9XllOks=w224',
  'https://lh3.googleusercontent.com/1LsMA-vDm1eAV02PWqAlrbQ2DUxWc2Nn0opU17EfQK3HPwf_QF4P9eQv2LrTk3DmGL0MGtXKyl4JEhhDn7fbtvZNSnd-Gu-xcQ=w224',
  'https://lh3.googleusercontent.com/Rt10Di7WUGF3STH5JPtXae8ONUj5nx2Mp2bc1Gr8Awk-4afwHGNP1hfNvknzbzy1q-tIaPlB8qtSZ7z3el670_8YFv9R7k8FY1dG=w224',
  'https://lh3.googleusercontent.com/QTDtBkS6brBcZ7-6Kbwu4RsfZ5OXFR_CcwRrpgJ8yq2Ryt9L4N931CD4cW3mf_fU0t-tuKQK9c51XdPJ4XPSbPBYb1b2ROG4tbCx=w224',
  'https://lh3.googleusercontent.com/MdocHhRgnxQx7AubztDf2fjIsel3QDR81GpqVmhOmhCzfH4JGEcAZdF3Qnr6K2m18HXBYm32mkBk9nhDCmhRdnnpGTo4gMDh9A0=w815',
  'https://lh3.googleusercontent.com/TUL4i7MCCUbF6XPQxIFs9wYXrrFeRZ3Ep-IsHWkDG6pi2BimUIzaeihP-SwGPwhogE1WcwcXsfBXemuJvMMVZ2_iFHvKTGDKDjNl=w815',
  'https://lh3.googleusercontent.com/9R002K3xjsNsU_9lZeKd_XvE7UsLeb2AQ9TB2xlf8XhvKqR295VaLnGpjPWI0F-PvAWltHzKiMBvo-Kjigr4neEEPribUvJaJg=w815',
  'https://lh3.googleusercontent.com/cZ82gUc9e0QIK9gcnaomXtLeGt1F45YlXPriRSSpZ_qR933R8iWLOi5NZp4sYDrv3G3mT_WXnGB4o_ZZpy36-_M3yBqu3HlE4Gg=w611',
  'https://lh3.googleusercontent.com/rdNif_DsB4uktHMZGJu4rVLX3n3NBh-Xq9R-Gv3uVUmNTjaLPx33ui4-qPf9BDC6owHVjNWmn8lrxFi27Zu96J2WvCfWYDTpCgoE=w815',
  'https://lh3.googleusercontent.com/vhDxAb-nCHs3dCOERfUU9h9yUGLthzg2UpcYSu4AMrKZ6HRwBqpG6rPKREO4D_KMTDROeBfsp938Nm5ckqvoLzPImKjZQoW9rAs=w815',
  'https://lh3.googleusercontent.com/vhDxAb-nCHs3dCOERfUU9h9yUGLthzg2UpcYSu4AMrKZ6HRwBqpG6rPKREO4D_KMTDROeBfsp938Nm5ckqvoLzPImKjZQoW9rAs=w815',
  'https://lh3.googleusercontent.com/lp-WT1ujBOg1ghv8iFam8IQT3CNDiEmbPQvacijC3pvX9XVH146C_XaSoHe601QVr10XUDhFhtca1eXtgWa1XuRywhbIowUzn5qX=w815'
];

export const TESTIMONIALS: Testimonial[] = [
  { id: '1', name: 'Dalai Lama', quote: 'A simple smile. That’s the start of opening your heart and being compassionate to others.', rating: 5 },
  { id: '2', name: 'William Shakespeare', quote: 'A smile cures the wounding of a frown.', rating: 5 },
  { id: '3', name: 'Dr. Seuss', quote: 'Don’t cry because it’s over; smile because it happened.', rating: 5 },
  { id: '4', name: 'John Ray', quote: 'Beauty is power; a smile is its sword.', rating: 5 },
];

export const FAQS = [
  {
    question: "Do you really offer 24/7 dental services?",
    answer: "Yes, we are one of the few clinics in Dubai with a genuine 24/7 schedule. We have dentists on-site at all hours to handle emergencies and regular appointments."
  },
  {
    question: "What is the 'German Corner'?",
    answer: "Die deutsche Ecke is our dedicated service for German-speaking patients, led by Dr. Amir Lila who holds German board memberships, ensuring communication and quality standards meet German expectations."
  },
  {
    question: "Do you offer financing or insurance?",
    answer: "We accept most major insurance providers in the UAE. Please contact our reception with your insurance card details for a pre-approval check."
  },
  {
    question: "What is All-on-4 implants?",
    answer: "All-on-4 provides patients a full arch prosthesis that is installed permanently on just four implants, offering a fixed solution for missing teeth."
  }
];

export const CONTACT_INFO = {
  address: '306, Al Huda Building, Sheikh Rashid Road, Al Garhoud, Dubai, UAE',
  landmark: 'Above Qasr Al Hind Restaurant, near Al Garhoud Metro',
  phone: '+971 4 295 8077',
  whatsapp: 'https://api.whatsapp.com/message/NO7RISYROVCPF1?autoload=1&app_absent=0',
  email: 'royalcrowndclinic@gmail.com'
};

export const HOME_CONTENT = {
    heroTitle: "Where smiles come to life in Dubai",
    heroSubtitle: "Your attractive smile is our key to your successful life.",
    intro: "Welcome to Royal Crown Dental Clinic, where smiles come to life in Dubai. Our dedicated team of 7 specialists is here 24/7 to provide top-notch dental care, from routine check-ups to cosmetic transformations. With the latest technologies and a patient-centered approach, we're committed to your oral health and happiness.",
    welcome: "Welcome to Royal Crown Dental Clinic, where smiles come to life in Dubai. Our dedicated team of 7 specialists is here 24/7 to provide top-notch dental care, from routine check-ups to cosmetic transformations. With the latest technologies and a patient-centered approach, we're committed to your oral health and happiness. Start your journey to a better smile with us today!",
    vision: {
        title: "Our Vision",
        points: [
            { title: "Commitment to perfection", desc: "We believe that perfection is an attitude to everything we do and not a goal. We are committed to achieving perfection in everything we do." },
            { title: "Teamwork", desc: "We respect each other personally and professionally. We believe that our success and growth depends on our teamwork, rather than working on our own." },
            { title: "Integrity", desc: "Integrity is the foundation of everything we do and we believe in doing the right things ." },
            { title: "Humility", desc: "We are grateful for our success but will always remain humble. We understand that our success is not guaranteed but is the result of the efforts of all our team members working together." }
        ]
    },
    unique: "What sets our dental clinic apart is our commitment to personalized care. We prioritize each patient's unique needs, offering tailored treatment plans, advanced technology, and a warm, welcoming environment. Our dedicated team ensures every patient receives exceptional care and leaves with a smile they're proud of."
};