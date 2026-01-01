const mongoose = require("mongoose");

const TransactionSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["income", "expense"],
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    mode: {
      type: String,
      enum: ["online", "offline"],
      required: true,
    },
    paymentApp: {
      type: String,
      enum: ["", "Cash", "GPay", "Paytm", "Navi", "PhonePe"],
    },
    date: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

TransactionSchema.pre("save", function () {
  if (this.mode === "offline") {
    this.paymentApp = "Cash";
  }

  if (this.mode === "online" && !this.paymentApp) {
    throw new Error("paymentApp is required when mode is online");
  }
});

TransactionSchema.pre("findOneAndUpdate", function () {
  const update = this.getUpdate();
  if (!update) return;

  if (update.mode === "offline") {
    update.paymentApp = "Cash";
  }

  if (update.mode === "online" && !update.paymentApp) {
    throw new Error("paymentApp is required when mode is online");
  }

  this.setUpdate(update);
});

module.exports = mongoose.model("Transaction", TransactionSchema);
