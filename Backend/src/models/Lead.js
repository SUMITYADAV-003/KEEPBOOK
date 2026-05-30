const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  phone: { type: String, required: true, trim: true },
  email: { type: String, trim: true },
  businessName: { type: String, trim: true },
  service: {
    type: String,
    required: true,
    enum: ["GST Compliance", "Income Tax", "TDS", "P-Tax", "PF", "ESI", "ROC", "Internal Audit"],
  },
  message: { type: String, trim: true },
  status: {
    type: String,
    enum: ["New", "Called", "Converted"],
    default: "New",
  },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Lead", leadSchema);
