import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div
      className="container-fluid"
      style={{
        paddingLeft: "24px",
        paddingRight: "24px",
        marginBottom: "80px",
        marginTop: "100px", // ✅ space for fixed Navbar
      }}
    >
      <div
        className="row"
        style={{
          textAlign: "center",
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        <img
          src="media/images/homeHero.png"
          alt="Hero Image"
          style={{
            width: "100%",
            maxWidth: "800px",
            margin: "0 auto 60px",
          }}
        />

        <h1
          style={{
            fontSize: "42px",
            fontWeight: "600",
            marginBottom: "16px",
          }}
        >
          Invest in everything
        </h1>

        <p
          style={{
            fontSize: "18px",
            color: "#555",
            marginBottom: "32px",
          }}
        >
          Online platform to invest in stocks, derivatives, mutual funds, and
          more
        </p>

        <Link
          to="/signup"
          style={{
            padding: "12px 32px",
            fontSize: "18px",
            backgroundColor: "#387ed1",
            border: "none",
            borderRadius: "4px",
            color: "#fff",
            textDecoration: "none",
            width: "fit-content",
            margin: "0 auto",
            fontWeight: "500",
          }}
        >
          Signup Now
        </Link>
      </div>
    </div>
  );
}

export default Hero;
