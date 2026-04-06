import React from "react";

function Stats() {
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
            gap: "48px",
            alignItems: "flex-start",
          }}
        >
          {/* Left Content */}
          <div style={{ flex: 1, minWidth: "280px" }}>
            <h1
              style={{
                fontSize: "32px",
                fontWeight: "600",
                marginBottom: "32px",
              }}
            >
              Trust with confidence
            </h1>

            <h2 style={{ fontSize: "18px", marginBottom: "8px" }}>
              Customer-first always
            </h2>
            <p style={{ color: "#666", marginBottom: "20px" }}>
              That's why 1.3+ crore customers trust Zerodha with ₹3.5+ lakh crores
              worth of equity investments.
            </p>

            <h2 style={{ fontSize: "18px", marginBottom: "8px" }}>
              No spam or gimmicks
            </h2>
            <p style={{ color: "#666", marginBottom: "20px" }}>
              No gimmicks, spam, "gamification", or annoying push notifications.
              High quality apps that you use at your pace, the way you like.
            </p>

            <h2 style={{ fontSize: "18px", marginBottom: "8px" }}>
              The Zerodha universe
            </h2>
            <p style={{ color: "#666", marginBottom: "20px" }}>
              Not just an app, but a whole ecosystem. Our investments in 30+
              fintech startups offer you tailored services specific to your
              needs.
            </p>

            <h2 style={{ fontSize: "18px", marginBottom: "8px" }}>
              Do better with money
            </h2>
            <p style={{ color: "#666" }}>
              With initiatives like Nudge and Kill Switch, we don't just
              facilitate transactions, but actively help you do better with your
              money.
            </p>
          </div>

          {/* Right Content */}
          <div
            style={{
              flex: 1,
              minWidth: "280px",
              textAlign: "center",
            }}
          >
            <img
              src="media/images/ecosystem.png"
              alt="Ecosystem"
              style={{
                width: "100%",
                maxWidth: "420px",
                marginBottom: "24px",
              }}
            />

            <div style={{ display: "flex", justifyContent: "center", gap: "32px" }}>
              <a
                href="#"
                style={{
                  textDecoration: "none",
                  color: "#387ed1",
                  fontWeight: "500",
                }}
              >
                Explore our products{" "}
                <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
              </a>

              <a
                href="#"
                style={{
                  textDecoration: "none",
                  color: "#387ed1",
                  fontWeight: "500",
                }}
              >
                Try Kite demo{" "}
                <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Stats;
