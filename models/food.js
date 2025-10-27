const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const foodSchema = new Schema({
  name: { type: String, required: true },
  quantity: { type: String },
  category: { type: String },
}, { timestamps: true });

module.exports = foodSchema; // Export schema (not model)
