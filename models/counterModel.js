const mongoose = require("mongoose");

const CounterSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true }, // e.g., "productId"
  seq: { type: Number, default: 0 }, // The current number
});

const Counter = mongoose.model("Counter", CounterSchema);
module.exports = Counter;
