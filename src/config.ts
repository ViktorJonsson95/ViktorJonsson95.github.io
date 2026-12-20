// Personal details and settings used across the site.
// Change things here instead of hunting through the components.

export const siteConfig = {
  name: 'Viktor Jonsson',
  githubUser: 'ViktorJonsson95',
  email: 'jonsson.viktor@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/viktor-jonsson-227006188/',

  // Hero status badge. Set enabled to false to hide it; edit both languages here.
  availability: {
    enabled: true,
    text: {
      sv: 'Söker LIA-plats och jobb',
      en: 'Looking for internship (LIA) and job opportunities',
    },
  },

  // About section text, selected by the current site language.
  about: {
    paragraphs: {
      sv: [
        'Jag är högskoleingenjör i datateknik och läser nu till fullstackutvecklare på Jensens Yrkeshögskola. I dag bygger jag mest med React, TypeScript och Node.js, och jag trivs bäst i projekt där mjukvara möter hårdvara.',
      ],
      en: [
        "I'm a computer engineer, now studying to become a fullstack developer at Jensens Yrkeshögskola. Today I mostly build with React, TypeScript and Node.js, and I'm happiest in projects where software meets hardware.",
      ],
    },
  },

  // Path to the CV inside /public, e.g. '/cv.pdf'.
  // Leave as null to hide the CV button until a CV is ready.
  cvUrl: null as string | null,

  // Repos that should never be listed, even if they are public
  // (compared case-insensitively). The portfolio repo itself goes here.
  excludedRepos: ['ViktorJonsson95.github.io', 'portfolio'],

  // Repos with this GitHub topic are shown first.
  featuredTopic: 'featured',

  techStack: [
    'JavaScript',
    'TypeScript',
    'React',
    'Node.js',
    'Express',
    'NestJS',
    'HTML',
    'CSS',
    'C++',
    'SQL',
    'NoSQL',
    'Git',
  ],
}
