import React from "react";

const Apps = () => {
  const apps = [
    {
      name: "Kite",
      desc: "Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more.",
      img: "https://zerodha.com/static/images/products-kite.png",
      link: "https://kite.zerodha.com/"
    },
    {
      name: "Console",
      desc: "The backoffice platform that gives you insights into your trades and investments with in-depth reporting and analytics.",
      img: "https://zerodha.com/static/images/products-console.png",
      link: "https://console.zerodha.com/"
    },
    {
      name: "Coin",
      desc: "Buy direct mutual funds online, commission-free, delivered directly to your Demat account.",
      img: "https://zerodha.com/static/images/products-coin.png",
      link: "https://coin.zerodha.com/"
    },
    {
      name: "Varsity mobile",
      desc: "An educational program to help traders and investors understand the market better.",
      img: "https://zerodha.com/static/images/varsity-products.png",
      link: "https://zerodha.com/varsity/"
    },
    {
      name: "Sentinel",
      desc: "Create powerful market alerts on the cloud for stocks, futures and options, and more for free.",
      img: "https://zerodha.com/static/images/sentinel-logo.png",
      link: "https://sentinel.zerodha.com/"
    }
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h3 className="title">Zerodha Ecosystem</h3>
      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", 
        gap: "30px",
        marginTop: "30px"
      }}>
        {apps.map((app) => (
          <div key={app.name} style={{
            padding: "30px",
            background: "white",
            border: "1px solid #eee",
            borderRadius: "8px",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between"
          }}>
            <img src={app.img} alt={app.name} style={{ width: "120px", marginBottom: "20px" }} />
            <h5 style={{ margin: "10px 0", color: "#444" }}>{app.name}</h5>
            <p style={{ 
              fontSize: "14px", 
              color: "#999", 
              lineHeight: "1.6",
              marginBottom: "20px"
            }}>
              {app.desc}
            </p>
            <a 
              href={app.link} 
              target="_blank" 
              rel="noreferrer"
              style={{
                textDecoration: "none",
                color: "#387ed1",
                fontWeight: "500",
                fontSize: "14px"
              }}
            >
              Learn more →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Apps;
