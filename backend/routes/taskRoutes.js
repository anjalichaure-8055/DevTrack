
const express = require("express");
const router = express.Router();

const {
    createTask,
    getAllTasks,
    getMyTasks,
    updateTaskStatus
} = require("../controllers/taskController");

const {
    protect,
    authorizeRoles
} = require("../middleware/authMiddleware");

// Admin routes
router.post("/", protect, authorizeRoles("Admin"), createTask);
router.get("/", protect, authorizeRoles("Admin"), getAllTasks);

// Developer routes
router.get("/my-tasks", protect, authorizeRoles("Developer"), getMyTasks);

router.put(
    "/:id/status",
    protect,
    authorizeRoles("Developer","Admin"),
    updateTaskStatus
);

module.exports = router;
