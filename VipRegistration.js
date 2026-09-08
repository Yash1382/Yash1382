const mongoose = require("mongoose");

const vipRegistrationSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  email: { type: String, required: true, lowercase: true, trim: true, maxlength: 254 },
  phone: { type: String, required: true, trim: true, maxlength: 30 },
  interest: { type: String, trim: true, maxlength: 120 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("VipRegistration", vipRegistrationSchema);
