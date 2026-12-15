// A case study on the homepage: its illustrated tile, a label, the title and one line about it.
export default function CaseCard({ href, variant, Tile, eyebrow, title, text }) {
  return (
    <a className={`case-card ${variant}`} href={href}>
      <Tile />
      <span className="eyebrow">{eyebrow}</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </a>
  );
}
