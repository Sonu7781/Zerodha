import React from "react";

function Education() {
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
            textAlign: "center",
            padding: "40px",
          }}
        >
          <img
            src="media/images/education.svg"
            alt="Education"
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
          <h1
            style={{
              fontSize: "32px",
              marginBottom: "20px",
            }}
          >
            Free and open market education
          </h1>

          <p style={{ fontSize: "16px", color: "#555" }}>
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>

          <a
            href="#"
            style={{
              textDecoration: "none",
              color: "#387ed1",
              fontWeight: "500",
            }}
          >
            Varsity{" "}
            <i
              className="fa fa-long-arrow-right"
              aria-hidden="true"
              style={{ marginLeft: "6px" }}
            />
          </a>

          <p
            style={{
              marginTop: "40px",
              fontSize: "16px",
              color: "#555",
            }}
          >
            TradingQ&A, the most active trading and investment community in India
            for all your market related queries.
          </p>

          <a
            href="#"
            style={{
              textDecoration: "none",
              color: "#387ed1",
              fontWeight: "500",
            }}
          >
            TradingQ&A{" "}
            <i
              className="fa fa-long-arrow-right"
              aria-hidden="true"
              style={{ marginLeft: "6px" }}
            />
          </a>
        </div>
      </div>
    </div>
  );
}

export default Education;
