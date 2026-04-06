import React from "react";

function Hero() {
  return (
    <section
      className="container-fluid"
      style={{
        backgroundColor: "rgb(56, 126, 209)",
        color: "#fff",
        padding: "40px 20px",
      }}
    >
      {/* TOP BAR */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "40px",
        }}
      >
        <h4 style={{ margin: 0 }}>Support Portal</h4>
        <a
          href=""
          style={{
            color: "#fff",
            textDecoration: "none",
            fontSize: "14px",
          }}
        >
          Track Tickets
        </a>
      </div>

      {/* CONTENT */}
      <div
        className="row"
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        {/* LEFT */}
        <div className="col-md-6 col-12" style={{ padding: "12px" }}>
          <h1 style={{ fontSize: "22px", marginBottom: "16px" }}>
            Search for an answer or browse help topics to create a ticket
          </h1>

          <input
            placeholder="Eg. how do I activate F&O"
            style={{
              width: "100%",
              padding: "14px 16px",
              fontSize: "16px",
              borderRadius: "8px",
              border: "none",
              marginBottom: "16px",
            }}
          />

          <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
            {[
              "Track account opening",
              "Track segment activation",
              "Intraday margins",
              "Kite user manual",
            ].map((item, index) => (
              <a
                key={index}
                href=""
                style={{
                  color: "#fff",
                  textDecoration: "underline",
                  fontSize: "14px",
                }}
              >
                {item}
              </a>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="col-md-6 col-12" style={{ padding: "12px" }}>
          <h1 style={{ fontSize: "22px", marginBottom: "16px" }}>
            Featured
          </h1>
          <ol style={{ paddingLeft: "20px" }}>
            <li style={{ marginBottom: "10px" }}>
              <a
                href=""
                style={{ color: "#fff", textDecoration: "underline" }}
              >
                Current Takeovers and Delisting – January 2024
              </a>
            </li>
            <li>
              <a
                href=""
                style={{ color: "#fff", textDecoration: "underline" }}
              >
                Latest Intraday leverages – MIS & CO
              </a>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Hero;
