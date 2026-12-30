/**
 * ============================================================================
 * PERSONALIZATION FILE — EDIT THIS FILE TO MAKE THE SITE YOUR OWN
 * ============================================================================
 * Owner: Laxmi Narayan Sahu (brand initials: LNS)
 *
 * Everything marked `EDIT:` below is an intentional placeholder because the
 * information was not supplied. Replace those values with verified details.
 * Do not leave placeholder contact details in a public-facing site.
 *
 * The GitHub username below was detected from the authenticated GitHub CLI.
 * ============================================================================
 */

export const profile = {
  name: 'Laxmi Narayan Sahu',
  initials: 'LNS',
  // EDIT: Replace with your real professional title / tagline.
  tagline: 'EDIT: Add your professional title here (e.g., Frontend Developer, CS Student)',
  // EDIT: Replace with a short, factual introduction about yourself.
  shortBio:
    'EDIT: Write 1–2 sentences about your interests, goals, and what you build. Keep it accurate and personal.',
  // EDIT: Replace with your real city / country, or remove this field.
  location: 'EDIT: Add your location',
  // EDIT: Replace with your real email address before sharing the site.
  email: 'EDIT: your-email@example.com',
  // EDIT: Replace with your real phone number, or remove this field.
  phone: 'EDIT: Add your phone number',
  // Verified from `gh api user --jq .login` on this machine.
  githubUsername: 'laxminarayan999',
  githubUrl: 'https://github.com/laxminarayan999',
  // EDIT: Replace with your real LinkedIn profile URL.
  linkedinUrl: 'EDIT: Add your LinkedIn URL',
  // EDIT: Replace with your real X / Twitter or other social URL.
  otherSocialUrl: 'EDIT: Add another social profile URL',
  // EDIT: Replace public/Laxmi-Narayan-Sahu-Resume-TEMPLATE.pdf with your real resume,
  // then update this path (e.g. '/futuristic-developer-portfolio/Laxmi-Narayan-Sahu-Resume.pdf').
  resumeFile: 'Laxmi-Narayan-Sahu-Resume-TEMPLATE.pdf',
  resumeIsTemplate: true,
}

export const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/skills', label: 'Skills' },
  { path: '/projects', label: 'Projects' },
  { path: '/resume', label: 'Resume' },
  { path: '/contact', label: 'Contact' },
]

/**
 * EDIT: Replace each placeholder entry with your real, verified information.
 * Every item below is intentionally generic and labeled so nothing is invented.
 */
export const editableSections = {
  about: [
    {
      label: 'EDIT: Your Background',
      text: 'Add a short, factual paragraph about your background, education, or journey so far.',
    },
    {
      label: 'EDIT: Your Focus',
      text: 'Describe the areas of development or technology you are currently exploring.',
    },
  ],
  skillGroups: [
    {
      title: 'EDIT: Languages',
      items: ['Add a language you know'],
    },
    {
      title: 'EDIT: Frameworks & Tools',
      items: ['Add a framework or tool you use'],
    },
    {
      title: 'EDIT: Other Strengths',
      items: ['Add a verified skill'],
    },
  ],
  projects: [
    {
      number: '01',
      title: 'EDIT: Your First Project',
      summary: 'Describe what this project does, the problem it solves, and your role in building it.',
      tags: ['EDIT: Tech stack'],
      link: '',
    },
    {
      number: '02',
      title: 'EDIT: Your Second Project',
      summary: 'Add a link to the live demo or repository once the project is ready to share.',
      tags: ['EDIT: Tech stack'],
      link: '',
    },
    {
      number: '03',
      title: 'EDIT: Your Third Project',
      summary: 'Include screenshots or a short case study to show your work clearly.',
      tags: ['EDIT: Tech stack'],
      link: '',
    },
  ],
  resume: [
    {
      title: 'EDIT: Education',
      text: 'Add your institution, degree / program, and dates only after confirming the details.',
    },
    {
      title: 'EDIT: Experience',
      text: 'Add internships, freelance work, or volunteer roles with accurate dates and descriptions.',
    },
    {
      title: 'EDIT: Certifications & Achievements',
      text: 'List verified certifications, awards, or milestones — or remove this section if not applicable.',
    },
  ],
}
