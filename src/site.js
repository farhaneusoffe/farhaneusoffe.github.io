// Every page of the site, with what goes in its <head>. The build writes one HTML file per entry.
export const SITE_URL = 'https://farhaneusoffe.github.io/';
export const SHARE_IMAGE = SITE_URL + 'assets/me/share.jpg';
export const CV = 'assets/me/Farhan_Yusoff_Resume_2026.pdf';
export const EMAIL = 'nadzmifarhan@gmail.com';
export const LINKEDIN = 'https://www.linkedin.com/in/farhan-yusoff';

export const pages = [
  {
    file: 'index.html',
    component: 'HomePage',
    title: 'Farhan Yusoff, UI/UX Lead',
    description: 'Farhan Yusoff, UI/UX Lead at myFirst. Case studies on the Circle family app, its design system, MinoPedia and Yearbook 2026.',
    theme: '',
  },
  {
    file: 'app.html',
    component: 'AppPage',
    title: 'Circle app, Farhan Yusoff',
    description: 'Case study: Circle, the family app behind myFirst digital devices, with location, chat and sharing in one place.',
    theme: 't-app',
  },
  {
    file: 'system.html',
    component: 'SystemPage',
    title: 'Circle Design System, Farhan Yusoff',
    description: 'Case study: the Circle Design System, built in Figma and now moving into real code.',
    theme: 't-system',
  },
  {
    file: 'mino.html',
    component: 'MinoPage',
    title: 'MinoPedia, Farhan Yusoff',
    description: "Case study: MinoPedia, an AI companion that answers children's questions safely, and the setup redesign that took parent insights from 61 to 836 a month.",
    theme: 't-mino',
  },
  {
    file: 'yearbook.html',
    component: 'YearbookPage',
    title: 'Yearbook 2026, Farhan Yusoff',
    description: 'Case study: Yearbook 2026, the first yearly recap in the Circle app, built on real data.',
    theme: 't-yearbook',
  },
  {
    file: 'graphic.html',
    component: 'GraphicPage',
    title: 'Graphic and branding, Farhan Yusoff',
    description: 'A selection of logos, packaging, print and social work by Farhan Yusoff, from 2014 to 2023.',
    theme: '',
  },
];

export const pageUrl = (page) => SITE_URL + (page.file === 'index.html' ? '' : page.file);
