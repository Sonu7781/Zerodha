import React from "react";

function CreateTicket() {
  return (
    <div
      className="container-fluid"
      style={{
        paddingLeft: "24px",
        paddingRight: "24px",
      }}
    >
      <div
        className="row"
        style={{
          maxWidth: "1100px",
          margin: "80px auto",
        }}
      >
        {/* TITLE */}
        <h1
          style={{
            fontSize: "28px",
            marginBottom: "40px",
            fontWeight: "500",
          }}
        >
          To create a ticket, select a relevant topic
        </h1>

        {/* CARD */}
        {[
          {
            icon: "fa-plus-circle",
            title: "Account Opening",
            items: [
              "Resident individual",
              "Minor",
              "Non Resident Indian (NRI)",
              "Company, Partnership, HUF and LLP",
              "Glossary",
            ],
          },
          {
            icon: "fa-user-circle-o",
            title: "Your Zerodha Account",
            items: [
              "Your Profile",
              "Account modification",
              "Client Master Report (CMR) and DP",
              "Nomination",
              "Transfer and conversion of security",
            ],
          },
          {
            icon: "fa-arrow-circle-o-left",
            title: "Kite",
            items: [
              "IPO",
              "Trading FAQs",
              "Margin Trading Facility (MTF)",
              "Charts and orders",
              "Alerts and Nudges",
              "General",
            ],
          },
          {
            icon: "fa-inr",
            title: "Funds",
            items: [
              "Add money",
              "Withdraw money",
              "Add bank accounts",
              "eMandates",
            ],
          },
          {
            icon: "fa-bullseye",
            title: "Console",
            items: [
              "Portfolio",
              "Corporate actions",
              "Funds statement",
              "Reports",
              "Profile",
              "Segments",
            ],
          },
          {
            icon: "fa-sun-o",
            title: "Coin",
            items: [
              "Mutual funds",
              "National Pension Scheme (NPS)",
              "Fixed Deposits (FD)",
              "Features on Coin",
              "Payments and Orders",
              "General",
            ],
          },
        ].map((section, index) => (
          <div
            key={index}
            className="col-md-4 col-sm-6 col-12"
            style={{
              padding: "24px",
              marginBottom: "20px",
            }}
          >
            <h4 style={{ fontSize: "18px", marginBottom: "12px" }}>
              <i className={`fa ${section.icon}`} aria-hidden="true"></i>{" "}
              {section.title}
            </h4>

            {section.items.map((item, i) => (
              <div key={i}>
                <a
                  href=""
                  style={{
                    textDecoration: "none",
                    lineHeight: "2.2",
                    fontSize: "14px",
                    color: "#387ed1",
                  }}
                >
                  {item}
                </a>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default CreateTicket;
