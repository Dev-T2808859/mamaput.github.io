const mongoose = require('mongoose');

const saleSchema = new mongoose.Schema({
  food: { type: mongoose.Schema.Types.ObjectId, ref: 'Food', required: true },
  quantity: { type: Number, required: true },
  totalAmount: Number,
  customerName: String,
  paymentStatus: { type: String, enum: ['paid', 'debt'], required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Sale', saleSchema);
