export default function SystemHeroArt() {
  return (
    <div className="shift" role="img" aria-label="On the left, the traditional way: design system pieces sitting in a design file, with a button selected on the canvas. An arrow leads to the right, where the same system runs as real code in a browser, with its colour tokens written as code.">
      <i className="sh-old"></i>
      {" "}
      <span className="sh-label l-old">Traditional: a design file</span>
      <div className="sh-piece o-colours">
        <i style={{ background: "#8246AF" }}></i>
        <i style={{ background: "#A85BE3" }}></i>
        <i style={{ background: "#00B5E2" }}></i>
        <i style={{ background: "#78BE20" }}></i>
        <i style={{ background: "#FFB81C" }}></i>
        <i style={{ background: "#FF4757" }}></i>
      </div>
      <div className="sh-piece o-type">
        <b>Aa</b>
        <span>Inter</span>
      </div>
      <div className="sh-piece o-select">
        <small>Button / Primary</small>
        <div className="sel">
          <span>Save</span>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
        </div>
      </div>
      <div className="sh-piece o-icons">
        <img src="assets/icons/menu-alarm.svg" alt="" />
        <img src="assets/icons/menu-calendar.svg" alt="" />
        <img src="assets/icons/menu-camera.svg" alt="" />
        <img src="assets/icons/menu-gallery.svg" alt="" />
      </div>
      <svg className="sh-arrow" viewBox="0 0 96 48" aria-hidden="true">
        <path d="M4 24h80M66 8l20 16-20 16"></path>
      </svg>
      {" "}
      <svg className="sh-spark s1" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 0c.9 6.6 4.5 10.2 12 12-7.5 1.8-11.1 5.4-12 12-.9-6.6-4.500-10.200-12-12C7.500 10.200 11.100 6.600 12 0z"></path>
      </svg>
      {" "}
      <svg className="sh-spark s2" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 0c.9 6.6 4.5 10.2 12 12-7.5 1.8-11.1 5.4-12 12-.9-6.6-4.500-10.200-12-12C7.500 10.200 11.100 6.600 12 0z"></path>
      </svg>
      {" "}
      <span className="sh-label l-new">Now: real code</span>
      <div className="sh-browser">
        <div className="sh-bar">
          <i></i>
          <i></i>
          <i></i>
          <span>Circle Design System</span>
        </div>
        <img src="assets/ds/coded-reference.png" width="1760" height="1100" alt="" />
      </div>
      <pre className="sh-code"><span>{":root"}</span>{" {\n  "}<b>{"--brand"}</b>{": "}<u>{"#8246af"}</u>{";\n  "}<b>{"--surface"}</b>{": "}<u>{"#f3f3f3"}</u>{";\n  "}<b>{"--ink"}</b>{": "}<u>{"#0c0c0c"}</u>{";\n}"}</pre>
    </div>
  );
}
