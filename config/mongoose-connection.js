const mongoose = require("mongoose");
const config = require("config");

mongoose
  .connect(`${config.get("MONGODB_URI")}/ToDoAPP`)
  .then(function () {
    console.log("connected");
  })
  .catch(function (err) {
    console.error(err);
  });

  module.exports = mongoose.connection;
  
