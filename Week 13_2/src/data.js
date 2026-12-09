const courseRoot = 'https://vision123-hub.github.io/WebProgramming_Assignment1/';
const repositoryUrl = 'https://github.com/vision123-hub/WebProgramming_Assignment1';

export const projects = [
  {
    id: 'api-applications',
    number: '01',
    category: 'WEB APIS',
    title: 'API applications',
    summary: 'A collection of small browser projects built around web APIs.',
    description:
      'This Week 6 collection explores requesting and presenting data from web APIs through focused browser-based exercises. It represents an early step in making pages respond to real information rather than static content.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Fetch API'],
    image: 'images/api-applications.png',
    imageAlt: 'Screenshot of the Week 6 API applications assignment.',
    assignmentUrl: `${courseRoot}week%206/api-tasks.html`,
    githubUrl: repositoryUrl,
  },
  {
    id: 'book-search',
    number: '02',
    category: 'SEARCH · OPEN LIBRARY',
    title: 'Progressive book search',
    summary: 'A book finder refined through several practical search iterations.',
    description:
      'The Week 7 book-search assignment grew through a series of improvements to search behavior and results. It uses Open Library data and explores how a browser interface can make results easier to browse.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Open Library API'],
    image: 'images/book-search.png',
    imageAlt: 'Screenshot of the Week 7 book-search results.',
    assignmentUrl: `${courseRoot}week%207/search.html`,
    githubUrl: repositoryUrl,
  },
  {
    id: 'form-validation',
    number: '03',
    category: 'FORMS · VALIDATION',
    title: 'Form validation',
    summary: 'A registration form exercise with labels and clear feedback.',
    description:
      'This Week 8 exercise explores form fields, browser validation, and feedback that helps people correct incomplete or invalid information. The work builds on accessible labels and semantic form structure.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Form validation'],
    image: 'images/form-validation.png',
    imageAlt: 'Screenshot of the Week 8 form validation assignment.',
    assignmentUrl: `${courseRoot}week%208%20friday/registration-homework.html`,
    githubUrl: repositoryUrl,
  },
  {
    id: 'accessibility-audit',
    number: '04',
    category: 'ACCESSIBILITY',
    title: 'Accessibility in practice',
    summary: 'A course audit of page structure, navigation, and feedback.',
    description:
      'The Week 9 accessibility work reviews how page structure, keyboard navigation, and feedback affect usability. The project includes an audit report and improvements to the coursework website.',
    technologies: ['HTML', 'Accessibility', 'Lighthouse'],
    image: 'images/accessibility-audit.png',
    imageAlt: 'Screenshot documenting accessibility improvements from Week 9.',
    assignmentUrl: `${courseRoot}week%209/accessibility-report.html`,
    githubUrl: repositoryUrl,
  },
  {
    id: 'performance-review',
    number: '05',
    category: 'PERFORMANCE · SEO',
    title: 'Performance and SEO review',
    summary: 'A review of the details behind a thoughtful, finished page.',
    description:
      'This Week 9 coursework records performance and SEO considerations while iterating on a website. It includes a report and before-and-after evidence from Lighthouse.',
    technologies: ['HTML', 'CSS', 'Lighthouse', 'SEO'],
    image: 'images/performance-review.png',
    imageAlt: 'Screenshot from the Week 9 performance review.',
    assignmentUrl: `${courseRoot}week%209/updated_performance.html`,
    githubUrl: repositoryUrl,
  },
  {
    id: 'github-pages',
    number: '06',
    category: 'GIT · PUBLISHING',
    title: 'Publishing with GitHub Pages',
    summary: 'A practical introduction to source control and publishing.',
    description:
      'The Week 10 assignments introduce Git and GitHub, then apply those tools to publishing a website with GitHub Pages. This portfolio builds on that coursework with a separate routed React application.',
    technologies: ['HTML', 'CSS', 'Git', 'GitHub Pages'],
    image: 'images/github-pages.png',
    imageAlt: 'Screenshot of the Week 10 GitHub Pages assignment.',
    assignmentUrl: `${courseRoot}week%2010_2/github-pages.html`,
    githubUrl: repositoryUrl,
  },
];

export const technologies = [
  ...new Set(projects.flatMap((project) => project.technologies)),
].sort((first, second) => first.localeCompare(second));

export const portfolioFacts = {
  name: 'Vision Parajuli',
  role: 'Computer Science student',
  university: 'Gachon University',
  interests: ['programming', 'web development', 'practical software projects'],
  repositoryUrl,
  courseUrl: courseRoot,
  yearsCoding: null,
};
