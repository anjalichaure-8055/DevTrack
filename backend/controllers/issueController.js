
const Issue = require("../models/Issue");

// REPORT AN ISSUE (Developer)
const reportIssue = async (req, res) => {
    try {
        const {
            title,
            description,
            task,
            priority
        } = req.body;

        if (!title || !description) {
            return res.status(400).json({
                message: "Title and description are required"
            });
        }

        const issue = await Issue.create({
            title,
            description,
            task: task || undefined,
            priority: priority || "Medium",
            reportedBy: req.user.id
        });

        res.status(201).json({
            message: "Issue reported successfully",
            issue
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET ALL ISSUES (Admin)
const getAllIssues = async (req, res) => {
    try {
        const issues = await Issue.find()
            .populate("reportedBy", "name email")
            .populate("task", "title");

        res.status(200).json(issues);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET MY ISSUES (Developer)
const getMyIssues = async (req, res) => {
    try {
        const issues = await Issue.find({
            reportedBy: req.user.id
        }).populate("task", "title");

        res.status(200).json(issues);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// UPDATE ISSUE STATUS (Admin)
const updateIssueStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const allowedStatuses = [
            "Open",
            "In Progress",
            "Resolved"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid issue status"
            });
        }

        const issue = await Issue.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!issue) {
            return res.status(404).json({
                message: "Issue not found"
            });
        }

        res.status(200).json({
            message: "Issue status updated successfully",
            issue
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    reportIssue,
    getAllIssues,
    getMyIssues,
    updateIssueStatus
};
