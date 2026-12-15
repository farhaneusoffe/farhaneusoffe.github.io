export default function SystemTile() {
  return (
    <div className="case-tile tile-system" role="img" aria-label="Design system pieces in a design file on the left, with an arrow to the same system running as real code in a browser on the right">
      <i className="t-old"></i>
      <div className="t-piece t-colours">
        <i style={{ background: "#8246AF" }}></i>
        <i style={{ background: "#A85BE3" }}></i>
        <i style={{ background: "#00B5E2" }}></i>
        <i style={{ background: "#78BE20" }}></i>
        <i style={{ background: "#FFB81C" }}></i>
        <i style={{ background: "#FF4757" }}></i>
      </div>
      <div className="t-piece t-type">
        <b>Aa</b>
        <span>Inter</span>
      </div>
      <div className="t-piece t-select">
        <div className="sel">
          <span>Save</span>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
        </div>
      </div>
      <svg className="t-arrow" viewBox="0 0 96 48" aria-hidden="true">
        <path d="M4 24h80M66 8l20 16-20 16"></path>
      </svg>
      {" "}
      <svg className="t-spark" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 0c.9 6.6 4.5 10.2 12 12-7.5 1.8-11.1 5.4-12 12-.9-6.6-4.500-10.200-12-12C7.500 10.200 11.100 6.600 12 0z"></path>
      </svg>
      <div className="t-browser">
        <div className="t-bar">
          <i></i>
          <i></i>
          <i></i>
        </div>
        <img src="assets/ds/coded-reference.png" alt="" loading="lazy" />
      </div>
      <pre className="t-code"><span>{":root"}</span>{" {\n  "}<b>{"--brand"}</b>{": "}<u>{"#8246af"}</u>{";\n  "}<b>{"--surface"}</b>{": "}<u>{"#f3f3f3"}</u>{";\n  "}<b>{"--ink"}</b>{": "}<u>{"#0c0c0c"}</u>{";\n}"}</pre>
    </div>
  );
}
