const express = require("express");

const router = express.Router();


const {login,register} = require("../controllers/authController");







router.post("/login",login);
router.post("/register",register);
const authMiddleware = require("../middleware/authMiddleware");

router.get("/test", authMiddleware, (req, res) => {
    res.json({
        message: "You are authenticated",
        user: req.user
    });
});



module.exports = router;