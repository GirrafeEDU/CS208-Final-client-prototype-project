const express = require("express");
const router = express.Router();

// GET all tasks
router.get("/api/todos", function(req, res) {
    try {
        req.db.query("SELECT * FROM todos;", (err, results) => {
            if (err) {
                console.error("Error fetching todos:", err);

                return res.status(500).json({
                    message: "Unable to load tasks. Please try again later."
                });
            }

            res.json(results);
        });

    } catch (error) {
        console.error("Error fetching items:", error);

        res.status(500).json({
            message: "Unable to load tasks. Please try again later."
        });
    }
});

// POST create a new task
router.post("/create", function(req, res) {
    const { task } = req.body || {};

    // Reject empty or whitespace-only input
    if (typeof task !== "string" || !task.trim()) {
        return res.status(400).json({
            message: "Please enter a task."
        });
    }

    // Reject excessively long input
    if (task.length > 500) {
        return res.status(400).json({
            message: "Tasks cannot exceed 500 characters."
        });
    }

    try {
        req.db.query(
            "INSERT INTO todos (task) VALUES (?);",
            [task.trim()],
            (err, results) => {
                if (err) {
                    console.error("Error adding todo:", err);

                    return res.status(500).json({
                        message: "Unable to create task. Please try again."
                    });
                }

                console.log("Todo added successfully:", results);

                res.status(201).json({
                    message: "Task created successfully."
                });
            }
        );

    } catch (error) {
        console.error("Error adding todo:", error);

        res.status(500).json({
            message: "Something went wrong. Please try again."
        });
    }
});

// POST delete an existing task
router.post("/delete", function(req, res) {
    const { id } = req.body || {};

    // Validate task ID
    if (!Number.isSafeInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "Invalid task ID."
        });
    }

    try {
        req.db.query(
            "DELETE FROM todos WHERE id = ?;",
            [id],
            (err, results) => {
                if (err) {
                    console.error("Error deleting todo:", err);

                    return res.status(500).json({
                        message: "Unable to delete task. Please try again."
                    });
                }

                if (results.affectedRows === 0) {
                    return res.status(404).json({
                        message: "This task could not be found."
                    });
                }

                console.log("Todo deleted successfully:", results);

                res.status(200).json({
                    message: "Task deleted successfully."
                });
            }
        );

    } catch (error) {
        console.error("Error deleting todo:", error);

        res.status(500).json({
            message: "Something went wrong. Please try again."
        });
    }
});

module.exports = router;