import React, { useContext, useState, useEffect } from "react";
import axios from "axios";
import GeneralContext from "./GeneralContext";
import { DoughnutChart } from "./DoughnoutChart";

const Summary = () => {
  const { balance, holdings } = useContext(GeneralContext);
  const storedName = localStorage.getItem("userName");
  const userName = storedName ? storedName.split(' ')[0] : "User";

  // Calculate Portfolio Metrics
  const totalInvestment = holdings.reduce((acc, stock) => acc + stock.avg * stock.qty, 0);
  const totalCurrentValue = holdings.reduce((acc, stock) => acc + stock.price * stock.qty, 0);
  const totalPnL = totalCurrentValue - totalInvestment;
  const totalPnLPercent = totalInvestment > 0 ? (totalPnL / totalInvestment) * 100 : 0;

  // Chart Data preparation
  const chartData = {
    labels: holdings.map((stock) => stock.name),
    datasets: [
      {
        label: "Allocation",
        data: holdings.map((stock) => stock.price * stock.qty),
        backgroundColor: [
          "rgba(255, 99, 132, 0.6)",
          "rgba(54, 162, 235, 0.6)",
          "rgba(255, 206, 86, 0.6)",
          "rgba(75, 192, 192, 0.6)",
          "rgba(153, 102, 255, 0.6)",
          "rgba(255, 159, 64, 0.6)",
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="summary-container">
      <div className="username">
        <h6>Hi, {userName}!</h6>
        <hr className="divider" />
      </div>

      <div className="summary-row">
        {/* Equity Section */}
        <div className="section summary-section">
          <div className="section-header">
            <span>
              <p>Equity</p>
            </span>
          </div>

          <div className="data">
            <div className="first">
              <h3>₹{(balance.marginAvailable / 1000).toFixed(1)}k</h3>
              <p>Margin available</p>
            </div>
            <hr />

            <div className="second">
              <p>
                Margins used <span>₹{balance.marginUsed.toFixed(2)}</span>{" "}
              </p>
              <p>
                Opening balance <span>₹{(balance.openingBalance / 1000).toFixed(1)}k</span>{" "}
              </p>
            </div>
          </div>
        </div>

        {/* Portfolio Section */}
        <div className="section summary-section">
          <div className="section-header">
            <span>
              <p>Holdings ({holdings.length})</p>
            </span>
          </div>

          <div className="data">
            <div className="first">
              <h3 className={totalPnL >= 0 ? "profit" : "loss"}>
                {totalPnL >= 0 ? "+" : ""}{(totalPnL / 1000).toFixed(2)}k 
                <small> {totalPnLPercent >= 0 ? "+" : ""}{totalPnLPercent.toFixed(2)}%</small>{" "}
              </h3>
              <p>Current P&L</p>
            </div>
            <hr />

            <div className="second">
              <p>
                Current Value <span>₹{(totalCurrentValue / 1000).toFixed(2)}k</span>{" "}
              </p>
              <p>
                Investment <span>₹{(totalInvestment / 1000).toFixed(2)}k</span>{" "}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="portfolio-visualization card-stats">
        <h3 className="title">Portfolio Allocation</h3>
        <div style={{ maxWidth: "350px", margin: "20px auto" }}>
          {holdings.length > 0 ? (
            <DoughnutChart data={chartData} />
          ) : (
            <p style={{ textAlign: "center", color: "#999" }}>No holdings available to visualize</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Summary;
