import React from "react";

function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "rgb(250, 250, 250)",
        margin: 0,
        padding: 0,
        width: "100%",
      }}
    >
      <div
        className="container-fluid border-top"
        style={{
          paddingLeft: "24px",
          paddingRight: "24px",
          paddingTop: "40px",
          paddingBottom: "40px",
        }}
      >
        {/* Top footer */}
        <div className="row">
          <div className="col-md-3 mb-4">
            <img
              src="media/images/logo.svg"
              alt="Logo"
              style={{ width: "140px", marginBottom: "12px" }}
            />
            <p style={{ fontSize: "14px", color: "#555" }}>
              © 2010 - 2024, Not Zerodha Broking Ltd. All rights reserved.
            </p>
          </div>

          <div className="col-md-3 mb-4">
            <p style={{ fontWeight: "500" }}>Company</p>
            {[
              "About",
              "Products",
              "Pricing",
              "Referral programme",
              "Careers",
              "Zerodha.tech",
              "Press & media",
              "Zerodha cares (CSR)",
            ].map((item) => (
              <div key={item}>
                <a
                  href="#"
                  style={{
                    textDecoration: "none",
                    color: "#555",
                    fontSize: "14px",
                  }}
                >
                  {item}
                </a>
              </div>
            ))}
          </div>

          <div className="col-md-3 mb-4">
            <p style={{ fontWeight: "500" }}>Support</p>
            {[
              "Contact",
              "Support portal",
              "Z-Connect blog",
              "List of charges",
              "Downloads & resources",
            ].map((item) => (
              <div key={item}>
                <a
                  href="#"
                  style={{
                    textDecoration: "none",
                    color: "#555",
                    fontSize: "14px",
                  }}
                >
                  {item}
                </a>
              </div>
            ))}
          </div>

          <div className="col-md-3 mb-4">
            <p style={{ fontWeight: "500" }}>Account</p>
            {[
              "Open an account",
              "Fund transfer",
              "60 day challenge",
            ].map((item) => (
              <div key={item}>
                <a
                  href="#"
                  style={{
                    textDecoration: "none",
                    color: "#555",
                    fontSize: "14px",
                  }}
                >
                  {item}
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom text */}
        <div
          style={{
            marginTop: "40px",
            fontSize: "13px",
            color: "#777",
            lineHeight: "1.6",
          }}
        >
          <p>
            Zerodha Broking Ltd.: Member of NSE & BSE – SEBI Registration no.:
            INZ000031633 CDSL: Depository services through Zerodha Securities Pvt.
            Ltd. – SEBI Registration no.: IN-DP-100-2015.
          </p>

          <p>
            Investments in securities market are subject to market risks; read
            all the related documents carefully before investing.
          </p>

          <p>
            Prevent unauthorised transactions in your account. Update your
            mobile numbers/email IDs with your stock brokers.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
