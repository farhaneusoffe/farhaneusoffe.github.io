export default function AppHeroArt() {
  return (
    <div className="ca-hero" role="img" aria-label="One large phone showing the Circle home map, with three children as photo pins. Pieces of the app are pulled out around it. On the left: Andrew's pin with the note Music class, now, and an alert that Hannah has arrived at school. On the right: a chat where Andrew asks if he can play his game after and the parent says yes, but only for a while, and buttons to call or video call him. Momoji stickers float around.">
      <i className="ca-roads"></i>
      {" "}
      <svg className="ca-lines" viewBox="0 0 1000 476" preserveAspectRatio="none" aria-hidden="true">
        <path d="M318 176L452 200M322 334L478 320M668 158L606 176M676 322L606 300"></path>
        <g>
          <circle cx="452" cy="200" r="5"></circle>
          <circle cx="478" cy="320" r="5"></circle>
          <circle cx="606" cy="176" r="5"></circle>
          <circle cx="606" cy="300" r="5"></circle>
        </g>
      </svg>
      {" "}
      <span className="ca-label l1">Know where they are</span>
      <div className="screen">
        <img src="assets/screens/old-map.jpg" alt="" />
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
      <div className="ca-float f-where">
        <span className="big-pin">
          <img src="assets/tiles/avatar-andrew.png" alt="" />
        </span>
        <div>
          <b>Andrew</b>
          <small>Music class, now</small>
        </div>
      </div>
      <div className="ca-float f-alert">
        <img src="assets/tiles/avatar-hannah.png" alt="" />
        <div>
          <b>Hannah has arrived school</b>
          <small>5 minutes ago</small>
        </div>
      </div>
      <span className="ca-label l2">Stay connected</span>
      <div className="ca-float f-chat">
        <span className="bubble them">Can I play my game after?</span>
        <span className="bubble">Yes, but only for a while</span>
      </div>
      <div className="ca-float f-call">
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
      <img className="ca-momoji m1" src="assets/momoji/small/Star Eyes.gif" alt="" />
      {" "}
      <img className="ca-momoji m2" src="assets/momoji/small/Tears of Joy.gif" alt="" />
      {" "}
      <img className="ca-momoji m3" src="assets/momoji/small/rainbow poop.gif" alt="" />
    </div>
  );
}
