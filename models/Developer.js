const mongoose = require("mongoose");

const developerSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true, maxlength: 160 },
  logoUrl: { type: String, required: true },
  description: { type: String, required: true, maxlength: 3000 },
  totalProjectsCompleted: { type: Number, required: true, min: 0 },
  activeProjects: { type: Number, required: true, min: 0 },
  flagshipProjects: [{ type: String }],
  featuredProjects: [{ type: mongoose.Schema.Types.ObjectId, ref: "Property" }],
  website: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model("Developer", developerSchema);
