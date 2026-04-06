require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");
const { TransactionModel } = require("./model/TransactionModel");
const UserModel = require("./model/UserModel");
const bcrypt = require("bcryptjs");

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;

const app = express();

app.use(cors());
app.use(bodyParser.json());

// ─── AUTH ROUTES ───────────────────────────────────────────

app.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ error: "All fields are required" });

    const userExists = await UserModel.findOne({ email });
    if (userExists) return res.status(400).json({ error: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await UserModel.create({ name, email, password: hashedPassword });

    res.json({ message: "Registered successfully", userId: user._id, userName: user.name });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await UserModel.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(400).json({ error: "Invalid credentials" });
    }
    res.json({ message: "Login successful", userId: user._id, userName: user.name });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── DATA ROUTES ──────────────────────────────────────────

app.get("/allHoldings", async (req, res) => {
  try {
    res.json(await HoldingsModel.find({}));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/allPositions", async (req, res) => {
  try {
    res.json(await PositionsModel.find({}));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── ORDER ROUTES ─────────────────────────────────────────

app.post("/newOrder", async (req, res) => {
  try {
    const { userId, name, qty, price, mode } = req.body;
    if (!userId || !name || !qty || !price || !mode) return res.status(400).json({ error: "All fields are required" });

    const user = await UserModel.findById(userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    const orderCost = qty * price;
    if (mode === "BUY") {
      if (user.marginAvailable < orderCost) return res.status(400).json({ error: "Insufficient margin" });
      user.marginAvailable -= orderCost;
      user.marginUsed += orderCost;
    } else {
      user.marginAvailable += orderCost;
      user.marginUsed -= orderCost;
    }

    await new OrdersModel({ name, qty, price, mode }).save();
    await user.save();

    console.log(`✅ Order: ${mode} ${name} | User: ${userId} | Status: Success`);
    res.json({ message: "Order placed successfully" });
  } catch (err) {
    console.error(`❌ Order Error: ${err.message}`);
    res.status(500).json({ error: err.message });
  }
});

app.get("/orders", async (req, res) => {
  try {
    res.json(await OrdersModel.find({}));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── FUND ROUTES ──────────────────────────────────────────

app.post("/add-funds", async (req, res) => {
  try {
    const { userId, amount } = req.body;
    if (!userId || !amount || amount <= 0) return res.status(400).json({ error: "Invalid userId or amount" });

    // Step 1: Create Transaction Log First (If this fails, balance won't update incorrectly)
    const transaction = await TransactionModel.create({
      userId: new mongoose.Types.ObjectId(userId),
      type: "ADD",
      amount: Number(amount)
    });

    // Step 2: Update User Balance
    const user = await UserModel.findByIdAndUpdate(
      userId,
      { $inc: { marginAvailable: Number(amount), openingBalance: Number(amount) } },
      { new: true }
    );

    console.log(`✅ Funds Added: ₹${amount} | User: ${userId} | TxID: ${transaction._id}`);
    res.json({ message: "Funds added successfully", balance: user.marginAvailable });
  } catch (err) {
    console.error(`❌ Add Funds Error: ${err.message}`);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
});

app.post("/withdraw-funds", async (req, res) => {
  try {
    const { userId, amount } = req.body;
    const user = await UserModel.findById(userId);
    if (!user || user.marginAvailable < amount) return res.status(400).json({ error: "Insufficient balance" });

    // Step 1: Create Transaction Log
    const transaction = await TransactionModel.create({
      userId: new mongoose.Types.ObjectId(userId),
      type: "WITHDRAW",
      amount: Number(amount)
    });

    // Step 2: Update Balance
    user.marginAvailable -= Number(amount);
    user.openingBalance -= Number(amount);
    await user.save();

    console.log(`✅ Funds Withdrawn: ₹${amount} | User: ${userId} | TxID: ${transaction._id}`);
    res.json({ message: "Funds withdrawn successfully" });
  } catch (err) {
    console.error(`❌ Withdrawal Error: ${err.message}`);
    res.status(500).json({ error: err.message });
  }
});

app.get("/balance/:userId", async (req, res) => {
  try {
    const user = await UserModel.findById(req.params.userId);
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json({ marginAvailable: user.marginAvailable, marginUsed: user.marginUsed, openingBalance: user.openingBalance });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/transactions/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const transactions = await TransactionModel.find({ userId }).sort({ createdAt: -1 });
    res.json(transactions);
  } catch (err) {
    console.error(`❌ Fetch Transactions Error: ${err.message}`);
    res.status(500).json({ error: err.message });
  }
});

// ─── START SERVER ─────────────────────────────────────────

const startServer = async () => {
  try {
    await mongoose.connect(uri);
    console.log("DB connected successfully!");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error("Failed to connect to DB:", err.message);
    process.exit(1);
  }
};

startServer();
