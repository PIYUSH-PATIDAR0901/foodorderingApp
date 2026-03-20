const mongoose = require("mongoose");

const menuSchema = new mongoose.Schema({
  name: String,
  price: String,
  category: String,

  owner:{
    type: mongoose.Schema.Types.ObjectId,
    ref: "USer"
  }
});

module.exports = mongoose.model("Menu", menuSchema);
