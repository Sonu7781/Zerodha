import React from "react";

function Brokerage() {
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
          maxWidth: "1100px",
          margin: "0 auto",
          borderTop: "1px solid #e5e5e5",
          paddingTop: "40px",
        }}
      >
        {/* LEFT SECTION */}
        <div className="col-md-8 col-12" style={{ padding: "20px" }}>
          <a href="#" style={{ textDecoration: "none", color: "#387ed1" }}>
            <h3 style={{ fontSize: "18px", marginBottom: "20px" }}>
              Brokerage calculator
            </h3>
          </a>

          <ul
            style={{
              textAlign: "left",
              lineHeight: "2.2",
              fontSize: "13px",
              color: "#666",
              paddingLeft: "16px",
            }}
          >
            <li>
              Call & Trade and RMS auto-squareoff: Additional charges of ₹50 + GST
              per order.
            </li>
            <li>Digital contract notes will be sent via e-mail.</li>
            <li>
              Physical copies of contract notes, if required, shall be charged ₹20
              per contract note. Courier charges apply.
            </li>
            <li>
              For NRI account (non-PIS), 0.5% or ₹100 per executed order for equity
              (whichever is lower).
            </li>
            <li>
              For NRI account (PIS), 0.5% or ₹200 per executed order for equity
              (whichever is lower).
            </li>
            <li>
              If the account is in debit balance, any order placed will be charged
              ₹40 per executed order instead of ₹20.
            </li>
          </ul>
        </div>

        {/* RIGHT SECTION */}
        <div className="col-md-4 col-12" style={{ padding: "20px" }}>
          <a href="#" style={{ textDecoration: "none", color: "#387ed1" }}>
            <h3 style={{ fontSize: "18px" }}>List of charges</h3>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Brokerage;
