const mongoose = require("mongoose");
const { transactionSchema } = require("../schemas/TransactionSchema");

// Correct model creation syntax (no 'new' keyword)
const TransactionModel = mongoose.model("Transaction", transactionSchema);

module.exports = { TransactionModel };