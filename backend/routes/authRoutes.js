const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

router.post("/register", authController.register);

// ✅ THIS IS MISSING (LOGIN ROUTE)
router.post("/login", authController.login);

module.exports = router;