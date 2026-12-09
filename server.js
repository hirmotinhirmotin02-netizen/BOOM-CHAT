
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const path = require("path");
const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static(__dirname));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "app.html"));
});

app.get("/api", (req, res) => {
  res.json({
    app: "ZEVORA AI",
    status: "running",
    message: "Welcome to ZEVORA AI"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("ZEVORA AI running on port " + PORT);
});
