import React from "react";

function Team() {
  return (
    <div
      className="container-fluid"
      style={{
        paddingLeft: "24px",
        paddingRight: "24px",
        marginBottom: "80px",
      }}
    >
      {/* Section Title */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "60px auto 40px",
          borderTop: "1px solid #e5e5e5",
          paddingTop: "40px",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "32px", fontWeight: "600" }}>People</h1>
      </div>

      {/* Content */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          gap: "48px",
          fontSize: "18px",
          lineHeight: "1.8",
          color: "#666",
        }}
      >
        {/* Left Profile */}
        <div
          style={{
            flex: 1,
            minWidth: "280px",
            textAlign: "center",
          }}
        >
          <img
            src="media/images/nithinKamath.jpg"
            alt="Nithin Kamath"
            style={{
              width: "220px",
              height: "220px",
              objectFit: "cover",
              borderRadius: "50%",
              marginBottom: "24px",
            }}
          />

          <h4 style={{ marginBottom: "4px", color: "#000" }}>
            Nithin Kamath
          </h4>
          <h6 style={{ marginTop: 0, color: "#888" }}>Founder, CEO</h6>
        </div>

        {/* Right Description */}
        <div style={{ flex: 1, minWidth: "280px" }}>
          <p>
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>

          <p>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>

          <p>Playing basketball is his zen.</p>

          <p>
            Connect on{" "}
            <a
              href="#"
              style={{ textDecoration: "none", color: "#387ed1" }}
            >
              Homepage
            </a>{" "}
            /{" "}
            <a
              href="#"
              style={{ textDecoration: "none", color: "#387ed1" }}
            >
              TradingQnA
            </a>{" "}
            /{" "}
            <a
              href="#"
              style={{ textDecoration: "none", color: "#387ed1" }}
            >
              Twitter
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;
