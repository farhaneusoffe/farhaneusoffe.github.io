export default function MinoTile() {
  return (
    <div className="case-tile tile-mino" role="img" aria-label="A child and his questions on the left, and Mino beside a phone showing his answer on the right">
      <i className="m-old"></i>
      {" "}
      <span className="m-q q1">Can I pet a tiger?</span>
      {" "}
      <span className="m-q q2">Tell me a funny story</span>
      {" "}
      <span className="m-q q3">How to be a firefighter</span>
      {" "}
      <img className="m-kid" src="assets/tiles/avatar-andrew.png" alt="" />
      {" "}
      <span className="m-mark k1" aria-hidden="true">?</span>
      <span className="m-mark k2" aria-hidden="true">?</span>
      <span className="m-mark k3" aria-hidden="true">?</span>
      <span className="m-mark k4" aria-hidden="true">?</span>
      {" "}
      <svg className="spark s1" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 0c.9 6.6 4.5 10.2 12 12-7.5 1.8-11.1 5.4-12 12-.9-6.6-4.500-10.200-12-12C7.500 10.200 11.100 6.600 12 0z"></path>
      </svg>
      {" "}
      <svg className="spark s2" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 0c.9 6.6 4.5 10.2 12 12-7.5 1.8-11.1 5.4-12 12-.9-6.6-4.500-10.200-12-12C7.500 10.200 11.100 6.600 12 0z"></path>
      </svg>
      <div className="screen">
        <img src="assets/minopedia/answered.png" alt="" loading="lazy" />
      </div>
      <img className="mino" src="assets/tiles/mino.svg" alt="" />
    </div>
  );
}
