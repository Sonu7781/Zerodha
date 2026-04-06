import React from "react";

function Hero() {
  return (
    <div
      className="container-fluid"
      style={{
        paddingLeft: "24px",
        paddingRight: "24px",
      }}
    >
      {/* TOP SECTION */}
      <div
        className="row text-center"
        style={{
          maxWidth: "1100px",
          margin: "80px auto 0",
          borderBottom: "1px solid #e5e5e5",
          paddingBottom: "40px",
        }}
      >
        <h1 style={{ fontSize: "40px", marginBottom: "12px" }}>Pricing</h1>
        <h3
          style={{
            color: "#777",
            fontSize: "18px",
            fontWeight: "400",
          }}
        >
          Free equity investments and flat ₹20 intraday and F&O trades
        </h3>
      </div>

      {/* PRICING CARDS */}
      <div
        className="row text-center"
        style={{
          maxWidth: "1100px",
          margin: "60px auto",
        }}
      >
        <div className="col-md-4 col-12" style={{ padding: "24px" }}>
          <img
            src="media/images/pricingEquity.svg"
            style={{ marginBottom: "16px" }}
          />
          <h1 style={{ fontSize: "20px", marginBottom: "12px" }}>
            Free equity delivery
          </h1>
          <p style={{ color: "#777", fontSize: "14px", lineHeight: "1.6" }}>
            All equity delivery investments (NSE, BSE) are absolutely free — ₹0
            brokerage.
          </p>
        </div>

        <div className="col-md-4 col-12" style={{ padding: "24px" }}>
          <img
            src="media/images/intradayTrades.svg"
            style={{ marginBottom: "16px" }}
          />
          <h1 style={{ fontSize: "20px", marginBottom: "12px" }}>
            Intraday and F&O trades
          </h1>
          <p style={{ color: "#777", fontSize: "14px", lineHeight: "1.6" }}>
            Flat ₹20 or 0.03% (whichever is lower) per executed order across
            equity, currency, and commodity trades.
          </p>
        </div>

        <div className="col-md-4 col-12" style={{ padding: "24px" }}>
          <img
            src="media/images/pricingEquity.svg"
            style={{ marginBottom: "16px" }}
          />
          <h1 style={{ fontSize: "20px", marginBottom: "12px" }}>
            Free direct MF
          </h1>
          <p style={{ color: "#777", fontSize: "14px", lineHeight: "1.6" }}>
            All direct mutual fund investments are absolutely free — ₹0
            commissions & DP charges.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
