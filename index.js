const cors = require("cors");
const dotenv = require("dotenv");
const express = require("express");
const mongoose = require("mongoose");
const authRoutes = require("./routes/authRoutes");
const transactionRoutes = require("./routes/TransactionRoutes");

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 5000;
const MongoDb_Url = process.env.MONGODB_URL;

app.get("/", (req, res) => {
  res.send("Expense Tracker API is running 🚀");
});

app.use("/auth", authRoutes);
app.use("/", transactionRoutes);

mongoose
  .connect(MongoDb_Url)
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err);
  });
