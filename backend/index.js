require("dotenv").config();

const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");

const cors = require("cors");
const bodyParser = require("body-parser");

const express = require("express");
const mongoose = require("mongoose");

const authRoutes = require("./routes/authRoutes");
const { verifyToken } = require("./middleware/auth");

const PORT = process.env.PORT || 3002;
const uri = process.env.PORT_URL;

const app = express();

app.use(cors());
app.use(bodyParser.json());

// ---------- AUTHENTICATION routes (public) ----------

app.use("/api/auth", authRoutes);

// ---------- AUTHORIZATION-protected app routes ----------

app.get("/allHoldings", verifyToken, async (req, res) => {
  let allHoldings = await HoldingsModel.find({});
  res.json(allHoldings);
});

app.get("/allPositions", verifyToken, async (req, res) => {
  let allPositions = await PositionsModel.find({});
  res.json(allPositions);
});


// all orders rout

app.get("/allOrders", verifyToken, async (req, res) => {
  let myOrders = await OrdersModel.find({ user: req.userId });
  res.json(myOrders);
});

app.post("/newOrder", verifyToken, async (req, res) => {
  try {
    const { name, qty, price, mode } = req.body;
    let newOrder = new OrdersModel({
      name,
      qty,
      price,
      mode,
      user: req.userId,
    });
    await newOrder.save();
    res.status(201).json(newOrder);
  } catch (error) {
    console.error("Error saving order:", error);
    res.status(500).send("An error occurred while saving the order.");
  }
});

// 1. Connect to the database FIRST using Promises
mongoose
  .connect(uri)
  .then(() => {
    console.log("DB connected!");
    app.listen(PORT, () => {
      console.log(`App is started on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Database connection failed:", error);
  });
