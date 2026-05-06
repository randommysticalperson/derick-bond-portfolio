import React, { createContext, useContext, useState } from "react";

export type Lang = "en" | "sw";

export interface Translations {
  // Nav
  nav: {
    about: string;
    skills: string;
    services: string;
    experience: string;
    contact: string;
    hireMe: string;
    python: string;
  };
  // Hero
  hero: {
    location: string;
    tags: string[];
    quote: string;
    discoverBtn: string;
    contactBtn: string;
  };
  // About
  about: {
    sectionNum: string;
    sectionLabel: string;
    heading: string;
    p1: string;
    p2: string;
    p3: string;
    credentials: Array<{ label: string; value: string }>;
    downloadCV: string;
  };
  // Skills
  skills: {
    sectionNum: string;
    sectionLabel: string;
    heading: string;
    groups: Array<{ title: string; items: Array<{ name: string; level: number }> }>;
    languagesHeading: string;
    languages: Array<{ flag: string; name: string; level: string }>;
    techHeading: string;
  };
  // Services
  services: {
    sectionNum: string;
    sectionLabel: string;
    heading: string;
    items: Array<{ icon: string; title: string; desc: string }>;
  };
  // Experience
  experience: {
    sectionNum: string;
    sectionLabel: string;
    heading: string;
    items: Array<{ period: string; role: string; org: string; desc: string }>;
  };
  // Contact
  contact: {
    sectionNum: string;
    sectionLabel: string;
    heading: string;
    subheading: string;
    infoCards: Array<{ icon: string; label: string; value: string; sub: string; href?: string }>;
    form: {
      nameLbl: string;
      namePlaceholder: string;
      emailLbl: string;
      subjectLbl: string;
      subjectOptions: Array<{ value: string; label: string }>;
      messageLbl: string;
      messagePlaceholder: string;
      sendBtn: string;
      sentTitle: string;
      sentDesc: string;
      sendAnother: string;
    };
  };
  // Footer
  footer: {
    tagline: string;
    copyright: string;
  };
}

const en: Translations = {
  nav: {
    about: "About",
    skills: "Skills",
    services: "Services",
    experience: "Experience",
    contact: "Contact",
    hireMe: "Hire Me",
    python: "Python",
  },
  hero: {
    location: "Mombasa, Kenya",
    tags: ["Marine Engineer", "Software Developer", "Founder of Obondium", "Mentor & Educator"],
    quote: '"The boy who built tractors from clay has grown into someone who builds with knowledge."',
    discoverBtn: "Discover My Story",
    contactBtn: "Get In Touch",
  },
  about: {
    sectionNum: "01",
    sectionLabel: "About",
    heading: "A mind shaped by the sea and the screen.",
    p1: "I'm Derick Bond — a Marine Engineer, Software Developer, and the founder of Obondium, a digital agency based in Mombasa, Kenya. My journey began with a deep curiosity about how things work: from the mechanics of ships to the logic of code.",
    p2: "Trained in Naval Architecture and Marine Engineering, I bring a rare combination of technical precision and creative problem-solving to every project. Whether designing vessel stability calculations or building full-stack web applications, I approach each challenge with the same rigour.",
    p3: "Through Obondium, I help businesses and individuals establish powerful digital presences — from web design and SEO to business consulting and content strategy. I also mentor young engineers and developers across East Africa.",
    credentials: [
      { label: "Location", value: "Mombasa, Kenya" },
      { label: "Degree", value: "Marine Engineering" },
      { label: "Company", value: "Obondium" },
      { label: "Languages", value: "English, Swahili" },
    ],
    downloadCV: "Download CV",
  },
  skills: {
    sectionNum: "02",
    sectionLabel: "Skills",
    heading: "What I bring to the table.",
    groups: [
      {
        title: "Engineering",
        items: [
          { name: "Marine Engineering", level: 95 },
          { name: "Naval Architecture", level: 88 },
          { name: "Thermodynamics", level: 82 },
        ],
      },
      {
        title: "Software Development",
        items: [
          { name: "Python / Django", level: 90 },
          { name: "Web Design & Dev", level: 88 },
          { name: "WordPress", level: 85 },
        ],
      },
      {
        title: "Marketing & Business",
        items: [
          { name: "SEO / Content Marketing", level: 85 },
          { name: "Social Media & Digital Marketing", level: 82 },
          { name: "Business Consulting", level: 80 },
        ],
      },
    ],
    languagesHeading: "Languages",
    languages: [
      { flag: "🇰🇪", name: "Swahili", level: "Native" },
      { flag: "🌐", name: "English", level: "Fluent" },
    ],
    techHeading: "Technologies & Tools",
  },
  services: {
    sectionNum: "03",
    sectionLabel: "Services",
    heading: "How I can help you.",
    items: [
      { icon: "⚓", title: "Marine Engineering", desc: "Applying deep maritime knowledge and engineering expertise to tackle industry-specific challenges." },
      { icon: "💻", title: "Python & Django Development", desc: "Building robust, scalable web applications using Python and Django for high-performance solutions." },
      { icon: "🌐", title: "Full-Stack Web Development", desc: "Crafting dynamic, responsive web applications managing both front-end and back-end seamlessly." },
      { icon: "📊", title: "Data Analysis", desc: "Leveraging data to provide actionable insights that support strategic decision-making." },
      { icon: "🎨", title: "Graphic Design", desc: "Designing eye-catching visuals and branding materials that enhance your digital presence." },
      { icon: "🎓", title: "Mentorship & Education", desc: "Coaching in web development, marine engineering, and graphic design to empower professionals." },
      { icon: "📣", title: "Digital Marketing", desc: "Comprehensive digital marketing strategies including SEO, social media, and content marketing." },
      { icon: "🔍", title: "Online Research", desc: "Thorough online research and virtual assistance providing accurate, well-organised information." },
    ],
  },
  experience: {
    sectionNum: "04",
    sectionLabel: "Experience",
    heading: "The path that shaped me.",
    items: [
      {
        period: "2020 – Present",
        role: "Founder & CEO",
        org: "Obondium",
        desc: "Founded and lead a digital agency delivering web design, development, SEO, and business consulting services to clients across East Africa and beyond.",
      },
      {
        period: "2018 – 2020",
        role: "Marine Engineer",
        org: "Kenya Ports Authority",
        desc: "Applied naval architecture and thermodynamics principles to vessel maintenance, stability analysis, and port operations at the Port of Mombasa.",
      },
      {
        period: "2014 – 2018",
        role: "B.Sc. Marine Engineering",
        org: "Technical University of Mombasa",
        desc: "Graduated with a degree in Marine Engineering, specialising in naval architecture, propulsion systems, and marine thermodynamics.",
      },
    ],
  },
  contact: {
    sectionNum: "05",
    sectionLabel: "Get In Touch",
    heading: "Let's Build Something",
    subheading: "Whether you need a web application, engineering consultation, mentorship, or digital marketing — I'd love to hear from you.",
    infoCards: [
      { icon: "📍", label: "Location", value: "Mombasa, Kenya", sub: "East Africa" },
      { icon: "💼", label: "Open To", value: "Web Projects, Engineering Consulting", sub: "Mentorship & Digital Marketing" },
      { icon: "⚡", label: "Response Time", value: "Within 24 hours", sub: "Typically faster" },
      { icon: "🔗", label: "LinkedIn", value: "linkedin.com/in/derickbond", sub: "Connect professionally", href: "https://www.linkedin.com/in/derickbond/" },
    ],
    form: {
      nameLbl: "Name",
      namePlaceholder: "Your name",
      emailLbl: "Email",
      subjectLbl: "Subject",
      subjectOptions: [
        { value: "", label: "Select a topic..." },
        { value: "Web Development Project", label: "Web Development Project" },
        { value: "Marine Engineering Consultation", label: "Marine Engineering Consultation" },
        { value: "Mentorship & Coaching", label: "Mentorship & Coaching" },
        { value: "Digital Marketing", label: "Digital Marketing" },
        { value: "Graphic Design", label: "Graphic Design" },
        { value: "General Inquiry", label: "General Inquiry" },
      ],
      messageLbl: "Message",
      messagePlaceholder: "Tell me about your project or inquiry...",
      sendBtn: "Send Message",
      sentTitle: "Message Sent!",
      sentDesc: "Your email client should have opened. I look forward to connecting with you soon.",
      sendAnother: "Send Another",
    },
  },
  footer: {
    tagline: "Marine Engineer · Software Developer · Founder of Obondium",
    copyright: "© 2024 Derick Bond. All rights reserved.",
  },
};

const sw: Translations = {
  nav: {
    about: "Kuhusu",
    skills: "Ujuzi",
    services: "Huduma",
    experience: "Uzoefu",
    contact: "Wasiliana",
    hireMe: "Niajibu",
    python: "Python",
  },
  hero: {
    location: "Mombasa, Kenya",
    tags: ["Mhandisi wa Bahari", "Msanidi Programu", "Mwanzilishi wa Obondium", "Mshauri & Mwalimu"],
    quote: '"Mvulana aliyejenga matrekta ya udongo amekua kuwa mtu anayejenga kwa maarifa."',
    discoverBtn: "Gundua Hadithi Yangu",
    contactBtn: "Wasiliana Nami",
  },
  about: {
    sectionNum: "01",
    sectionLabel: "Kuhusu",
    heading: "Akili iliyoundwa na bahari na skrini.",
    p1: "Mimi ni Derick Bond — Mhandisi wa Bahari, Msanidi Programu, na mwanzilishi wa Obondium, wakala wa kidijitali ulioko Mombasa, Kenya. Safari yangu ilianza na udadisi mkubwa kuhusu jinsi vitu vinavyofanya kazi: kutoka kwa mitambo ya meli hadi mantiki ya msimbo.",
    p2: "Nikiwa na mafunzo ya Usanifu wa Meli na Uhandisi wa Bahari, ninaleta mchanganyiko wa kipekee wa usahihi wa kiufundi na utatuzi wa matatizo kwa kila mradi. Iwe ni kuhesabu utulivu wa chombo au kujenga programu za wavuti, ninakabili kila changamoto kwa makini sawa.",
    p3: "Kupitia Obondium, ninasaidia biashara na watu binafsi kuanzisha uwepo imara wa kidijitali — kuanzia muundo wa wavuti na SEO hadi ushauri wa biashara na mkakati wa maudhui. Pia ninaelimisha wahandisi na wasanidi vijana kote Afrika Mashariki.",
    credentials: [
      { label: "Mahali", value: "Mombasa, Kenya" },
      { label: "Shahada", value: "Uhandisi wa Bahari" },
      { label: "Kampuni", value: "Obondium" },
      { label: "Lugha", value: "Kiingereza, Kiswahili" },
    ],
    downloadCV: "Pakua CV",
  },
  skills: {
    sectionNum: "02",
    sectionLabel: "Ujuzi",
    heading: "Ninachokuja nacho mezani.",
    groups: [
      {
        title: "Uhandisi",
        items: [
          { name: "Uhandisi wa Bahari", level: 95 },
          { name: "Usanifu wa Meli", level: 88 },
          { name: "Thermodynamics", level: 82 },
        ],
      },
      {
        title: "Usanidi Programu",
        items: [
          { name: "Python / Django", level: 90 },
          { name: "Muundo & Maendeleo ya Wavuti", level: 88 },
          { name: "WordPress", level: 85 },
        ],
      },
      {
        title: "Masoko & Biashara",
        items: [
          { name: "SEO / Masoko ya Maudhui", level: 85 },
          { name: "Masoko ya Mitandao ya Kijamii", level: 82 },
          { name: "Ushauri wa Biashara", level: 80 },
        ],
      },
    ],
    languagesHeading: "Lugha",
    languages: [
      { flag: "🇰🇪", name: "Kiswahili", level: "Lugha ya Mama" },
      { flag: "🌐", name: "Kiingereza", level: "Fasaha" },
    ],
    techHeading: "Teknolojia & Zana",
  },
  services: {
    sectionNum: "03",
    sectionLabel: "Huduma",
    heading: "Jinsi ninavyoweza kukusaidia.",
    items: [
      { icon: "⚓", title: "Uhandisi wa Bahari", desc: "Kutumia maarifa ya kina ya baharini na utaalamu wa uhandisi kushughulikia changamoto maalum za sekta." },
      { icon: "💻", title: "Maendeleo ya Python & Django", desc: "Kujenga programu za wavuti thabiti na zinazoweza kupanuka kwa kutumia Python na Django." },
      { icon: "🌐", title: "Maendeleo Kamili ya Wavuti", desc: "Kuunda programu za wavuti zinazobadilika na zinazoweza kujibu, zikisimamia mbele na nyuma kwa urahisi." },
      { icon: "📊", title: "Uchambuzi wa Data", desc: "Kutumia data kutoa maarifa yanayoweza kutekelezwa yanayounga mkono maamuzi ya kimkakati." },
      { icon: "🎨", title: "Muundo wa Picha", desc: "Kubuni picha zinazovutia na nyenzo za chapa zinazoimarisha uwepo wako wa kidijitali." },
      { icon: "🎓", title: "Ushauri & Elimu", desc: "Mafunzo ya maendeleo ya wavuti, uhandisi wa bahari, na muundo wa picha kuweza wataalam." },
      { icon: "📣", title: "Masoko ya Kidijitali", desc: "Mikakati kamili ya masoko ya kidijitali ikijumuisha SEO, mitandao ya kijamii, na masoko ya maudhui." },
      { icon: "🔍", title: "Utafiti wa Mtandaoni", desc: "Utafiti wa kina wa mtandaoni na huduma za msaidizi pepe, ukitoa habari sahihi na zilizopangwa vizuri." },
    ],
  },
  experience: {
    sectionNum: "04",
    sectionLabel: "Uzoefu",
    heading: "Njia iliyoniumba.",
    items: [
      {
        period: "2020 – Sasa",
        role: "Mwanzilishi & Mkurugenzi Mtendaji",
        org: "Obondium",
        desc: "Kuanzisha na kuongoza wakala wa kidijitali unaotoa huduma za muundo wa wavuti, maendeleo, SEO, na ushauri wa biashara kwa wateja kote Afrika Mashariki na zaidi.",
      },
      {
        period: "2018 – 2020",
        role: "Mhandisi wa Bahari",
        org: "Mamlaka ya Bandari Kenya",
        desc: "Kutumia kanuni za usanifu wa meli na thermodynamics kwa matengenezo ya vyombo, uchambuzi wa utulivu, na shughuli za bandari huko Bandari ya Mombasa.",
      },
      {
        period: "2014 – 2018",
        role: "B.Sc. Uhandisi wa Bahari",
        org: "Chuo Kikuu cha Teknolojia cha Mombasa",
        desc: "Kuhitimu na shahada ya Uhandisi wa Bahari, nikijikita katika usanifu wa meli, mifumo ya kusukuma, na thermodynamics ya bahari.",
      },
    ],
  },
  contact: {
    sectionNum: "05",
    sectionLabel: "Wasiliana",
    heading: "Tuunde Kitu Pamoja",
    subheading: "Iwe unahitaji programu ya wavuti, ushauri wa uhandisi, ushauri, au masoko ya kidijitali — ningependa kusikia kutoka kwako.",
    infoCards: [
      { icon: "📍", label: "Mahali", value: "Mombasa, Kenya", sub: "Afrika Mashariki" },
      { icon: "💼", label: "Wazi Kwa", value: "Miradi ya Wavuti, Ushauri wa Uhandisi", sub: "Ushauri & Masoko ya Kidijitali" },
      { icon: "⚡", label: "Muda wa Kujibu", value: "Ndani ya masaa 24", sub: "Kawaida haraka zaidi" },
      { icon: "🔗", label: "LinkedIn", value: "linkedin.com/in/derickbond", sub: "Unganika kitaalamu", href: "https://www.linkedin.com/in/derickbond/" },
    ],
    form: {
      nameLbl: "Jina",
      namePlaceholder: "Jina lako",
      emailLbl: "Barua Pepe",
      subjectLbl: "Mada",
      subjectOptions: [
        { value: "", label: "Chagua mada..." },
        { value: "Web Development Project", label: "Mradi wa Maendeleo ya Wavuti" },
        { value: "Marine Engineering Consultation", label: "Ushauri wa Uhandisi wa Bahari" },
        { value: "Mentorship & Coaching", label: "Ushauri & Mafunzo" },
        { value: "Digital Marketing", label: "Masoko ya Kidijitali" },
        { value: "Graphic Design", label: "Muundo wa Picha" },
        { value: "General Inquiry", label: "Swali la Jumla" },
      ],
      messageLbl: "Ujumbe",
      messagePlaceholder: "Niambie kuhusu mradi wako au swali...",
      sendBtn: "Tuma Ujumbe",
      sentTitle: "Ujumbe Umetumwa!",
      sentDesc: "Programu yako ya barua pepe inapaswa kufunguliwa. Natazamia kuwasiliana nawe hivi karibuni.",
      sendAnother: "Tuma Mwingine",
    },
  },
  footer: {
    tagline: "Mhandisi wa Bahari · Msanidi Programu · Mwanzilishi wa Obondium",
    copyright: "© 2024 Derick Bond. Haki zote zimehifadhiwa.",
  },
};

export const translations: Record<Lang, Translations> = { en, sw };

interface LanguageContextType {
  lang: Lang;
  t: Translations;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "en",
  t: en,
  toggleLang: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const toggleLang = () => setLang((l) => (l === "en" ? "sw" : "en"));
  return (
    <LanguageContext.Provider value={{ lang, t: translations[lang], toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  return useContext(LanguageContext);
}
