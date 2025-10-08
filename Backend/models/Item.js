const mongoose = require('mongoose');

const ItemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  done: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Item', ItemSchema);
