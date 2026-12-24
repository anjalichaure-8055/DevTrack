
const Task = require("../models/Task");
const User = require("../models/User");

// CREATE TASK (Admin only)
const createTask = async (req, res) => {
    try {
        const {
            title,
            description,
            assignedTo,
            priority,
            deadline
        } = req.body;

        if (!title || !description || !assignedTo || !deadline) {
            return res.status(400).json({
                message: "Please provide all required fields"
            });
        }

        // Check whether assigned user is a Developer
        const developer = await User.findOne({
            _id: assignedTo,
            role: "Developer"
        });

        if (!developer) {
            return res.status(404).json({
                message: "Developer not found"
            });
        }

        const task = await Task.create({
            title,
            description,
            assignedTo,
            assignedBy: req.user.id,
            priority,
            deadline
        });

        res.status(201).json({
            message: "Task created successfully",
            task
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET ALL TASKS (Admin only)
const getAllTasks = async (req, res) => {
    try {
        const tasks = await Task.find()
            .populate("assignedTo", "name email")
            .populate("assignedBy", "name email");

        res.status(200).json(tasks);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET DEVELOPER'S TASKS
const getMyTasks = async (req, res) => {
    try {
        const tasks = await Task.find({
            assignedTo: req.user.id
        }).populate("assignedBy", "name email");

        res.status(200).json(tasks);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// UPDATE TASK STATUS (Assigned Developer)

const updateTaskStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const allowedStatuses = [
            "Pending",
            "In Progress",
            "Completed"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid task status"
            });
        }

        // Find task by ID
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        // Developers can update only their assigned tasks
        if (
            req.user.role === "Developer" &&
            task.assignedTo.toString() !== req.user.id.toString()
        ) {
            return res.status(403).json({
                message: "You are not authorized to update this task"
            });
        }

        // Admin can update any task
        task.status = status;
        await task.save();

        res.status(200).json({
            message: "Task status updated successfully",
            task
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


module.exports = {
    createTask,
    getAllTasks,
    getMyTasks,
    updateTaskStatus
};
