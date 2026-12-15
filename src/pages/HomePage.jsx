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
      <p className="hello">Hi, <span className="chip"><img src="assets/me/farhan-chip.jpg" alt="" /></span> I'm Farhan</p>
      <h1>
        <span>From brand designer to product lead,</span>
        {" "}
        <span>designing for families.</span>
      </h1>
      <p className="lead">UI/UX Lead at myFirst, where I design Circle, the family app behind myFirst digital devices, and the design system it is built on.</p>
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
            <h2>About me</h2>
            <p>I'm the UI/UX Lead at myFirst. I design Circle, the app that keeps families connected across all our digital devices. I joined designing screens, and over time I took on more of the app until I owned its design.</p>
            <p className="soft">Most days I work closely with the wider team. I shape new features with our product managers, hand developers clickable prototypes they can build from, and look after the design system I built, so design, development and QA all work from the same source. In our design team of four, I also mentor our junior designer.</p>
            <p className="soft">Before product, I spent nine years in graphic design and branding, and it still shapes how I think about hierarchy, type and consistency. These days AI is part of how I work too: I use Codex and Claude to turn Figma designs into working prototypes, then review them in the browser.</p>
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
