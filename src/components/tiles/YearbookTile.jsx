export default function YearbookTile() {
  return (
    <div className="case-tile tile-yearbook" role="img" aria-label="Separate figures for calls, steps and messages on the left, with an arrow to a Yearbook card on a phone and a share card on the right">
      <i className="y-old"></i>
      {" "}
      <i className="rays"></i>
      <div className="y-stat c1">
        <b>456</b>
        <span><i style={{ background: "#6fb1f7" }}></i>calls</span>
      </div>
      <div className="y-stat c2">
        <b>4.3M</b>
        <span><i style={{ background: "#f5a800" }}></i>steps</span>
      </div>
      <div className="y-stat c3">
        <b>5,240</b>
        <span><i style={{ background: "#a85be3" }}></i>messages</span>
      </div>
      <svg className="y-arrow" viewBox="0 0 96 48" aria-hidden="true">
        <path d="M4 24h80M66 8l20 16-20 16"></path>
      </svg>
      {" "}
      <svg className="y-spark" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 0c.9 6.6 4.5 10.2 12 12-7.5 1.8-11.1 5.4-12 12-.9-6.6-4.500-10.200-12-12C7.500 10.200 11.100 6.600 12 0z"></path>
      </svg>
      <div className="screen p1">
        <img src="assets/yearbook/frame-42.jpg" alt="" loading="lazy" />
      </div>
      <div className="screen p2">
        <img src="assets/yearbook/frame-70.jpg" alt="" loading="lazy" />
      </div>
    </div>
  );
}
