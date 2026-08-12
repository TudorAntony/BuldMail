const mongoose = require('mongoose');

const emailSchema = new mongoose.Schema({
  subject: { type: String, required: true },
  body: { type: String, required: true },
  recipients: { type: [String], required: true },
  status: { type: String, enum: ['sent', 'failed'], required: true },
  errorMessage: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Email', emailSchema);