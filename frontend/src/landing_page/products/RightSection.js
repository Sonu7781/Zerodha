import React from "react";

function RightSection({ imageURL, productName, productDesription, learnMore }) {
  return (
    <div
      className="container-fluid"
      style={{
        paddingLeft: "24px",
        paddingRight: "24px",
        marginTop: "60px",
      }}
    >
      <div
        className="row"
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          alignItems: "center",
        }}
      >
        {/* LEFT CONTENT */}
        <div
          className="col-6"
          style={{
            paddingRight: "60px",
          }}
        >
          <h1 style={{ marginBottom: "16px" }}>{productName}</h1>

          <p style={{ color: "#555", lineHeight: "1.7" }}>
            {productDesription}
          </p>

          <a
            href={learnMore}
            style={{
              textDecoration: "none",
              color: "#387ed1",
              fontWeight: "500",
            }}
          >
            Learn More
          </a>
        </div>

        {/* RIGHT IMAGE */}
        <div className="col-6">
          <img
            src={imageURL}
            alt={productName}
            style={{ width: "100%" }}
          />
        </div>
      </div>
    </div>
  );
}

export default RightSection;
