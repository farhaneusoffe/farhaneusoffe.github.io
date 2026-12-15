// A case study on the homepage: its illustrated tile, a label, the title, one line about it and a few facts.
export default function CaseCard({ href, variant, Tile, eyebrow, title, text, facts = [] }) {
  return (
    <a className={`case-card ${variant}`} href={href}>
      <Tile />
      <span className="eyebrow">{eyebrow}</span>
      <h3>{title}</h3>
      <p>{text}</p>
      {facts.length > 0 && (
        <span className="case-facts">
          {facts.map((fact, i) => <span key={i}>{fact}</span>)}
        </span>
      )}
    </a>
  );
}
