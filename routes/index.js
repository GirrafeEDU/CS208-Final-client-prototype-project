const express = require("express");
const router = express.Router();

// Remove unwanted control characters and surrounding whitespace
function sanitizeInput(value) {
    return value
        .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
        .trim();
}

// GET all comments, newest first
router.get("/api/comments", function (req, res) {
    try {
        req.db.query(
            "SELECT * FROM comments ORDER BY createdAt DESC, id DESC;",
            (err, results) => {
                if (err) {
                    console.error("Error fetching comments:", err);

                    return res.status(500).json({
                        message: "Unable to load comments. Please try again later."
                    });
                }

                res.json(results);
            }
        );

    } catch (error) {
        console.error("Error fetching comments:", error);

        res.status(500).json({
            message: "Unable to load comments. Please try again later."
        });
    }
});

// POST create a new comment
router.post("/createComment", function (req, res) {
    const { customer, comment } = req.body || {};

    // Validate customer name type
    if (typeof customer !== "string") {
        return res.status(400).json({
            message: "Please enter a valid name."
        });
    }

    // Validate comment type
    if (typeof comment !== "string") {
        return res.status(400).json({
            message: "Please enter a valid comment."
        });
    }

    // Validate name length
    if (customer.length > 50) {
        return res.status(400).json({
            message: "Names cannot exceed 50 characters."
        });
    }

    // Validate comment length
    if (comment.length > 500) {
        return res.status(400).json({
            message: "Comments cannot exceed 500 characters."
        });
    }

    // Sanitize customer input
    const cleanCustomer = sanitizeInput(customer);
    const cleanComment = sanitizeInput(comment);

    // Reject empty or whitespace-only names
    if (!cleanCustomer) {
        return res.status(400).json({
            message: "Please enter your name."
        });
    }

    // Reject empty or whitespace-only comments
    if (!cleanComment) {
        return res.status(400).json({
            message: "Please enter a comment."
        });
    }


    // Insert sanitized comment into database
    try {
        req.db.query(
            "INSERT INTO comments (customerName, comment) VALUES (?, ?);",
            [cleanCustomer, cleanComment],
            (err, results) => {
                if (err) {
                    console.error("Error adding comment:", err);

                    return res.status(500).json({
                        message: "Unable to submit comment to the database. Please try again."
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