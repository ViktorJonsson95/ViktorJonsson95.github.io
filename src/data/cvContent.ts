// Content for the CV tab, in both languages.
// Same information as the PDF CV, but without address, phone number or photo.

export interface CvEntry {
  years: string
  org: string
  role: string
  text: string
}

export interface CvContent {
  title: string
  profile: string
  workTitle: string
  work: CvEntry[]
  educationTitle: string
  education: CvEntry[]
  meritsTitle: string
  merits: CvEntry[]
  skillsTitle: string
  otherSkills: string[]
  languagesTitle: string
  languages: string[]
  references: string
}

export const cvContent: Record<'en' | 'sv', CvContent> = {
  sv: {
    title: 'Fullstackutvecklare',
    profile:
      'Högskoleingenjör i datateknik med inriktning mot inbyggda system. Läser nu till fullstackutvecklare på Jensens Yrkeshögskola och har tidigare jobbat med mjukvaruutveckling på Husqvarna och med test och dokumentation av medicintekniska produkter på Kitron.',
    workTitle: 'Arbetslivserfarenhet',
    work: [
      { years: '2022–2025', org: 'Kitron AB, Jönköping', role: 'Testare, kemikalieansvarig, lödare', text: 'Testade, hanterade fel och dokumenterade färdigmonterade medicintekniska produkter. Ansvarade för kemikalierna som användes vid monteringen och såg till att säkerhetsdatablad och avfallshantering följdes. Från hösten 2024 lödde jag kretskort under mikroskop.' },
      { years: '2020', org: 'Husqvarna Group, Huskvarna', role: 'Mjukvaruutvecklare (via Framtiden AB)', text: 'Del av ett team på Battery Competence Center som utvecklade mjukvara till batterier. Skrev mjukvara och ansvarade för dokumentationen av felkoder.' },
      { years: '2018', org: 'Gilbert Gilbert', role: 'Lagermedarbetare, timanställd', text: 'Inventering av containrar som skulle lastas av, vid sidan av studierna.' },
    ],
    educationTitle: 'Utbildning',
    education: [
      { years: '2025–', org: 'Jensens Yrkeshögskola', role: 'Fullstackutvecklare, 2 år', text: 'HTML, CSS, JavaScript, React, UI/UX, SEO, WCAG, Node.js, SQL och NoSQL.' },
      { years: '2017–2020', org: 'Jönköping University', role: 'Högskoleingenjör i datateknik, inbyggda system, 180 hp', text: 'Mjukvaruutveckling som huvudområde med inriktning på enchipsdatorer. Extrakurser i User Research och elektronikkonstruktion.' },
    ],
    meritsTitle: 'Meriter och övriga uppdrag',
    merits: [
      { years: '2018', org: 'Egen webbutik', role: 'Egenföretagare', text: 'Startade och drev en webbutik under sommaren. Gav erfarenhet av marknadsföring och SEO, och butiken gick med vinst.' },
      { years: '2016', org: 'CISV', role: 'Ledare', text: 'Ledare för ett internationellt ungdomsläger i tre veckor.' },
    ],
    skillsTitle: 'Kompetenser',
    otherSkills: ['Scrum', 'Office-paketet', 'B-körkort'],
    languagesTitle: 'Språk',
    languages: ['Svenska – modersmål', 'Engelska – obehindrat'],
    references: 'Referenser lämnas på begäran.',
  },
  en: {
    title: 'Fullstack developer',
    profile:
      'Computer engineer (BSc, embedded systems), now studying fullstack development at Jensens Yrkeshögskola. Previously worked in software development at Husqvarna and with testing and documentation of medical devices at Kitron.',
    workTitle: 'Work experience',
    work: [
      { years: '2022–2025', org: 'Kitron AB, Jönköping', role: 'Test technician, chemicals officer, solderer', text: 'Tested, handled faults in and documented assembled medical devices. Responsible for the chemicals used in assembly, making sure safety data sheets and waste handling were followed. From autumn 2024 I soldered circuit boards under a microscope.' },
      { years: '2020', org: 'Husqvarna Group, Huskvarna', role: 'Software developer (via Framtiden AB)', text: 'Part of a team at the Battery Competence Center developing battery software. Wrote software and was responsible for documenting error codes.' },
      { years: '2018', org: 'Gilbert Gilbert', role: 'Warehouse worker, part-time', text: 'Inventory of containers to be unloaded, alongside my studies.' },
    ],
    educationTitle: 'Education',
    education: [
      { years: '2025–', org: 'Jensens Yrkeshögskola', role: 'Fullstack developer, 2 years', text: 'HTML, CSS, JavaScript, React, UI/UX, SEO, WCAG, Node.js, SQL and NoSQL.' },
      { years: '2017–2020', org: 'Jönköping University', role: 'BSc in Computer Engineering, embedded systems, 180 credits', text: 'Software development as the main field, focused on microcontrollers. Extra courses in User Research and electronics design.' },
    ],
    meritsTitle: 'Other experience',
    merits: [
      { years: '2018', org: 'Own online store', role: 'Self-employed', text: 'Started and ran an online store over the summer. Gave experience in marketing and SEO, and the store made a profit.' },
      { years: '2016', org: 'CISV', role: 'Leader', text: 'Leader at an international youth camp for three weeks.' },
    ],
    skillsTitle: 'Skills',
    otherSkills: ['Scrum', 'Microsoft Office', "Driver's licence (B)"],
    languagesTitle: 'Languages',
    languages: ['Swedish – native', 'English – fluent'],
    references: 'References available on request.',
  },
}
