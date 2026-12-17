import SystemHeroArt from '../components/art/SystemHeroArt.jsx';
import DarkModeProof from '../components/sections/DarkModeProof.jsx';

export default function SystemPage() {
  return (
    <>
    <section className="panel cs-hero">
      <div className="grid">
        <div>
          <span className="eyebrow">Circle Design System</span>
          <h1>A design system that lives in code, not only in Figma</h1>
          <p className="lead">I built the Circle Design System in Figma. Now I am moving it into real code, with AI as part of how I build, so designers and developers work from the same parts.</p>
        </div>
        <div className="hero-result">
          <strong className="words">Figma <small>to</small> code</strong>
          <span>moving the whole library, in progress</span>
          <dl>
            <dt>Role</dt>
            <dd>Built and maintain it</dd>
            <dt>Since</dt>
            <dd>2025</dd>
            <dt>Library</dt>
            <dd>486 icons, 13 component families</dd>
          </dl>
        </div>
      </div>
      <div className="wrap">
        <SystemHeroArt />
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <div className="narrow">
          <span className="eyebrow">What I am doing now</span>
          <h3>Moving the system from Figma into code</h3>
          <p className="soft">Figma shows what a component looks like. Code shows how it behaves. I am rebuilding the Circle Design System in real code. The coded reference now covers all six foundations and all 13 components.</p>
        </div>
        <figure className="evidence shot" style={{ marginTop: "32px" }}>
          <img src="assets/ds/coded-colour.png" width="1760" height="1100" alt="The Colour page of the coded Circle Design System: a table of colour roles with their names, values and what each is used for" loading="lazy" />
          <figcaption>Colour roles in the coded reference, each with its name, value and use.</figcaption>
        </figure>
        <div className="layers steps" style={{ marginTop: "32px" }}>
          <div className="layer">
            <span className="eyebrow">Today</span>
            <h4>Figma library</h4>
            <p>Designers draw the parts, developers rebuild them, and the two copies drift apart.</p>
          </div>
          <svg className="lay-arrow" viewBox="0 0 48 24" aria-hidden="true">
            <path d="M2 12h40M32 4l10 8-10 8"></path>
          </svg>
          <div className="layer now">
            <span className="eyebrow">In progress</span>
            <h4>Rebuilding in code</h4>
            <p>The same tokens and components rebuilt in code, in light and dark.</p>
          </div>
          <svg className="lay-arrow" viewBox="0 0 48 24" aria-hidden="true">
            <path d="M2 12h40M32 4l10 8-10 8"></path>
          </svg>
          <div className="layer">
            <span className="eyebrow">The goal</span>
            <h4>One system in code</h4>
            <p>Designers and developers share one set of parts, and I can design and review real screens in the browser.</p>
          </div>
        </div>
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <div className="narrow">
          <span className="eyebrow">Latest update</span>
          <h3>Guidelines on every page, live components beside them</h3>
          <p className="soft">Every page now has guidelines: when and how to use the part, with do and don't examples. Each of the 13 component pages also has a Playground tab that shows the real coded component in each of its states.</p>
        </div>
        <div className="shot-pair" style={{ marginTop: "32px" }}>
          <figure className="evidence shot">
            <img src="assets/ds/coded-guidelines.png" width="1760" height="1100" alt="The Guidelines tab of the Button page: how to choose a button style, with a do example of Cancel beside Save and a don't example of two primary buttons side by side" loading="lazy" />
            <figcaption>Guidelines: when to use each style, with do and don't examples.</figcaption>
          </figure>
          <figure className="evidence shot">
            <img src="assets/ds/coded-playground.png" width="1760" height="1100" alt="The Playground tab of the Button page: live coded primary and secondary buttons in active, disabled and destructive states" loading="lazy" />
            <figcaption>Playground: the coded button in each of its states.</figcaption>
          </figure>
        </div>
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <div className="statement">
          <span className="eyebrow">Where it began, in Figma</span>
          <h3>Circle's screens were drawn over several years, by hand. Nothing knew what it was meant to be.</h3>
        </div>
        <div className="ds-hero" style={{ marginTop: "32px" }} role="img" aria-label="A Circle screen in the centre, surrounded by the design system pieces it is built from: colour swatches, a type sample, a spacing scale, a button, icons, a light and dark pair and an input field">
          <div className="kit k-colours">
            <i style={{ background: "#8246AF" }}></i>
            <i style={{ background: "#A85BE3" }}></i>
            <i style={{ background: "#00B5E2" }}></i>
            <i style={{ background: "#78BE20" }}></i>
            <i style={{ background: "#FFB81C" }}></i>
            <i style={{ background: "#FF4757" }}></i>
          </div>
          <div className="kit k-type">
            <b>Aa</b>
            <span>Inter</span>
          </div>
          <div className="kit k-space">
            <i style={{ width: "10%" }}></i>
            <i style={{ width: "16%" }}></i>
            <i style={{ width: "22%" }}></i>
            <i style={{ width: "30%" }}></i>
          </div>
          <div className="kit k-button">
            <span>Save</span>
          </div>
          <div className="screen">
            <img src="assets/ds/settings-light.jpg" alt="" />
          </div>
          <div className="kit k-icons">
            <img src="assets/icons/menu-alarm.svg" alt="" />
            <img src="assets/icons/menu-calendar.svg" alt="" />
            <img src="assets/icons/menu-camera.svg" alt="" />
            <img src="assets/icons/menu-gallery.svg" alt="" />
            <img src="assets/icons/menu-contacts.svg" alt="" />
            <img src="assets/icons/menu-bluetooth.svg" alt="" />
          </div>
          <div className="kit k-modes">
            <i></i>
            <i></i>
          </div>
          <div className="kit k-input">
            <img src="assets/ds/input/filled.png" alt="" />
          </div>
        </div>
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <div className="narrow">
          <span className="eyebrow">Where it started</span>
          <h3>Three problems, three fixes</h3>
          <p className="soft">Before building anything, I went through the existing screens and wrote down what kept going wrong. Each problem became one part of the system.</p>
        </div>
        <div className="cards fixes" style={{ marginTop: "32px" }}>
          <div className="card">
            <h4>Colours typed in by hand</h4>
            <p>The same purple existed as several slightly different values, and dark mode was out of reach.</p>
            <p className="fix"><b>Fixed by</b> colour tokens named for their job.</p>
          </div>
          <div className="card">
            <h4>Icons in mixed weights</h4>
            <p>Icons had been drawn at different times, so a row of them never looked like one set.</p>
            <p className="fix"><b>Fixed by</b> redrawing every outline icon to one line weight.</p>
          </div>
          <div className="card">
            <h4>Copies of copies</h4>
            <p>The same button or list row lived as local copies in many files, each a little different.</p>
            <p className="fix"><b>Fixed by</b> one library that is the only home of each component.</p>
          </div>
        </div>
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <div className="narrow">
          <span className="eyebrow">How it is organised</span>
          <h3>Small decisions feed bigger ones</h3>
          <p className="soft">Foundations are decided once. Components are built only from foundations. Screens are built only from components. A change at the left flows to everything on the right.</p>
        </div>
        <div className="layers" style={{ marginTop: "32px" }}>
          <div className="layer">
            <span className="eyebrow">Foundations</span>
            <div className="mini-sw">
              <i style={{ background: "#8246AF" }}></i>
              <i style={{ background: "#A85BE3" }}></i>
              <i style={{ background: "#00B5E2" }}></i>
              <i style={{ background: "#78BE20" }}></i>
              <i style={{ background: "#FFB81C" }}></i>
              <i style={{ background: "#FF4757" }}></i>
            </div>
            <div className="mini-row">
              <b className="aa">Aa</b>
              <div className="mini-space">
                <i style={{ width: "8px", height: "8px" }}></i>
                <i style={{ width: "16px", height: "16px" }}></i>
                <i style={{ width: "24px", height: "24px" }}></i>
                <i style={{ width: "32px", height: "32px" }}></i>
              </div>
            </div>
            <div className="mini-icons">
              <img src="assets/icons/menu-alarm.svg" alt="" />
              <img src="assets/icons/menu-calendar.svg" alt="" />
              <img src="assets/icons/menu-camera.svg" alt="" />
              <img src="assets/icons/menu-gallery.svg" alt="" />
            </div>
            <p>Colour, type, spacing and icons.</p>
          </div>
          <svg className="lay-arrow" viewBox="0 0 48 24" aria-hidden="true">
            <path d="M2 12h40M32 4l10 8-10 8"></path>
          </svg>
          <div className="layer">
            <span className="eyebrow">Components</span>
            {" "}
            <img className="mini-comp" src="assets/ds/input/filled.png" alt="" />
            {" "}
            <span className="mini-btn">Save</span>
            {" "}
            <img className="mini-comp" src="assets/screens/tabbar-new.png" alt="" />
            <p>Inputs, buttons, lists, bars and more.</p>
          </div>
          <svg className="lay-arrow" viewBox="0 0 48 24" aria-hidden="true">
            <path d="M2 12h40M32 4l10 8-10 8"></path>
          </svg>
          <div className="layer">
            <span className="eyebrow">Screens</span>
            <div className="mini-screens">
              <div className="screen ">
                <img src="assets/ds/settings-light.jpg" alt="The parent Settings screen in light mode" loading="lazy" />
              </div>
              <div className="screen ">
                <img src="assets/ds/settings-dark.jpg" alt="The parent Settings screen in dark mode" loading="lazy" />
              </div>
            </div>
            <p>Every Circle screen, in light and dark.</p>
          </div>
        </div>
        <p className="soft center" style={{ marginTop: "24px", fontSize: "14px", lineHeight: "20px" }}>In Figma this is three files: one for the library, one where design happens, and one that holds only what is ready for developers.</p>
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <div className="narrow">
          <span className="eyebrow">Foundations</span>
          <h3>The few rules everything follows</h3>
        </div>
        <div className="found" style={{ marginTop: "32px" }}>
          <div className="card">
            <h4>Colour</h4>
            <div className="mini-sw big">
              <i style={{ background: "#8246AF" }} title="Brand purple #8246AF"></i>
              <i style={{ background: "#A85BE3" }} title="Purple variant #A85BE3"></i>
              <i style={{ background: "#00B5E2" }} title="Blue tech #00B5E2"></i>
              <i style={{ background: "#78BE20" }} title="Brand green #78BE20"></i>
              <i style={{ background: "#FFB81C" }} title="Orange joy #FFB81C"></i>
              <i style={{ background: "#FF4757" }} title="Red #FF4757"></i>
              <i style={{ background: "#0C0C0C" }} title="Neutral dark #0C0C0C"></i>
              <i style={{ background: "#F3F3F3" }} title="Neutral F3 #F3F3F3"></i>
            </div>
            <p>Screens use tokens named for their job. Each token points to one colour in light and another in dark.</p>
          </div>
          <div className="card">
            <h4>Type</h4>
            <b className="aa big">Aa</b>
            <p>Inter throughout, in a short scale of sizes.</p>
          </div>
          <div className="card">
            <h4>Spacing</h4>
            <div className="mini-space big">
              <i style={{ width: "8px", height: "8px" }}></i>
              <i style={{ width: "16px", height: "16px" }}></i>
              <i style={{ width: "24px", height: "24px" }}></i>
              <i style={{ width: "32px", height: "32px" }}></i>
              <i style={{ width: "48px", height: "48px" }}></i>
            </div>
            <p>Every gap, size and corner is a multiple of 4.</p>
          </div>
        </div>
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <div className="narrow">
          <span className="eyebrow">In use</span>
          <h3>A real screen, taken apart</h3>
          <p className="soft">A child's settings screen has no custom parts. Everything on it comes from the library.</p>
        </div>
        <div className="anatomy" style={{ marginTop: "32px" }}>
          <ul className="callouts left">
            <li style={{ top: "9%" }}>Navigation bar</li>
            <li style={{ top: "37%" }}>Feature icons</li>
            <li style={{ top: "72%" }}>Menu list</li>
          </ul>
          <div className="screen large">
            <img src="assets/screens/child-settings.jpg" alt="A child's settings screen with a navigation bar, a profile card, six feature icons and a list of settings with toggles" loading="lazy" />
          </div>
          <ul className="callouts right">
            <li style={{ top: "18%" }}>Profile card</li>
            <li style={{ top: "58%" }}>Menu icons</li>
            <li style={{ top: "65%" }}>Toggle</li>
          </ul>
        </div>
      </div>
    </section>
    <DarkModeProof />
    <section className="section">
      <div className="wrap">
        <div className="narrow">
          <span className="eyebrow">Keeping it alive</span>
          <h3>Every change is written down</h3>
          <p className="soft">Each page of the library carries its own changelog, so anyone can see what changed and when. These are real entries from the input field page.</p>
          <ul className="log">
            <li>
              <time>26 May 2025</time>
              <span>First text, password and number inputs published.</span>
            </li>
            <li>
              <time>27 May 2025</time>
              <span>New input field designed to improve readability and reduce clutter.</span>
            </li>
            <li>
              <time>12 Nov 2026</time>
              <span>New best-practice input fields added.</span>
            </li>
          </ul>
          <p className="soft">Alongside Figma, the system has a coded reference site and a one-page guide for designers, developers, product and QA.</p>
        </div>
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <div className="narrow">
          <span className="eyebrow">Results</span>
          <h3>What the system holds today</h3>
          <p className="soft">I do not have adoption or time-saved figures yet, so these are counts from the library itself.</p>
          <div className="stats four">
            <div className="stat">
              <strong>486</strong>
              <span>icons, in outline, filled and coloured sets</span>
            </div>
            <div className="stat">
              <strong>13</strong>
              <span>component families, from app bars to chat bubbles</span>
            </div>
            <div className="stat">
              <strong>36</strong>
              <span>colour roles, each with a light and a dark value</span>
            </div>
            <div className="stat">
              <strong>19</strong>
              <span>pages of guidelines, from colour to chat bubbles</span>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <div className="more">
          <a href="mino.html">
            <span>Next case study</span>
            <strong>MinoPedia</strong>
          </a>
          <a href="app.html">
            <span>Also see</span>
            <strong>Circle app</strong>
          </a>
        </div>
      </div>
    </section>
    </>
  );
}
