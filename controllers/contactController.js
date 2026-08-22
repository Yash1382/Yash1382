const { validationResult } = require("express-validator");
const Inquiry = require("../models/Inquiry");

exports.createContact = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(422).json({ error: "Validation failed", details: errors.array() });

    const inquiry = await Inquiry.create({
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone,
      propertyType: req.body.propertyType,
      propertyId: req.body.propertyId || undefined,
      message: req.body.message
    });

    res.status(201).json({
      message: "Thank you. Your inquiry has been received.",
      id: inquiry._id
    });
  } catch (error) {
    next(error);
  }
};
