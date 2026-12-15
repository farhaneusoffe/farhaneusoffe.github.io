import YearbookHeroArt from '../components/art/YearbookHeroArt.jsx';
import ReelPlayer from '../components/interactive/ReelPlayer.jsx';

export default function YearbookPage() {
  return (
    <>
    <section className="panel cs-hero">
      <div className="grid">
        <div>
          <span className="eyebrow">Yearbook 2026</span>
          <h1>A family's year on Circle, played back</h1>
          <p className="lead">Circle's first Yearbook, and my first project designed fully in code: a short reel of the calls, the steps, the messages and the day they joined. It ends with a card made to be shared.</p>
        </div>
        <div className="hero-result">
          <strong className="words">Real data</strong>
          <span>every number in the reel comes from what the app can actually count</span>
          <dl>
            <dt>Role</dt>
            <dd>UI/UX Lead</dd>
            <dt>Year</dt>
            <dd>2026, the first Yearbook</dd>
            <dt>Made in</dt>
            <dd>Code, from the first screen</dd>
            <dt>Status</dt>
            <dd>Handed off to developers</dd>
          </dl>
        </div>
      </div>
      <div className="wrap">
        <YearbookHeroArt />
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <div className="statement">
          <span className="eyebrow">The idea</span>
          <h3>Families use Circle every day. Once a year, the app can show them what all those small moments added up to.</h3>
        </div>
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <div className="narrow">
          <span className="eyebrow">The solution</span>
          <h3>One fact per card, said in one line</h3>
        </div>
      </div>
      <div className="features" tabIndex="0" role="group" aria-label="One fact per card, said in one line. Scroll sideways for more.">
        <article className="feature">
          <span className="eyebrow">Your first day</span>
          <p>The day a family joined Circle.</p>
          <div className="screen ">
            <img src="assets/yearbook/frame-12.jpg" alt="Yearbook card: your first day" loading="lazy" />
          </div>
        </article>
        <article className="feature">
          <span className="eyebrow">Your calls</span>
          <p>How often they called each other.</p>
          <div className="screen ">
            <img src="assets/yearbook/frame-32.jpg" alt="Yearbook card: your calls" loading="lazy" />
          </div>
        </article>
        <article className="feature">
          <span className="eyebrow">Walking</span>
          <p>The steps the children took together.</p>
          <div className="screen ">
            <img src="assets/yearbook/frame-42.jpg" alt="Yearbook card: walking" loading="lazy" />
          </div>
        </article>
        <article className="feature">
          <span className="eyebrow">Your family's 2026</span>
          <p>How everyone stayed in touch.</p>
          <div className="screen ">
            <img src="assets/yearbook/frame-52.jpg" alt="Yearbook card: your family's year" loading="lazy" />
          </div>
        </article>
        <article className="feature">
          <span className="eyebrow">Your Circle style</span>
          <p>A badge for each person.</p>
          <div className="screen ">
            <img src="assets/yearbook/frame-62.jpg" alt="Yearbook card: Circle style badge" loading="lazy" />
          </div>
        </article>
        <article className="feature">
          <span className="eyebrow">The share card</span>
          <p>A picture made for posting.</p>
          <div className="screen ">
            <img src="assets/yearbook/frame-70.jpg" alt="The Yearbook share card" loading="lazy" />
          </div>
        </article>
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <div className="narrow center">
          <span className="eyebrow">The reel</span>
          <h3>See it play</h3>
        </div>
        <div className="showcase full bare" style={{ marginTop: "32px" }}>
          <ReelPlayer src="assets/video/yearbook.mp4" poster="assets/yearbook/frame-62.jpg" label="The Circle Yearbook 2026 reel" />
        </div>
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <div className="narrow center">
          <span className="eyebrow">Design</span>
          <h3>A badge for everyone</h3>
          <p className="soft">Every person ends the year with a Circle style. Each badge has its own pair of brand colours, so no two look alike.</p>
        </div>
        <div className="badges" style={{ marginTop: "32px" }}>
          <figure><img src="assets/yearbook/getting-started.svg" alt="Getting started badge" loading="lazy" />Getting started</figure>
          <figure><img src="assets/yearbook/chatterbox.svg" alt="The Chatterbox badge" loading="lazy" />The Chatterbox</figure>
          <figure><img src="assets/yearbook/caller.svg" alt="The Caller badge" loading="lazy" />The Caller</figure>
          <figure><img src="assets/yearbook/cheerleader.svg" alt="The Cheerleader badge" loading="lazy" />The Cheerleader</figure>
          <figure><img src="assets/yearbook/storyteller.svg" alt="The Storyteller badge" loading="lazy" />The Storyteller</figure>
          <figure><img src="assets/yearbook/daily-sunshine.svg" alt="Daily Sunshine badge" loading="lazy" />Daily Sunshine</figure>
          <figure><img src="assets/yearbook/family-captain.svg" alt="Family Captain badge" loading="lazy" />Family Captain</figure>
        </div>
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <div className="narrow">
          <span className="eyebrow">Testing and iterations</span>
          <h3>How it got better</h3>
        </div>
        <div style={{ marginTop: "32px" }}>
          <div className="cards">
            <div className="card">
              <h4>Real data first</h4>
              <p>Every number was checked against what the app can really count.</p>
            </div>
            <div className="card">
              <h4>Words that travel</h4>
              <p>Short, literal lines that survive translation.</p>
            </div>
            <div className="card">
              <h4>Circle's own colours</h4>
              <p>The final reel uses only design system colours.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <div className="narrow">
          <span className="eyebrow">Where it stands</span>
          <h3>Handed off to developers</h3>
          <p className="soft">The Yearbook is with the development team now. Because I designed it fully in code, I handed it over as a working build, not a video mock-up. That makes the handover smoother, and it can shorten development, since developers start from working code instead of rebuilding the design from a picture.</p>
          <p className="soft">It has not reached families yet, so there are no results to report. They will be added here once it is live.</p>
        </div>
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <div className="more">
          <a href="app.html">
            <span>Next case study</span>
            <strong>Circle app</strong>
          </a>
          <a href="system.html">
            <span>Also see</span>
            <strong>Circle Design System</strong>
          </a>
        </div>
      </div>
    </section>
    </>
  );
}
