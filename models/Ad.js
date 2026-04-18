const mongoose = require('mongoose');

const adSchema = new mongoose.Schema({
  title:     { type: String, required: true },
  text:      { type: String, required: true },
  author:    { type: String, default: 'Аноним' },
  category:  { type: String, default: 'Общее' },
  createdAt: { type: Date, default: Date.now }
});

adSchema.index({ title: 'text', text: 'text' });

module.exports = mongoose.model('Ad', adSchema);