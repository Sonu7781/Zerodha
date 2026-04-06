import React from "react";

import Menu from "./Menu";

const TopBar = () => {
  return (
    <div className="topbar-container">
      <div className="indices-container">
        <div className="nifty">
          <p className="index">NIFTY 50</p>
          <p className="index-points" style={{ color: "#4caf50" }}>22,462.00 </p>
          <p className="percent" style={{ color: "#4caf50" }}>+0.52%</p>
        </div>
        <div className="sensex">
          <p className="index">SENSEX</p>
          <p className="index-points" style={{ color: "#ff5722" }}>73,876.82</p>
          <p className="percent" style={{ color: "#ff5722" }}>-0.12%</p>
        </div>
      </div>

      <Menu />
    </div>
  );
};

export default TopBar;
