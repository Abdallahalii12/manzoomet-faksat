const express = require("express");
const router = express.Router();
const verifyToken = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");
const authMiddleware = require("../middleware/authMiddleware");

const { createFax, getFaxes, updateFaxStatus, engineerUpdateFax, kbeerDecision } = require("../controllers/faxController");

router.post("/", authMiddleware, createFax);

router.get("/", authMiddleware, getFaxes);

router.post("/:id/decision", authMiddleware, kbeerDecision);

router.put("/engineer/:id", verifyToken, allowRoles("engineer"), engineerUpdateFax);

router.put("/:id", authMiddleware, updateFaxStatus);

module.exports = router;