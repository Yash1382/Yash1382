const mongoose = require("mongoose");

const inquirySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  email: { type: String, required: true, lowercase: true, trim: true, maxlength: 254 },
  phone: { type: String, required: true, trim: true, maxlength: 30 },
  propertyType: { type: String, trim: true, maxlength: 50 },
  propertyId: { type: mongoose.Schema.Types.ObjectId, ref: "Property" },
  message: { type: String, required: true, trim: true, maxlength: 3000 },
  createdAt: { type: Date, default: Date.now }
}, { timestamps: false });

inquirySchema.index({ email: 1, createdAt: -1 });

module.exports = mongoose.model("Inquiry", inquirySchema);
