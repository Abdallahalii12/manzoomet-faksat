const express = require("express");
const router = express.Router();

const { addEngineerReview } = require("../controllers/engineerController");
const authMiddleware = require("../middleware/authMiddleware");

// create review
router.post("/engineer-reviews", authMiddleware, addEngineerReview);

module.exports = router;