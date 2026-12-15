import { CV, EMAIL, LINKEDIN } from '../site.js';
import Cursor from './interactive/Cursor.jsx';

function SiteHeader() {
  return (
    <header className="site-header">
      <div className="bar">
        <a className="wordmark" href="index.html"><span className="mark" aria-hidden="true">FY</span>Farhan Yusoff</a>
        <nav className="site-nav" aria-label="Main">
          <a href="index.html">Home</a>
          <a href="index.html#case-studies">Case studies</a>
          <a href="index.html#about">About me</a>
          <a href={LINKEDIN} target="_blank" rel="noopener">LinkedIn</a>
        </nav>
      </div>
    </header>
  );
}

function Connect() {
  return (
    <section className="panel connect">
      <span className="eyebrow">Like what you see?</span>
      <h2>Let's talk!</h2>
      <div className="actions center">
        <a className="button" href={CV} download>Download CV</a>
        {' '}
        <a className="button outline" href={`mailto:${EMAIL}`}>Email me</a>
        {' '}
        <a className="button outline" href={LINKEDIN} target="_blank" rel="noopener">LinkedIn</a>
      </div>
      <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
    </section>
  );
}

export default function Layout({ children }) {
  return (
    <>
      <SiteHeader />
      <main>{children}</main>
      <Connect />
      <footer className="site-footer">2026 Farhan Yusoff</footer>
      <Cursor />
    </>
  );
}
