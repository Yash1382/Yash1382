const express = require("express");
const { body } = require("express-validator");
const router = express.Router();
const { createVipRegistration } = require("../controllers/vipController");

const rules = [
  body("name").trim().isLength({ min: 2, max: 120 }),
  body("email").trim().isEmail().normalizeEmail(),
  body("phone").trim().isLength({ min: 7, max: 30 }).matches(/^[0-9+().\-\s]+$/),
  body("interest").optional({ values: "falsy" }).trim().isLength({ max: 120 })
];

router.post("/", rules, createVipRegistration);
module.exports = router;
