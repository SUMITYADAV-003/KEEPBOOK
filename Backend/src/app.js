const express = require("express");
const cors = require("cors");
const leadRoutes = require("./routes/leadRoutes");
const authRoutes = require("./routes/authRoutes");
const path = require("path");


const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, "..", "public", "dist")));

app.get("/", (req, res) => {
  res.json({ message: "KeepBooks API is running" });
});

app.use("/api/leads", leadRoutes);
app.use("/api/auth", authRoutes);

// console.log("__dirname data :-  " + __dirname)

// Path *
app.get("*name", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "public", "dist", "index.html"))
})

module.exports = app;
