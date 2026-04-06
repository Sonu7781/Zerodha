import React from "react";

function LeftSection({
  imageURL,
  productName,
  productDesription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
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
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
        }}
      >
        {/* LEFT IMAGE */}
        <div style={{ flex: 1 }}>
          <img
            src={imageURL}
            alt={productName}
            style={{ width: "100%" }}
          />
        </div>

        {/* RIGHT CONTENT */}
        <div
          style={{
            flex: 1,
            paddingLeft: "60px",
          }}
        >
          <h1 style={{ marginBottom: "16px" }}>{productName}</h1>

          <p style={{ color: "#555", lineHeight: "1.7" }}>
            {productDesription}
          </p>

          {/* LINKS */}
          <div style={{ marginTop: "20px" }}>
            <a
              href={tryDemo}
              style={{
                textDecoration: "none",
                color: "#387ed1",
                fontWeight: "500",
              }}
            >
              Try Demo
            </a>

            <a
              href={learnMore}
              style={{
                marginLeft: "40px",
                textDecoration: "none",
                color: "#387ed1",
                fontWeight: "500",
              }}
            >
              Learn More
            </a>
          </div>

          {/* STORE BUTTONS */}
          <div style={{ marginTop: "30px" }}>
            <a href={googlePlay}>
              <img
                src="media/images/googlePlayBadge.svg"
                alt="Google Play"
                style={{ height: "40px" }}
              />
            </a>

            <a href={appStore} style={{ marginLeft: "30px" }}>
              <img
                src="media/images/appstoreBadge.svg"
                alt="App Store"
                style={{ height: "40px" }}
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
