const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
  name: String,
  fatherName: String,
  email: String,
  location: String,
});

module.exports = mongoose.model("user", userSchema);
