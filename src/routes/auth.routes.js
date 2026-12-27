const express = require("express");
const authController = require("../controllers/auth.controller");


const router = express.Router();

console.log("Auth routes loaded");

router.post("/register", authController.userRegister);
router.post("/login", authController.loginUser);


module.exports = router;