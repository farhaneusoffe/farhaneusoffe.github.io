import Gallery from '../components/interactive/Gallery.jsx';

// Each picture opens full size, so the link and the thumbnail use the same file.
const GROUPS = [
  {
    title: "Logos",
    items: [
      { src: "assets/graphic/logo-superbig.jpg?v=20261211233815", alt: "Superbig Pharmacy logo, a shield with the letters S and B", caption: { name: "Superbig Pharmacy", kind: "Pharmacy" } },
      { src: "assets/graphic/logo-captain-medika.jpg?v=20261211233815", alt: "Captain Medika logo, a heart drawn as one line", caption: { name: "Captain Medika", kind: "Healthcare" } },
      { src: "assets/graphic/logo-crunchtime.jpg?v=20261211233815", alt: "Crunchtime chips logo in bold red and orange lettering", caption: { name: "Crunchtime", kind: "Food" } },
      { src: "assets/graphic/logo-amalina.jpg?v=20261211233815", alt: "Amalina Restoran logo, lettering over a banana leaf", caption: { name: "Amalina Restoran", kind: "Restaurant" } },
      { src: "assets/graphic/logo-sanggul-event.jpg?v=20261211233815", alt: "Sanggul Event logo, a white S in a black circle", caption: { name: "Sanggul Event", kind: "Events" } },
      { src: "assets/graphic/logo-naturel-skin.jpg?v=20261211233815", alt: "Naturel Skin logo with a green leaf", caption: { name: "Naturel Skin", kind: "Skincare" } },
    ],
  },
  {
    title: "Packaging and print",
    items: [
      { src: "assets/graphic/pack-soleha-stickers.jpg", alt: "Round label stickers for Soleha Rafiee" },
      { src: "assets/graphic/pack-anxamin.jpg", alt: "Anxamin supplement bottle and box" },
      { src: "assets/graphic/pack-be-dara.jpg", alt: "Be Dara cleanser bottle and label for Maleeqa" },
      { src: "assets/graphic/pack-milkalicious.jpg", alt: "Milkalicious drink box for Maleeqa" },
      { src: "assets/graphic/pack-cookies.jpg", alt: "Cookie pouches for Soleha Rafiee" },
      { src: "assets/graphic/print-anxiety-ebook.jpg", alt: "Covers for a series of ebooks about anxiety" },
    ],
  },
  {
    title: "Web and social",
    items: [
      { src: "assets/graphic/web-hospital.jpg", alt: "A redesign concept for a hospital pharmacy website" },
      { src: "assets/graphic/social-anxamin.jpg", alt: "Six social media posts for Anxamin" },
      { src: "assets/graphic/social-fragami.jpg", alt: "Four social media posts for Fragami" },
    ],
  },
].map((group) => ({ ...group, items: group.items.map((item) => ({ ...item, href: item.src })) }));

export default function GraphicPage() {
  return (
    <>
    <section className="panel cs-hero" style={{ paddingBottom: "96px" }}>
      <div className="narrow center">
        <span className="eyebrow">2014 to 2023</span>
        <h1 style={{ marginBottom: "16px" }}>Graphic and branding</h1>
        <p className="lead">Before product design, I spent nine years making logos, packaging and campaigns for brands of every size. I designed a lot in that time, and this is a small selection of it. It is where my eye for hierarchy, type and consistency comes from.</p>
      </div>
    </section>
    <section className="section" style={{ paddingTop: "0" }}>
      <div className="wrap">
        <Gallery groups={GROUPS} />
      </div>
    </section>
    </>
  );
}
