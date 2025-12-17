const mongoose = require("mongoose");

const PropertySchema = new mongoose.Schema({
  title: String,
  price: String,
  description: String,
  bedrooms: Number,
  size: String,
  images: [String],
});

module.exports = mongoose.model("Property", PropertySchema);
