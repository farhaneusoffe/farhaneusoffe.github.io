// A phone screen: one app screenshot inside the phone frame drawn by .screen in site.css.
export default function Screen({ src, alt = '', size = '', lazy = true }) {
  return (
    <div className={`screen ${size}`}>
      <img src={src} alt={alt} loading={lazy ? 'lazy' : undefined} />
    </div>
  );
}
