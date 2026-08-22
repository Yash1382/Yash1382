const Property = require("../models/Property");

exports.getProperties = async (req, res, next) => {
  try {
    const { type, minPrice, maxPrice, location, featured } = req.query;
    const query = {};

    if (type && type !== "All") query.propertyType = type;
    if (location) query.location = { $regex: location.trim(), $options: "i" };
    if (featured !== undefined) query.featured = featured === "true";

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    const properties = await Property.find(query)
      .populate("developerId", "name website")
      .sort({ featured: -1, createdAt: -1 })
      .lean();

    res.json(properties);
  } catch (error) {
    next(error);
  }
};

exports.getPropertyById = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id)
      .populate("developerId", "name website description")
      .lean();

    if (!property) return res.status(404).json({ error: "Property not found" });
    res.json(property);
  } catch (error) {
    if (error.name === "CastError") return res.status(400).json({ error: "Invalid property ID" });
    next(error);
  }
};
