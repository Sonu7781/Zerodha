import React from "react";

function Hero() {
  return (
    <div
      className="container-fluid"
      style={{
        paddingLeft: "24px",
        paddingRight: "24px",
        marginBottom: "80px",
      }}
    >
      {/* Top Heading */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "80px auto 60px",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "32px",
            fontWeight: "600",
            lineHeight: "1.4",
          }}
        >
          We pioneered the discount broking model in India
          <br />
          Now, we are breaking ground with our technology.
        </h1>
      </div>

      {/* Content Section */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          paddingTop: "48px",
          borderTop: "1px solid #e5e5e5",
          display: "flex",
          flexWrap: "wrap",
          gap: "48px",
          fontSize: "18px",
          lineHeight: "1.8",
          color: "#666",
        }}
      >
        {/* Left Column */}
        <div style={{ flex: 1, minWidth: "280px" }}>
          <p>
            We kick-started operations on the 15th of August, 2010 with the goal
            of breaking all barriers that traders and investors face in India in
            terms of cost, support, and technology. We named the company Zerodha,
            a combination of Zero and "Rodha", the Sanskrit word for barrier.
          </p>

          <p>
            Today, our disruptive pricing models and in-house technology have
            made us the biggest stock broker in India.
          </p>

          <p>
            Over 1+ Crore clients place millions of orders every day through our
            powerful ecosystem of investment platforms, contributing over 15% of
            all Indian retail trading volumes.
          </p>
        </div>

        {/* Right Column */}
        <div style={{ flex: 1, minWidth: "280px" }}>
          <p>
            In addition, we run a number of popular open online educational and
            community initiatives to empower retail traders and investors.
          </p>

          <p>
            <a
              href="#"
              style={{
                textDecoration: "none",
                color: "#387ed1",
                fontWeight: "500",
              }}
            >
              Rainmatter
            </a>
            , our fintech fund and incubator, has invested in several fintech
            startups with the goal of growing the Indian capital markets.
          </p>

          <p>
            And yet, we are always up to something new every day. Catch up on the
            latest updates on our blog or see what the media is saying about us.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
