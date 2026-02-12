const express = require("express");
const app = express();

const config = require("./config.json");

//== connect to database
const mongoURI =
  config.MONGODB_URI || "mongodb://localhost:27017" + "/newsFeed";

let mongoose = require("mongoose");
const Leaderboard = require("./model");

mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
const db = mongoose.connection;
db.on("error", (err) => console.log(err));
db.once("open", () => console.log("connected to database"));

const onePageArticleCount = 20;

// Parse JSON bodies (as sent by API clients)
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).send("hello world!");
});

// your code here!

app.post("/add", (req, res) => {
  const { num1, num2 } = req.body;
  if (typeof num1 !== "number" || typeof num2 !== "number") {
    return { status: "error", message: "Invalid data types" };
  }
  if (num1 < -1000000 || num2 < -1000000) {
    return { status: "error", message: "Underflow" };
  }
  if (num1 > 1000000 || num2 > 1000000) {
    return { status: "error", message: "Overflow" };
  }

  const sum = num1 + num2;
  if (sum < -1000000) {
    return res.json({ status: "error", message: "Underflow" });
  }
  if (sum > 1000000) {
    return res.json({ status: "error", message: "Overflow" });
  }

  res.json({
    status: "success",
    message: "the sum of given two numbers",
    sum: sum,
  });
});

app.post("/sub", (req, res) => {
  const { num1, num2 } = req.body;
  if (typeof num1 !== "number" || typeof num2 !== "number") {
    return { status: "error", message: "Invalid data types" };
  }
  if (num1 < -1000000 || num2 < -1000000) {
    return { status: "error", message: "Underflow" };
  }
  if (num1 > 1000000 || num2 > 1000000) {
    return { status: "error", message: "Overflow" };
  }

  const sub = num1 - num2;
  if (sub < -1000000) {
    return res.json({ status: "error", message: "Underflow" });
  }
  if (sub > 1000000) {
    return res.json({ status: "error", message: "Overflow" });
  }

  res.json({
    status: "success",
    message: "the difference of given two numbers",
    sub: sub,
  });
});

app.post("/multiply", (req, res) => {
  const { num1, num2 } = req.body;
  if (typeof num1 !== "number" || typeof num2 !== "number") {
    return { status: "error", message: "Invalid data types" };
  }
  if (num1 < -1000000 || num2 < -1000000) {
    return { status: "error", message: "Underflow" };
  }
  if (num1 > 1000000 || num2 > 1000000) {
    return { status: "error", message: "Overflow" };
  }

  const mul = num1 * num2;
  if (mul < -1000000) {
    return res.json({ status: "error", message: "Underflow" });
  }
  if (mul > 1000000) {
    return res.json({ status: "error", message: "Overflow" });
  }

  res.json({
    status: "success",
    message: "the product of given numbers",
    mul: mul,
  });
});

app.post("/divide", (req, res) => {
  const { num1, num2 } = req.body;
  if (typeof num1 !== "number" || typeof num2 !== "number") {
    return { status: "error", message: "Invalid data types" };
  }
  if (num1 < -1000000 || num2 < -1000000) {
    return { status: "error", message: "Underflow" };
  }
  if (num1 > 1000000 || num2 > 1000000) {
    return { status: "error", message: "Overflow" };
  }
  if (num2 === 0) {
    return res.json({
      status: "error",
      message: "Cannot divide by zero",
    });
  }

  const divide = num1 / num2;
  if (divide < -1000000) {
    return res.json({ status: "error", message: "Underflow" });
  }
  if (divide > 1000000) {
    return res.json({ status: "error", message: "Overflow" });
  }

  res.json({
    status: "success",
    message: "the sum of given two numbers",
    divide: divide,
  });
});
// ==end==

module.exports = { app, db };
