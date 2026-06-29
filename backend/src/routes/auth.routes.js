const express = require("express");
const router = express.Router();
const {signup, login, logout, getCurrUser} = require("../controllers/auth.controller");

router.post("/signup", signup);
router.post("/login", login);
router.get("/logout", logout);
router.get("/get-user", getCurrUser);

module.exports = router;