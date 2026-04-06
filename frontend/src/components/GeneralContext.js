import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { Snackbar, Alert } from "@mui/material";

import BuyActionWindow from "./BuyActionWindow";
import SellActionWindow from "./SellActionWindow";

const GeneralContext = React.createContext({
  openBuyWindow: (uid) => {},
  closeBuyWindow: () => {},
  openSellWindow: (uid) => {},
  closeSellWindow: () => {},
  showNotification: (msg) => {},
  balance: { marginAvailable: 0, marginUsed: 0, openingBalance: 0 },
  fetchBalance: () => {},
  transactions: [],
  fetchTransactions: () => {},
  holdings: [],
  fetchHoldings: () => {},
});

export const GeneralContextProvider = (props) => {
  const [isBuyWindowOpen, setIsBuyWindowOpen] = useState(false);
  const [isSellWindowOpen, setIsSellWindowOpen] = useState(false);
  const [selectedStockUID, setSelectedStockUID] = useState("");

  const [balance, setBalance] = useState({
    marginAvailable: 0,
    marginUsed: 0,
    openingBalance: 0,
  });

  const [transactions, setTransactions] = useState([]);
  const [holdings, setHoldings] = useState([]);

  const [notification, setNotification] = useState({
    isOpen: false,
    message: "",
  });

  const fetchBalance = useCallback(() => {
    const userId = localStorage.getItem("userId");
    if (userId) {
      axios.get(`http://localhost:3002/balance/${userId}`)
        .then((res) => {
          setBalance(res.data);
        })
        .catch((err) => console.error("Error fetching balance:", err));
    }
  }, []);

  const fetchTransactions = useCallback(() => {
    const userId = localStorage.getItem("userId");
    if (userId) {
      axios.get(`http://localhost:3002/transactions/${userId}`)
        .then((res) => {
          setTransactions(res.data);
        })
        .catch((err) => console.error("Error fetching transactions:", err));
    }
  }, []);

  const fetchHoldings = useCallback(() => {
    axios.get("http://localhost:3002/allHoldings")
      .then((res) => {
        setHoldings(res.data || []);
      })
      .catch((err) => console.error("Error fetching holdings:", err));
  }, []);

  useEffect(() => {
    fetchBalance();
    fetchTransactions();
    fetchHoldings();

    const interval = setInterval(() => {
      fetchBalance();
      fetchTransactions();
      fetchHoldings();
    }, 5000);
    return () => clearInterval(interval);
  }, [fetchBalance, fetchTransactions, fetchHoldings]);

  const showNotification = (message) => {
    setNotification({
      isOpen: true,
      message: message,
    });
  };

  const handleCloseNotification = (event, reason) => {
    if (reason === 'clickaway') return;
    setNotification({ ...notification, isOpen: false });
  };

  // BUY
  const handleOpenBuyWindow = (uid) => {
    setSelectedStockUID(uid);
    setIsBuyWindowOpen(true);
  };

  const handleCloseBuyWindow = () => {
    setIsBuyWindowOpen(false);
    setSelectedStockUID("");
  };

  // SELL
  const handleOpenSellWindow = (uid) => {
    setSelectedStockUID(uid);
    setIsSellWindowOpen(true);
  };

  const handleCloseSellWindow = () => {
    setIsSellWindowOpen(false);
    setSelectedStockUID("");
  };

  return (
    <GeneralContext.Provider
      value={{
        openBuyWindow: handleOpenBuyWindow,
        closeBuyWindow: handleCloseBuyWindow,
        openSellWindow: handleOpenSellWindow,
        closeSellWindow: handleCloseSellWindow,
        showNotification: showNotification,
        balance: balance,
        fetchBalance: fetchBalance,
        transactions: transactions,
        fetchTransactions: fetchTransactions,
        holdings: holdings,
        fetchHoldings: fetchHoldings,
      }}
    >
      {props.children}

      {isBuyWindowOpen && (
        <BuyActionWindow uid={selectedStockUID} />
      )}

      {isSellWindowOpen && (
        <SellActionWindow uid={selectedStockUID} />
      )}

      <Snackbar
        open={notification.isOpen}
        autoHideDuration={3000}
        onClose={handleCloseNotification}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert onClose={handleCloseNotification} severity="success" sx={{ width: '100%' }}>
          {notification.message}
        </Alert>
      </Snackbar>
    </GeneralContext.Provider>
  );
};

export default GeneralContext;
