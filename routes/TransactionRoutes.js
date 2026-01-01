const express = require("express");
const Transaction = require("../models/Transaction.js");
const authMiddleware = require("../middleware/authMiddleware.js");

const router = express.Router();

router.get("/transactions", authMiddleware, async (req, res) => {
  const transactions = await Transaction.find();
  res.json(transactions);
});

router.post("/transactions/add", authMiddleware, async (req, res) => {
  try {
    const addtransaction = await Transaction.create(req.body);
    res.json(addtransaction);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

router.delete("/transactions/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    const deletedTransaction = await Transaction.findByIdAndDelete(id);

    if (!deletedTransaction) {
      return res.status(404).json({
        message: "Transaction not found",
      });
    }

    res.json({
      message: "Transaction deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
});

router.put("/transactions/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const updatedData = req.body;

    const updatedTransaction = await Transaction.findByIdAndUpdate(
      id,
      updatedData,
      { new: true }
    );

    if (!updatedTransaction) {
      return res.status(404).json({
        message: "Transaction not found",
      });
    }

    res.json({
      message: "Transaction updated successfully",
      data: updatedTransaction,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
});

module.exports = router;
