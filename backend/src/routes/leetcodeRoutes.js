const express = require("express");

const {
  getUserProfile,getSubmissions
} = require("../controllers/leetcodeController");


const router = express.Router();

router.get("/:username", getUserProfile);
router.get("/submissions/:username", getSubmissions);

module.exports = router;