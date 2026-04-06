import React from "react";

function Pricing() {
  return (
    <div
      className="container-fluid"
      style={{
        paddingLeft: "24px",
        paddingRight: "24px",
        marginBottom: "80px",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "40px",
          }}
        >
          {/* Left Content */}
          <div style={{ flex: "1", minWidth: "260px" }}>
            <h1
              style={{
                fontSize: "32px",
                fontWeight: "600",
                marginBottom: "16px",
              }}
            >
              Unbeatable pricing
            </h1>

            <p
              style={{
                fontSize: "16px",
                color: "#555",
                marginBottom: "12px",
              }}
            >
              We pioneered the concept of discount broking and price transparency
              in India. Flat fees and no hidden charges.
            </p>

            <a
              href="#"
              style={{
                textDecoration: "none",
                color: "#387ed1",
                fontWeight: "500",
              }}
            >
              See pricing{" "}
              <i
                className="fa fa-long-arrow-right"
                aria-hidden="true"
              ></i>
            </a>
          </div>

          {/* Right Pricing Boxes */}
          <div
            style={{
              flex: "1",
              minWidth: "260px",
              display: "flex",
              gap: "24px",
            }}
          >
            <div
              style={{
                flex: 1,
                border: "1px solid #e0e0e0",
                padding: "32px",
                textAlign: "center",
              }}
            >
              <h1 style={{ marginBottom: "12px" }}>₹0</h1>
              <p style={{ margin: 0 }}>
                Free equity delivery and
                <br />
                direct mutual funds
              </p>
            </div>

            <div
              style={{
                flex: 1,
                border: "1px solid #e0e0e0",
                padding: "32px",
                textAlign: "center",
              }}
            >
              <h1 style={{ marginBottom: "12px" }}>₹20</h1>
              <p style={{ margin: 0 }}>Intraday and F&O</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
