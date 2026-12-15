export default function YearbookHeroArt() {
  return (
    <div className="yb-hero" role="img" aria-label="On the left, a year of small moments: a first day, calls, steps and messages as separate figures. An arrow leads to the right, where they become one Yearbook reel on a phone, ending with a card made to share.">
      <i className="yb-old"></i>
      {" "}
      <span className="yb-label l-old">A year of small moments</span>
      <div className="yb-stat c1">
        <b>21 Jan</b>
        <span><i style={{ background: "#12c4dd" }}></i>first day on Circle</span>
      </div>
      <div className="yb-stat c2">
        <b>456</b>
        <span><i style={{ background: "#6fb1f7" }}></i>calls</span>
      </div>
      <div className="yb-stat c3">
        <b>4.3M</b>
        <span><i style={{ background: "#f5a800" }}></i>steps</span>
      </div>
      <div className="yb-stat c4">
        <b>5,240</b>
        <span><i style={{ background: "#a85be3" }}></i>messages</span>
      </div>
      <svg className="yb-arrow" viewBox="0 0 96 48" aria-hidden="true">
        <path d="M4 24h80M66 8l20 16-20 16"></path>
      </svg>
      {" "}
      <svg className="yb-spark s1" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 0c.9 6.6 4.5 10.2 12 12-7.5 1.8-11.1 5.4-12 12-.9-6.6-4.500-10.200-12-12C7.500 10.200 11.100 6.600 12 0z"></path>
      </svg>
      {" "}
      <svg className="yb-spark s2" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 0c.9 6.6 4.5 10.2 12 12-7.5 1.8-11.1 5.4-12 12-.9-6.6-4.500-10.200-12-12C7.500 10.200 11.100 6.600 12 0z"></path>
      </svg>
      {" "}
      <i className="yb-rays"></i>
      {" "}
      <span className="yb-label l-new">One reel, made to share</span>
      <div className="screen p1">
        <img src="assets/yearbook/frame-42.jpg" alt="" />
      </div>
      <div className="screen p2">
        <img src="assets/yearbook/frame-70.jpg" alt="" />
      </div>
    </div>
  );
}
