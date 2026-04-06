import React, { useContext } from "react";
import GeneralContext from "./GeneralContext";

const TransactionHistory = () => {
  const { transactions } = useContext(GeneralContext);

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="transaction-history">
      <h3 className="title">Recent Transactions</h3>
      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th style={{ textAlign: "left" }}>Date</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {!transactions || transactions.length === 0 ? (
              <tr>
                <td colSpan="4" style={{ textAlign: "center", padding: "20px", color: "#999" }}>
                  No transactions found
                </td>
              </tr>
            ) : (
              transactions.map((tr) => (
                <tr key={tr._id}>
                  <td style={{ textAlign: "left" }}>{formatDate(tr.createdAt)}</td>
                  <td style={{ fontWeight: "500", color: tr.type === "ADD" ? "#4caf50" : "#ff5722" }}>
                    {tr.type}
                  </td>
                  <td>₹{tr.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                  <td>
                    <span style={{ 
                      padding: "2px 8px", 
                      borderRadius: "10px", 
                      fontSize: "0.7rem", 
                      background: "#e8f5e9", 
                      color: "#2e7d32" 
                    }}>
                      Completed
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionHistory;
