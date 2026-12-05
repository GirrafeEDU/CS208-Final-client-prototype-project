const express = require("express");
const router = express.Router();

// GET all tasks
router.get("/api/comments", function(req, res) {
    try {
        req.db.query("SELECT * FROM comments;", (err, results) => {
            if (err) {
                console.error("Error fetching comments:", err);

                return res.status(500).json({
                    message: "Unable to load tasks. Please try again later."
                });
            }
            res.json(results);
        });

    } catch (error) {
        console.error("Error fetching items:", error);

        res.status(500).json({
            message: "Unable to load comments. Please try again later."
        });
    }
});

 // POST create a new comment
router.post("/createComment", function(req, res) {
    const { customer, comment } = req.body || {};

    // Validate customer name
    if (typeof customer !== "string" || !customer.trim()) {
        return res.status(400).json({
            message: "Please enter your name."
        });
    }

    // Validate comment
    if (typeof comment !== "string" || !comment.trim()) {
        return res.status(400).json({
            message: "Please enter a comment."
        });
    }

    // Validate character lengths
    if (customer.length > 50) {
        return res.status(400).json({
            message: "Names cannot exceed 50 characters."
        });
    }

    if (comment.length > 500) {
        return res.status(400).json({
            message: "Comments cannot exceed 500 characters."
        });
    }

    // Insert comment into database
    try {
        req.db.query(
            "INSERT INTO comments (customerName, comment) VALUES (?, ?);",
            [customer.trim(), comment.trim()],
            (err, results) => {
                if (err) {
                    console.error("Error adding comment:", err);

                    return res.status(500).json({
                        message: "Unable to submit comment. Please try again."
                    });
                }

                res.status(201).json({
                    message: "Comment submitted successfully."
                });
            }
        );
    } catch (error) {
        console.error("Error adding comment:", error);

        res.status(500).json({
            message: "Something went wrong. Please try again later."
        });
    }
});




module.exports = router;