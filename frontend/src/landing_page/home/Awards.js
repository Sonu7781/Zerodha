import React from "react";

function Awards() {
  return (
    <div
      className="container-fluid"
      style={{
        paddingLeft: "24px",
        paddingRight: "24px",
        marginTop: "80px",
      }}
    >
      <div className="row align-items-center">
        {/* Left image */}
        <div
          className="col-md-6"
          style={{
            padding: "40px",
            textAlign: "center",
          }}
        >
          <img
            src="media/images/largestBroker.svg"
            alt="Largest broker"
            style={{
              width: "100%",
              maxWidth: "420px",
            }}
          />
        </div>

        {/* Right content */}
        <div
          className="col-md-6"
          style={{
            padding: "40px",
          }}
        >
          <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>
            Largest stock broker in India
          </h1>

          <p style={{ fontSize: "16px", marginBottom: "32px", color: "#555" }}>
            2+ million Zerodha clients contribute to over 15% of all retail
            order volumes in India daily by trading and investing in:
          </p>

          <div className="row">
            <div className="col-6">
              <ul style={{ paddingLeft: "18px" }}>
                <li>Futures and Options</li>
                <li>Commodity derivatives</li>
                <li>Currency derivatives</li>
              </ul>
            </div>

            <div className="col-6">
              <ul style={{ paddingLeft: "18px" }}>
                <li>Stocks & IPOs</li>
                <li>Direct mutual funds</li>
                <li>Bonds and Govt. Securities</li>
              </ul>
            </div>
          </div>

          <img
            src="media/images/pressLogos.png"
            alt="Press logos"
            style={{
              width: "100%",
              maxWidth: "420px",
              marginTop: "32px",
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default Awards;
