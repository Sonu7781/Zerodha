import React, { useState, useContext, useEffect } from "react";
import axios from "axios";

import GeneralContext from "./GeneralContext";
import { watchlist } from "../data/data";

import "./SellActionWindow.css";

const SellActionWindow = ({ uid }) => {
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(0.0);
  const [orderType, setOrderType] = useState("LIMIT"); // LIMIT or MARKET
  const [ltp, setLtp] = useState(0.0);

  const generalContext = useContext(GeneralContext);

  useEffect(() => {
    const stock = watchlist.find((item) => item.name === uid);
    if (stock) {
      setLtp(stock.price);
      setStockPrice(stock.price); // Set initial price for LIMIT order
    }
  }, [uid]);

  const handleSellClick = () => {
    // For MARKET order, we use the LTP. For LIMIT, we use the user-defined price.
    const finalPrice = orderType === "MARKET" ? ltp : Number(stockPrice);
    const userId = localStorage.getItem("userId");

    axios.post("http://localhost:3002/newOrder", {
      userId,
      name: uid,
      qty: Number(stockQuantity),
      price: finalPrice,
      mode: "SELL",
    }).then(() => {
        generalContext.showNotification(`Sell order for ${uid} placed successfully!`);
        generalContext.fetchBalance();
        generalContext.closeSellWindow();
    }).catch((err) => {
        alert(err.response?.data?.error || "Error placing sell order");
    });
  };

  const handleCancelClick = () => {
    generalContext.closeSellWindow();
  };

  // Dynamic margin calculation
  const marginRequired = (stockQuantity * (orderType === "MARKET" ? ltp : stockPrice)).toFixed(2);

  return (
    <div className="container sell" id="sell-window" draggable="true">
      <div className="header" style={{ backgroundColor: "#e53935", padding: "15px", color: "white" }}>
        <h3 style={{ margin: 0, fontSize: "1.1rem" }}>
          Sell {uid} <span style={{ fontSize: "0.8rem", opacity: 0.8 }}>x {stockQuantity} Qty</span>
        </h3>
        <p style={{ margin: "5px 0 0 0", fontSize: "0.8rem" }}>LTP: ₹{ltp.toFixed(2)}</p>
      </div>

      <div className="regular-order" style={{ padding: "20px" }}>
        <div className="order-type-toggle" style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
          <button 
            className={`btn ${orderType === "LIMIT" ? "btn-red" : "btn-grey"}`}
            onClick={() => setOrderType("LIMIT")}
            style={{ flex: 1, border: "none", cursor: "pointer", fontSize: "0.8rem" }}
          >
            Limit
          </button>
          <button 
            className={`btn ${orderType === "MARKET" ? "btn-red" : "btn-grey"}`}
            onClick={() => setOrderType("MARKET")}
            style={{ flex: 1, border: "none", cursor: "pointer", fontSize: "0.8rem" }}
          >
            Market
          </button>
        </div>

        <div className="inputs" style={{ display: "flex", gap: "15px" }}>
          <fieldset style={{ flex: 1, border: "1px solid #eee", padding: "10px" }}>
            <legend style={{ fontSize: "0.7rem", color: "#999", padding: "0 5px" }}>Qty.</legend>
            <input
              type="number"
              name="qty"
              id="qty"
              min="1"
              style={{ width: "100%", border: "none", outline: "none", fontSize: "1rem" }}
              onChange={(e) => setStockQuantity(e.target.value)}
              value={stockQuantity}
            />
          </fieldset>
          <fieldset style={{ flex: 1, border: "1px solid #eee", padding: "10px", opacity: orderType === "MARKET" ? 0.5 : 1 }}>
            <legend style={{ fontSize: "0.7rem", color: "#999", padding: "0 5px" }}>Price</legend>
            <input
              type="number"
              name="price"
              id="price"
              step="0.05"
              disabled={orderType === "MARKET"}
              style={{ width: "100%", border: "none", outline: "none", fontSize: "1rem" }}
              onChange={(e) => setStockPrice(e.target.value)}
              value={orderType === "MARKET" ? ltp : stockPrice}
            />
          </fieldset>
        </div>
      </div>

      <div className="buttons" style={{ 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center", 
        padding: "20px",
        borderTop: "1px solid #eee",
        background: "#fcfcfc"
      }}>
        <span style={{ fontSize: "0.85rem", color: "#666" }}>
          Margin required <strong style={{ color: "#333" }}>₹{marginRequired}</strong>
        </span>
        <div style={{ display: "flex", gap: "8px" }}>
          <button className="btn btn-red" onClick={handleSellClick} style={{ border: "none", cursor: "pointer", padding: "8px 25px" }}>
            Sell
          </button>
          <button className="btn btn-grey" onClick={handleCancelClick} style={{ border: "none", cursor: "pointer", padding: "8px 20px" }}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default SellActionWindow;
