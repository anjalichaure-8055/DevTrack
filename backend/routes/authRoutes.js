
const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser,
    getDevelopers
} = require("../controllers/authController");

const { protect, authorizeRoles } = require("../middleware/authMiddleware");

router.post("/register", registerUser);
router.post("/login", loginUser);

// Admin can view all developers
router.get("/developers", protect, authorizeRoles("Admin"), getDevelopers);

module.exports = router;
