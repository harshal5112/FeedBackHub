const { Schema, model } = require('mongoose');
const schema = new Schema({
  customerName: { type: String, required: true, trim: true, minlength: 2, maxlength: 60 },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true, trim: true, minlength: 5, maxlength: 1000 },
  status: { type: String, enum: ['pending', 'reviewed'], default: 'pending' },
}, { timestamps: true });
schema.index({ createdAt: -1 });
module.exports = model('Feedback', schema);
