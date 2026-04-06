import React, { useState, useContext, useEffect } from "react";
import axios from "axios";
import GeneralContext from "./GeneralContext";
import TransactionHistory from "./TransactionHistory";

const Funds = () => {
  const generalContext = useContext(GeneralContext);
  const { balance, fetchBalance, fetchTransactions } = generalContext;
  const [showAddModal, setShowAddModal] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAddFunds = () => {
    const userId = localStorage.getItem("userId");
    if (!userId) return alert("Please log in first");
    if (!amount || isNaN(amount) || amount <= 0) return alert("Enter a valid amount");

    setLoading(true);
    axios.post("http://localhost:3002/add-funds", { userId, amount: Number(amount) })
      .then(() => {
        generalContext.showNotification("Funds added successfully!");
        setShowAddModal(false);
        setAmount("");
        fetchBalance();
        fetchTransactions();
      })
      .catch(err => alert(err.response?.data?.error || "Error adding funds"))
      .finally(() => setLoading(false));
  };

  const handleWithdrawFunds = () => {
    const userId = localStorage.getItem("userId");
    if (!userId) return alert("Please log in first");
    if (!amount || isNaN(amount) || amount <= 0) return alert("Enter a valid amount");

    setLoading(true);
    axios.post("http://localhost:3002/withdraw-funds", { userId, amount: Number(amount) })
      .then(() => {
        generalContext.showNotification("Funds withdrawn successfully!");
        setShowWithdrawModal(false);
        setAmount("");
        fetchBalance();
        fetchTransactions();
      })
      .catch(err => alert(err.response?.data?.error || "Error withdrawing funds"))
      .finally(() => setLoading(false));
  };

  return (
    <div className="funds-container">
      <div className="funds-header">
        <div className="funds-info">
          <p>Instant, zero-cost fund transfers with UPI</p>
        </div>
        <div className="funds-actions">
          <button onClick={() => setShowAddModal(true)} className="btn btn-green">
            Add funds
          </button>
          <button onClick={() => setShowWithdrawModal(true)} className="btn btn-blue">
            Withdraw
          </button>
        </div>
      </div>

      <div className="funds-main">
        {/* Equity Section */}
        <div className="funds-card equity-section">
          <div className="card-header">
            <h3>Equity</h3>
          </div>
          <div className="card-stats">
            <div className="stat-row principal">
              <span className="label">Available margin</span>
              <span className="value highlighting">₹{balance.marginAvailable.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="stat-row">
              <span className="label">Used margin</span>
              <span className="value">₹{balance.marginUsed.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="stat-row highlight">
              <span className="label">Available cash</span>
              <span className="value semi-bold">₹{balance.marginAvailable.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
            </div>
            <hr className="divider-subtle" />
            <div className="stat-row small">
              <span className="label">Opening Balance</span>
              <span className="value">₹{balance.openingBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="stat-row small">
              <span className="label">Payin</span>
              <span className="value">₹0.00</span>
            </div>
            <div className="stat-row small">
              <span className="label">SPAN</span>
              <span className="value">₹0.00</span>
            </div>
          </div>
        </div>
      </div>

      {/* Transaction History Section */}
      <div className="history-section">
        <TransactionHistory />
      </div>

      {/* Add Funds Modal */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h4>Add Funds</h4>
              <button className="close-btn" onClick={() => setShowAddModal(false)}>&times;</button>
            </div>
            <div className="modal-body">
              <div className="input-group">
                <label>Amount (₹)</label>
                <input 
                  autoFocus
                  type="number" 
                  placeholder="e.g. 5000" 
                  value={amount} 
                  onChange={(e) => setAmount(e.target.value)} 
                />
              </div>
              <div className="payment-methods">
                <div className="method selected">
                  <span className="icon">🏦</span>
                  <span className="text">UPI / Netbanking</span>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button 
                onClick={handleAddFunds} 
                className="btn btn-green full-width" 
                disabled={loading || !amount || amount <= 0}
              >
                {loading ? "Processing..." : "Confirm & Deposit"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Withdraw Funds Modal */}
      {showWithdrawModal && (
        <div className="modal-overlay" onClick={() => setShowWithdrawModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h4>Withdraw Funds</h4>
              <button className="close-btn" onClick={() => setShowWithdrawModal(false)}>&times;</button>
            </div>
            <div className="modal-body">
              <div className="input-group">
                <label>Withdrawal Amount (₹)</label>
                <input 
                  autoFocus
                  type="number" 
                  placeholder={`Max: ₹${balance.marginAvailable.toFixed(2)}`} 
                  value={amount} 
                  onChange={(e) => setAmount(e.target.value)} 
                />
                <small className="hint">Funds will be credited to your primary bank account.</small>
              </div>
            </div>
            <div className="modal-footer">
              <button 
                onClick={handleWithdrawFunds} 
                className="btn btn-blue full-width" 
                disabled={loading || !amount || amount <= 0 || amount > balance.marginAvailable}
              >
                {loading ? "Processing..." : "Confirm Withdrawal"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Funds;
