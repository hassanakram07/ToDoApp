const express = require("express");
const app = express();
const db = require("./config/mongoose-connection");

app.use(express.json());

app.get("/", function (req, res) {
  res.send("heyyy");
});

app.listen(3000);
