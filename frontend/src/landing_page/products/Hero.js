import React from "react";

function Hero() {
  return (
    <div
      className="container-fluid"
      style={{
        paddingLeft: "24px",
        paddingRight: "24px",
        borderBottom: "1px solid #e5e5e5",
        marginBottom: "80px",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "80px auto 60px",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "40px",
            fontWeight: "600",
            marginBottom: "12px",
          }}
        >
          Technology
        </h1>

        <h3
          style={{
            fontSize: "20px",
            fontWeight: "400",
            color: "#777",
            marginBottom: "20px",
          }}
        >
          Sleek, modern and intuitive trading platforms
        </h3>

        <p style={{ fontSize: "16px" }}>
          Check out our{" "}
          <a
            href="#"
            style={{
              textDecoration: "none",
              color: "#387ed1",
              fontWeight: "500",
            }}
          >
            investment offerings{" "}
            <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
        </p>
      </div>
    </div>
  );
}

export default Hero;
