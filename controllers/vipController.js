const { validationResult } = require("express-validator");
const VipRegistration = require("../models/VipRegistration");

exports.createVipRegistration = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(422).json({ error: "Validation failed", details: errors.array() });

    await VipRegistration.create({
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone,
      interest: req.body.interest
    });

    res.status(201).json({ message: "VIP registration received. Our private-client team will be in touch." });
  } catch (error) {
    next(error);
  }
};
