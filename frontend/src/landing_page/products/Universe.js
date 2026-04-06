import React from "react";

function Universe() {
  return (
    <div
      className="container-fluid"
      style={{
        paddingLeft: "24px",
        paddingRight: "24px",
        marginTop: "80px",
      }}
    >
      <div
        className="row text-center"
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <h1 style={{ marginBottom: "12px" }}>The Zerodha Universe</h1>

        <p style={{ color: "#555", marginBottom: "40px" }}>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        {/* CARD 1 */}
        <div className="col-md-4 col-sm-6 col-12" style={{ padding: "20px" }}>
          <img
            src="media/images/zerodhaFundhouse.png"
            style={{ maxWidth: "160px", marginBottom: "16px" }}
          />
          <p style={{ color: "#777", fontSize: "14px", lineHeight: "1.6" }}>
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
        </div>

        {/* CARD 2 */}
        <div className="col-md-4 col-sm-6 col-12" style={{ padding: "20px" }}>
          <img
            src="media/images/sensibullLogo.svg"
            style={{ maxWidth: "160px", marginBottom: "16px" }}
          />
          <p style={{ color: "#777", fontSize: "14px", lineHeight: "1.6" }}>
            Options trading platform that lets you create strategies, analyze
            positions, and examine market data.
          </p>
        </div>

        {/* CARD 3 */}
        <div className="col-md-4 col-sm-6 col-12" style={{ padding: "20px" }}>
          <img
            src="media/images/tijori.png"
            style={{ maxWidth: "160px", marginBottom: "16px" }}
          />
          <p style={{ color: "#777", fontSize: "14px", lineHeight: "1.6" }}>
            Investment research platform offering deep insights into stocks,
            sectors, and supply chains.
          </p>
        </div>

        {/* CARD 4 */}
        <div className="col-md-4 col-sm-6 col-12" style={{ padding: "20px" }}>
          <img
            src="media/images/streakLogo.png"
            style={{ maxWidth: "160px", marginBottom: "16px" }}
          />
          <p style={{ color: "#777", fontSize: "14px", lineHeight: "1.6" }}>
            Systematic trading platform to create and backtest strategies
            without coding.
          </p>
        </div>

        {/* CARD 5 */}
        <div className="col-md-4 col-sm-6 col-12" style={{ padding: "20px" }}>
          <img
            src="media/images/smallcaseLogo.png"
            style={{ maxWidth: "160px", marginBottom: "16px" }}
          />
          <p style={{ color: "#777", fontSize: "14px", lineHeight: "1.6" }}>
            Thematic investment platform to invest in diversified baskets of
            stocks and ETFs.
          </p>
        </div>

        {/* CARD 6 */}
        <div className="col-md-4 col-sm-6 col-12" style={{ padding: "20px" }}>
          <img
            src="media/images/dittoLogo.png"
            style={{ maxWidth: "160px", marginBottom: "16px" }}
          />
          <p style={{ color: "#777", fontSize: "14px", lineHeight: "1.6" }}>
            Personalized advice on life and health insurance. No spam, no
            mis-selling.
          </p>
        </div>

        {/* BUTTON */}
        <div style={{ marginTop: "40px", marginBottom: "60px" }}>
          <button
            className="btn btn-primary fs-5"
            style={{
              padding: "10px 32px",
            }}
          >
            Signup Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default Universe;
