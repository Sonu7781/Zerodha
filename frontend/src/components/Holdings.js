import React, { useContext } from "react";
import GeneralContext from "./GeneralContext";
import { VerticalGraph } from "./VerticalGraph";

const Holdings = () => {
  const { holdings } = useContext(GeneralContext);

  const labels = holdings.map((stock) => stock.name);

  const graphData = {
    labels,
    datasets: [
      {
        label: "Market Price",
        data: holdings.map((stock) => stock.price),
        backgroundColor: "rgba(65, 132, 243, 0.5)",
        borderColor: "#4184f3",
      },
    ],
  };

  const totalInvestment = holdings.reduce((acc, stock) => acc + stock.avg * stock.qty, 0);
  const totalCurrentValue = holdings.reduce((acc, stock) => acc + stock.price * stock.qty, 0);
  const totalPnL = totalCurrentValue - totalInvestment;
  const totalPnLPercent = totalInvestment > 0 ? (totalPnL / totalInvestment) * 100 : 0;

  return (
    <div className="holdings-container">
      <h3 className="title">Holdings ({holdings.length})</h3>

      <div className="order-table holdings-table">
        <table>
          <thead>
            <tr>
              <th style={{ textAlign: "left" }}>Instrument</th>
              <th>Qty.</th>
              <th>Avg. cost</th>
              <th>LTP</th>
              <th>Cur. val</th>
              <th>P&L</th>
              <th>Net chg.</th>
              <th>Day chg.</th>
            </tr>
          </thead>
          <tbody>
            {holdings.map((stock, index) => {
              const curValue = stock.price * stock.qty;
              const pnl = curValue - stock.avg * stock.qty;
              const isProfit = pnl >= 0;
              const profClass = isProfit ? "profit" : "loss";
              
              // dayClass logic based on stock property or price vs previous close
              const dayClass = stock.isLoss ? "loss" : "profit";

              return (
                <tr key={index}>
                  <td style={{ textAlign: "left" }}>{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>{stock.avg.toFixed(2)}</td>
                  <td>{stock.price.toFixed(2)}</td>
                  <td>{curValue.toFixed(2)}</td>
                  <td className={profClass}>
                    {pnl.toFixed(2)}
                  </td>
                  <td className={profClass}>{stock.net}</td>
                  <td className={dayClass}>{stock.day}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="holdings-footer">
        <div className="row">
          <div className="col">
            <h5>
              ₹{totalInvestment.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </h5>
            <p>Total investment</p>
          </div>
          <div className="col">
            <h5>
              ₹{totalCurrentValue.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </h5>
            <p>Current value</p>
          </div>
          <div className="col">
            <h5 className={totalPnL >= 0 ? "profit" : "loss"}>
              {totalPnL >= 0 ? "+" : ""}{totalPnL.toLocaleString(undefined, { minimumFractionDigits: 2 })} 
              <span> ({totalPnLPercent >= 0 ? "+" : ""}{totalPnLPercent.toFixed(2)}%)</span>
            </h5>
            <p>Total P&L</p>
          </div>
        </div>
      </div>

      <div className="chart-section" style={{ marginTop: "50px" }}>
        <h3 className="title">Holdings Performance</h3>
        <VerticalGraph data={graphData} />
      </div>
    </div>
  );
};

export default Holdings;
