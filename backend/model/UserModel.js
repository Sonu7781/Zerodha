const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  marginAvailable: {
    type: Number,
    default: 0
  },

  marginUsed: {
    type: Number,
    default: 0
  },

  openingBalance: {
    type: Number,
    default: 0
  }

}, { timestamps: true });

module.exports = mongoose.model("users", UserSchema);
