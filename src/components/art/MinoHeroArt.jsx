export default function MinoHeroArt() {
  return (
    <div className="mp-hero" role="img" aria-label="Three steps from left to right. First, a child asks Mino questions such as Can I pet a tiger. Second, Mino answers with a story on a phone. Third, a parent sees the topics their child cares about and what Mino noticed.">
      <i className="mp-old"></i>
      {" "}
      <span className="mp-label l1"><b>1</b>A child asks</span>
      {" "}
      <span className="mp-q q1">Can I pet a tiger?</span>
      {" "}
      <span className="mp-q q2">Tell me a funny story</span>
      {" "}
      <span className="mp-q q3">How to be a firefighter</span>
      {" "}
      <img className="mp-kid" src="assets/tiles/avatar-andrew.png" alt="" />
      {" "}
      <svg className="mp-arrow a1" viewBox="0 0 96 48" aria-hidden="true">
        <path d="M4 24h80M66 8l20 16-20 16"></path>
      </svg>
      {" "}
      <span className="mp-label l2"><b>2</b>Mino answers</span>
      <div className="screen">
        <img src="assets/minopedia/answered.png" alt="" />
      </div>
      <img className="mp-mino" src="assets/tiles/mino.svg" alt="" />
      {" "}
      <svg className="mp-spark s1" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 0c.9 6.6 4.5 10.2 12 12-7.5 1.8-11.1 5.4-12 12-.9-6.6-4.500-10.200-12-12C7.500 10.200 11.100 6.600 12 0z"></path>
      </svg>
      {" "}
      <svg className="mp-spark s2" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 0c.9 6.6 4.5 10.2 12 12-7.5 1.8-11.1 5.4-12 12-.9-6.6-4.500-10.200-12-12C7.500 10.200 11.100 6.600 12 0z"></path>
      </svg>
      {" "}
      <svg className="mp-arrow a2" viewBox="0 0 96 48" aria-hidden="true">
        <path d="M4 24h80M66 8l20 16-20 16"></path>
      </svg>
      {" "}
      <span className="mp-label l3"><b>3</b>A parent sees what matters</span>
      <div className="mp-card c-topics">
        <small>Topics Andrew cares about</small>
        <div>
          <i>Skateboard</i>
          <i>Animals</i>
          <i>Swimming</i>
          <i>Friends</i>
        </div>
      </div>
      <div className="mp-card c-insight">
        <b>Social Growth</b>
        <p>Andrew made 4 new friends this week.</p>
      </div>
      <div className="mp-card c-tone">
        <small>Personality</small>
        <span>Fun and playful</span>
      </div>
    </div>
  );
}
