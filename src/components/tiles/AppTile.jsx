export default function AppTile() {
  return (
    <div className="case-tile tile-app" role="img" aria-label="A phone showing the Circle home map with three children as photo pins. Around it: an alert that Hannah has arrived at school, and buttons to call or video call Andrew">
      <i className="roads"></i>
      <div className="screen">
        <img src="assets/screens/old-map.jpg" alt="" loading="lazy" />
        {" "}
        <span className="ca-pin k1 on">
          <img src="assets/tiles/avatar-andrew.png" alt="" />
        </span>
        {" "}
        <span className="ca-pin k2">
          <img src="assets/tiles/kid-emily.png" alt="" />
        </span>
        {" "}
        <span className="ca-pin k3">
          <img src="assets/tiles/avatar-hannah.png" alt="" />
        </span>
      </div>
      <div className="float f-alert">
        <img src="assets/tiles/avatar-hannah.png" alt="" />
        <div>
          <b>Hannah has arrived school</b>
          <small>5 minutes ago</small>
        </div>
      </div>
      <div className="float f-call">
        <img src="assets/tiles/avatar-andrew.png" alt="" />
        <div>
          <b>Andrew</b>
          <small>Online</small>
        </div>
        <i className="c-voice">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.200-2.200a1 1 0 0 1 1-.25c1.150.400 2.350.600 3.600.600a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1c0 1.250.200 2.450.600 3.600a1 1 0 0 1-.25 1z"></path>
          </svg>
        </i>
        <i className="c-video">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M17 10.5V7a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3.500l4 4v-11z"></path>
          </svg>
        </i>
      </div>
      <img className="f-momoji m1" src="assets/momoji/small/Star Eyes.gif" alt="" />
      {" "}
      <img className="f-momoji m2" src="assets/momoji/small/Tears of Joy.gif" alt="" />
    </div>
  );
}
