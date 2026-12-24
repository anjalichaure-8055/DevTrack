
const express = require("express");
const router = express.Router();

const {
    reportIssue,
    getAllIssues,
    getMyIssues,
    updateIssueStatus
} = require("../controllers/issueController");

const {
    protect,
    authorizeRoles
} = require("../middleware/authMiddleware");

// Developer routes
router.post("/", protect, authorizeRoles("Developer"), reportIssue);
router.get("/my-issues", protect, authorizeRoles("Developer"), getMyIssues);

// Admin routes
router.get("/", protect, authorizeRoles("Admin"), getAllIssues);
router.put("/:id/status", protect, authorizeRoles("Admin"), updateIssueStatus);

module.exports = router;
