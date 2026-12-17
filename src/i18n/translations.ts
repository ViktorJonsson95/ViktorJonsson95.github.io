// All UI text in both languages.
// The English object defines the shape; Swedish must have the same keys.

const en = {
  nav: {
    label: 'Main',
    portfolio: 'Portfolio',
    cv: 'CV',
  },
  header: {
    switchLanguage: 'Byt till svenska',
    toggleTheme: 'Toggle light/dark mode',
  },
  hero: {
    greeting: "Hi, I'm",
    role: 'Fullstack developer',
    tagline:
      'I build web apps, backends and small tools that make everyday work easier.',
    availability: 'Looking for internship (LIA) and job opportunities',
    viewProjects: 'See my projects',
    contactMe: 'Get in touch',
    photoAlt:
      'Viktor Jonsson on a sofa with his laptop, covered in stickers such as a filament spool, a caliper and a multimeter.',
  },
  about: {
    title: 'About me',
    paragraphs: [
      "I'm a computer engineer, now studying to become a fullstack developer at Jensens Yrkeshögskola. Today I mostly build with React, TypeScript and Node.js, and I'm happiest in projects where software meets hardware.",
    ],
    cvLink: 'See my CV',
    stackTitle: 'Tech I work with',
  },
  projects: {
    title: 'Projects',
    intro: 'Fetched live from my GitHub – what you see here is what is public right now.',
    loading: 'Loading projects from GitHub…',
    error: 'Could not load projects from GitHub right now.',
    errorLink: 'See them on GitHub instead',
    empty: 'No public projects yet.',
    noDescription: 'No description yet.',
    code: 'Code',
    liveDemo: 'Live demo',
    updated: 'Updated',
    featured: 'Featured',
  },
  contact: {
    title: 'Contact',
    text: "I'm looking for an internship (LIA) or a job as a developer. Feel free to reach out!",
    email: 'Email',
    cv: 'Download CV',
  },
  footer: {
    builtWith: 'Built with React, TypeScript and Vite.',
    source: 'Source code',
  },
}

export type Dictionary = typeof en

const sv: Dictionary = {
  nav: {
    label: 'Huvudmeny',
    portfolio: 'Portfolio',
    cv: 'CV',
  },
  header: {
    switchLanguage: 'Switch to English',
    toggleTheme: 'Växla ljust/mörkt läge',
  },
  hero: {
    greeting: 'Hej, jag heter',
    role: 'Fullstackutvecklare',
    tagline:
      'Jag bygger webbappar, backends och små verktyg som gör vardagen enklare.',
    availability: 'Söker LIA-plats och jobb',
    viewProjects: 'Se mina projekt',
    contactMe: 'Kontakta mig',
    photoAlt:
      'Viktor Jonsson i en soffa med sin laptop, täckt av klistermärken som en filamentrulle, ett skjutmått och en multimeter.',
  },
  about: {
    title: 'Om mig',
    paragraphs: [
      'Jag är högskoleingenjör i datateknik och läser nu till fullstackutvecklare på Jensens Yrkeshögskola. I dag bygger jag mest med React, TypeScript och Node.js, och jag trivs bäst i projekt där mjukvara möter hårdvara.',
    ],
    cvLink: 'Se mitt CV',
    stackTitle: 'Tekniker jag jobbar med',
  },
  projects: {
    title: 'Projekt',
    intro: 'Hämtas direkt från min GitHub – det du ser här är det som är publikt just nu.',
    loading: 'Hämtar projekt från GitHub…',
    error: 'Kunde inte hämta projekten från GitHub just nu.',
    errorLink: 'Se dem på GitHub istället',
    empty: 'Inga publika projekt ännu.',
    noDescription: 'Ingen beskrivning ännu.',
    code: 'Kod',
    liveDemo: 'Live-demo',
    updated: 'Uppdaterad',
    featured: 'Utvalt',
  },
  contact: {
    title: 'Kontakt',
    text: 'Jag söker LIA-plats eller jobb som utvecklare. Hör gärna av dig!',
    email: 'E-post',
    cv: 'Ladda ner CV',
  },
  footer: {
    builtWith: 'Byggd med React, TypeScript och Vite.',
    source: 'Källkod',
  },
}

export type Language = 'en' | 'sv'

export const translations: Record<Language, Dictionary> = { en, sv }
