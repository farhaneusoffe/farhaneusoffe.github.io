import AppTile from '../components/tiles/AppTile.jsx';
import SystemTile from '../components/tiles/SystemTile.jsx';
import MinoTile from '../components/tiles/MinoTile.jsx';
import YearbookTile from '../components/tiles/YearbookTile.jsx';
import GraphicTile from '../components/tiles/GraphicTile.jsx';
import CaseCard from '../components/CaseCard.jsx';
import { CV, LINKEDIN } from '../site.js';

const CASES = [
  {
    href: 'app.html',
    variant: 'c-app',
    Tile: AppTile,
    eyebrow: 'Mobile application',
    title: 'Circle app',
    text: 'The family app behind myFirst digital devices: location, chat and sharing in one place.',
    facts: [<><b>100K+</b> downloads on Google Play</>, 'IFA Innovation Award 2026 Honoree'],
  },
  {
    href: 'system.html',
    variant: 'c-system',
    Tile: SystemTile,
    eyebrow: 'Design system',
    title: 'Circle Design System',
    text: 'The colours, icons and components every Circle screen is built from, now moving from Figma into code.',
    facts: ['Figma to code, in progress', <><b>486</b> icons</>, <><b>13</b> component families</>],
  },
  {
    href: 'mino.html',
    variant: 'c-mino',
    Tile: MinoTile,
    eyebrow: 'AI feature',
    title: 'MinoPedia',
    text: "An AI companion that answers children's questions safely, in words they understand.",
    facts: [<><b>61 to 836</b> parent insights a month after the setup redesign</>],
  },
  {
    href: 'yearbook.html',
    variant: 'c-yearbook',
    Tile: YearbookTile,
    eyebrow: 'Recap experience',
    title: 'Yearbook 2026',
    text: "Circle's first Yearbook: a reel that plays a family's year back to them and ends with a card made to share.",
    facts: ['Every number from real data', <><b>7</b> Circle style badges</>],
  },
  {
    href: 'graphic.html',
    variant: 'c-graphic',
    Tile: GraphicTile,
    eyebrow: '2014 to 2023',
    title: 'Nine years building brands',
    text: 'A small selection of the logos, packaging and campaigns I designed for brands of every size. It is where my eye for product design comes from.',
  },
];

export default function HomePage() {
  return (
    <>
    <section className="panel home-hero">
      <p className="hello"><span className="chip"><img src="assets/me/farhan-chip.jpg" alt="" /></span> Farhan Yusoff<span className="role">UI/UX Lead at myFirst</span></p>
      <h1>
        <span>From brand designer to product lead,</span>
        {" "}
        <span>designing for families.</span>
      </h1>
      <p className="lead">I'm a product designer based in Johor Bahru, Malaysia. I spent nine years in branding before moving into product, and today I design in code, with AI as part of how I work.</p>
      <ul className="hero-proof" aria-label="Highlights">
        <li><b>9 years</b> in graphic design and branding</li>
        <li>Designing in code with AI</li>
        <li>Mentoring a junior designer</li>
      </ul>
      <div className="actions center">
        <a className="button" href="#case-studies">See case studies</a>
        <a className="button outline" href={CV} download>Download CV</a>
      </div>
    </section>
    <section className="section" id="case-studies">
      <div className="wrap">
        <h2 className="center" style={{ marginBottom: "32px" }}>Case studies</h2>
        <div className="case-grid">
          {CASES.map((c) => <CaseCard key={c.href} {...c} />)}
        </div>
      </div>
    </section>
    <section className="section" id="about">
      <div className="wrap">
        <div className="about">
          <div>
            <h2>A bit about me</h2>
            <p>I started out in 2014 as a graphic designer. For nine years, I made logos, packaging and campaigns for all kinds of brands, from pharmacies to restaurants.</p>
            <p className="soft">In 2023, I joined myFirst as a UI designer, mostly just doing the pixels. Bit by bit, I took on more of Circle, until the whole app was mine to look after. That's how I became UI/UX Lead.</p>
            <p className="soft">These days, my product manager and I shape every new feature together, and I lead the design. I hand our developers prototypes they can click through, and I'm moving our design system from Figma into real code, so we all build from the same parts. Yearbook 2026 was the first project I designed fully in code.</p>
            <p className="soft">Branding still shapes how I look at a screen: the hierarchy, the type, the little things that should match. AI is part of how I work now too. I use Codex and Claude to turn my Figma designs into working prototypes, then review them in the browser. We're a design team of four, and I mentor our junior designer.</p>
            <p className="signoff">Thanks for stopping by.<span>Farhan</span></p>
            <div className="actions" style={{ marginTop: "32px" }}>
              <a className="button" href={CV} download>Download CV</a>
              <a className="button outline" href={LINKEDIN} target="_blank" rel="noopener">LinkedIn</a>
            </div>
            <ul className="plain-list" style={{ marginTop: "32px" }}>
              <li>IFA Innovation Award 2026, Circle app <span>Honoree</span></li>
              <li>Work shown at CES <span>2025, 2026</span></li>
              <li>myFirst Outstanding Team Member <span>2024</span></li>
            </ul>
          </div>
          <div className="stack-48">
            <img className="about-photo" src="assets/me/farhan.jpg" alt="Farhan Yusoff leaning on a railing in front of a green lawn" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
