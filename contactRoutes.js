const express = require("express");
const { body } = require("express-validator");
const router = express.Router();
const { createContact } = require("../controllers/contactController");

const rules = [
  body("name").trim().isLength({ min: 2, max: 120 }),
  body("email").trim().isEmail().normalizeEmail(),
  body("phone").trim().isLength({ min: 7, max: 30 }).matches(/^[0-9+().\-\s]+$/),
  body("propertyType").optional({ values: "falsy" }).trim().isLength({ max: 50 }),
  body("propertyId").optional({ values: "falsy" }).isMongoId(),
  body("message").trim().isLength({ min: 10, max: 3000 })
];

router.post("/", rules, createContact);
module.exports = router;
