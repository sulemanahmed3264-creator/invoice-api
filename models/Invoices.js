
const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
  description: { type: String, required: true },
  quantity: { type: Number, required: true, min: 1 },
  price: { type: Number, required: true, min: 0 },
});

const invoiceSchema = new mongoose.Schema(
  {
    invoiceNumber: {
      type: String,
      required: true,
      unique: true,
    },

    customerName: {
      type: String,
      required: true,
    },

    customerEmail: String,

    dueDate: {
      type: Date,
      required: false,
    },

    items: {
      type: [itemSchema],
      validate: [(items) => items.length > 0, "Add at least one item"],
    },

    total: {
      type: Number,
      default: 0,
    },

    status: {
      type: String,
      enum: ["Paid", "Unpaid"],
      default: "Unpaid",
    },
  },
  { timestamps: true }
);

// Calculate total before saving
invoiceSchema.pre("validate", function () {
  this.total = this.items.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );
});

module.exports = mongoose.model("Invoice", invoiceSchema);
