const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 160 },
  description: { type: String, required: true, trim: true, maxlength: 3000 },
  price: { type: Number, required: true, min: 0 },
  location: { type: String, required: true, trim: true, maxlength: 160 },
  propertyType: {
    type: String,
    required: true,
    enum: ["Villa", "Apartment", "Penthouse", "Commercial"]
  },
  bedrooms: { type: Number, required: true, min: 0, max: 50 },
  bathrooms: { type: Number, required: true, min: 0, max: 50 },
  sqft: { type: Number, required: true, min: 0 },
  images: [{ type: String, required: true }],
  status: { type: String, enum: ["Available", "Sold", "Rent"], default: "Available" },
  featured: { type: Boolean, default: false },
  developerId: { type: mongoose.Schema.Types.ObjectId, ref: "Developer" }
}, { timestamps: true });

propertySchema.index({ propertyType: 1, price: 1, location: 1 });
propertySchema.index({ featured: 1, createdAt: -1 });

module.exports = mongoose.model("Property", propertySchema);
