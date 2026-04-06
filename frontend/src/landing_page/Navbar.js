import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const userId = localStorage.getItem("userId");

  return (
    <nav
      className="navbar navbar-expand-lg border-bottom"
      style={{
        backgroundColor: "#FFF",
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "60px", 
        zIndex: 1000,
      }}
    >
      <div
        className="container-fluid"
        style={{
          paddingLeft: "100px",
          paddingRight: "80px",
          height: "100%",
          alignItems: "center",
        }}
      >
        <Link
          className="navbar-brand"
          to="/"
          style={{
            marginRight: "40px",
          }}
        >
          <img
            src="media/images/logo.svg"
            alt="Logo"
            style={{
              width: "130px",
              display: "block",
            }}
          />
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
          style={{
            border: "none",
          }}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul
            className="navbar-nav ms-auto"
            style={{
              alignItems: "center",
            }}
          >
            <li className="nav-item">
              <Link className="nav-link" to="/signup" style={linkStyle}>Signup</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about" style={linkStyle}>About</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/product" style={linkStyle}>Product</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/pricing" style={linkStyle}>Pricing</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/support" style={linkStyle}>Support</Link>
            </li>
            {userId && (
              <li className="nav-item">
                <Link className="nav-link" to="/dashboard" style={dashboardButtonStyle}>Dashboard</Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

const linkStyle = {
  padding: "8px 15px",
  fontSize: "14px",
  fontWeight: "500",
  color: "#666",
  textDecoration: "none",
};

const dashboardButtonStyle = {
  ...linkStyle,
  backgroundColor: "#387ed1",
  color: "#fff",
  borderRadius: "4px",
  marginLeft: "15px",
};

export default Navbar;
