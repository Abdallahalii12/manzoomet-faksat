const express = require("express");
const router = express.Router();

const { assignFaxToDepartments } = require("../controllers/faxDepartmentController");
const authMiddleware = require("../middleware/authMiddleware");

// assign fax → multiple departments
router.post("/fax-departments", authMiddleware, assignFaxToDepartments);


module.exports = router;