const Developer = require("../models/Developer");

exports.getDevelopers = async (_req, res, next) => {
  try {
    const developers = await Developer.find()
      .populate("featuredProjects")
      .sort({ name: 1 })
      .lean();
    res.json(developers);
  } catch (error) {
    next(error);
  }
};
