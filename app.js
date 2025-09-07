const express = require("express");
const cookieParser = require("cookie-parser");
const app = express();
const db = require("./config/mongoose-connection");
const userRoute = require("./routes/userRoute");
const taskRoute = require("./routes/taskRoute")
require("dotenv").config();

app.use(express.json());
app.use(cookieParser());

app.get("/", function (req, res) {
  res.send("heyyy");
});

app.use("/api/user", userRoute);
app.use("/api/task" , taskRoute)

app.listen(5000, ()=>{
  console.log("server is running on 5000 port")
})
