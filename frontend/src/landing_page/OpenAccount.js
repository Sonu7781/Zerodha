import React from "react";

function OpenAccount() {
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
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "36px",
            fontWeight: "600",
            marginBottom: "16px",
          }}
        >
          Open a Zerodha account
        </h1>

        <p
          style={{
            fontSize: "18px",
            color: "#555",
            marginBottom: "32px",
          }}
        >
          Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and
          F&O trades.
        </p>

        <button
          style={{
            padding: "12px 36px",
            fontSize: "18px",
            backgroundColor: "#387ed1",
            border: "none",
            borderRadius: "4px",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          Sign up Now
        </button>
      </div>
    </div>
  );
}

export default OpenAccount;
