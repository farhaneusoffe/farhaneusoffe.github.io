import { Fragment, useRef, useState } from 'react';

// Groups of work. A picture opens full size in a pop-up over a dark backdrop, with previous and next.
export default function Gallery({ groups }) {
  const dialog = useRef(null);
  const all = groups.flatMap((g) => g.items);
  // Nothing is shown until a picture is opened, so the pop-up loads no image before then.
  const [at, setAt] = useState(-1);
  const current = at >= 0 ? all[at] : null;

  const show = (i) => setAt((i + all.length) % all.length);
  const open = (event, item) => {
    if (!dialog.current || !dialog.current.showModal) return; // no pop-up support: let the link open the picture
    event.preventDefault();
    show(all.indexOf(item));
    dialog.current.showModal();
  };

  const link = (item) => (
    <a href={item.href} onClick={(e) => open(e, item)}>
      <img src={item.src} alt={item.alt} loading="lazy" />
    </a>
  );

  return (
    <>
      {groups.map((group) => (
        <div className="g-group" key={group.title}>
          <span className="eyebrow">{group.title}</span>
          <div className="g-grid">
            {group.items.map((item) =>
              item.caption ? (
                <figure className="g-item" key={item.href}>
                  {link(item)}
                  <figcaption><b>{item.caption.name}</b><span>{item.caption.kind}</span></figcaption>
                </figure>
              ) : (
                <Fragment key={item.href}>{link(item)}</Fragment>
              ),
            )}
          </div>
        </div>
      ))}
      <dialog
        className="viewer"
        aria-label="Image preview"
        ref={dialog}
        onClick={(e) => { if (e.target === dialog.current) dialog.current.close(); }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') show(at - 1);
          if (e.key === 'ArrowRight') show(at + 1);
        }}
      >
        <button type="button" className="viewer-close" aria-label="Close preview" onClick={() => dialog.current.close()}>×</button>
        <button type="button" className="viewer-nav prev" aria-label="Previous image" onClick={() => show(at - 1)}>‹</button>
        <img src={current ? current.href : undefined} alt={current ? current.alt : ''} />
        <button type="button" className="viewer-nav next" aria-label="Next image" onClick={() => show(at + 1)}>›</button>
        <p className="viewer-cap">{current ? `${current.alt}  (${at + 1} of ${all.length})` : ''}</p>
      </dialog>
    </>
  );
}
