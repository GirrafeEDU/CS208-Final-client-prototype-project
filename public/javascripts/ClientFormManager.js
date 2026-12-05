// Comment form elements
const commentForm = document.getElementById("comment-form");
const nameInput = document.getElementById("customer-name");
const commentInput = document.getElementById("customer-comment");
const submitButton = document.getElementById("submit-comment");
const errorMessage = document.getElementById("errorMessage");
const submissionStatus = document.getElementById("submission-status");

// Comment display elements
const commentsContainer = document.getElementById("comments-container");
const commentTemplate = document.getElementById("comment-template");
const loadingMessage = document.getElementById("loading-message");
const emptyMessage = document.getElementById("empty-message");
const commentsError = document.getElementById("comments-error");
const loadMoreButton = document.getElementById("load-more");

let comments = [];
let displayedComments = 0;
const commentsPerPage = 5;

// Load comments when the page opens
document.addEventListener("DOMContentLoaded", loadComments);

// Display form error
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.hidden = false;
}

// Hide form error
function hideError() {
    errorMessage.textContent = "";
    errorMessage.hidden = true;
}

// Retrieve comments from the server
async function loadComments() {
    try {
        commentsError.hidden = true;
        loadingMessage.hidden = false;
        emptyMessage.hidden = true;
        loadMoreButton.hidden = true;

        const response = await fetch("/api/comments");

        if (!response.ok) {
            commentsError.textContent = "Unable to load comments. Please try again later.";
            commentsError.hidden = false;
            return;
        }

        comments = await response.json();

        // Clear previously displayed comments
        commentsContainer.replaceChildren();
        displayedComments = 0;

        // Check for an empty database
        if (comments.length === 0) {
            emptyMessage.hidden = false;
            return;
        }

        displayComments();

    } catch (error) {
        console.error(error);
        commentsError.textContent = "Unable to load comments. Please try again later.";
        commentsError.hidden = false;

    } finally {
        loadingMessage.hidden = true;
    }
}

// Display the next batch of comments
function displayComments() {
    const nextComments = comments.slice(
        displayedComments,
        displayedComments + commentsPerPage
    );

    for (const comment of nextComments) {
        const newComment = commentTemplate.content.cloneNode(true);

        const author = newComment.querySelector(".comment-author");
        const date = newComment.querySelector(".comment-date");
        const text = newComment.querySelector(".comment-text");

        // Display customer input as plain text to prevent XSS
        author.textContent = comment.customerName;
        text.textContent = comment.comment;

        // Format the server-generated timestamp
        const timestamp = new Date(comment.createdAt);

        if (!Number.isNaN(timestamp.getTime())) {
            date.textContent = timestamp.toLocaleString();
            date.dateTime = timestamp.toISOString();
        } else {
            date.textContent = "Date unavailable";
        }

        // Add comment to the page
        commentsContainer.appendChild(newComment);
    }

    displayedComments += nextComments.length;

    // Hide button when all comments are displayed
    loadMoreButton.hidden = displayedComments >= comments.length;
}

// Load the next batch of comments
loadMoreButton.addEventListener("click", displayComments);

// Handle comment submission
commentForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    // Prevent duplicate submissions
    if (submitButton.disabled) {
        return;
    }

    hideError();
    submissionStatus.textContent = "";

    // Validate customer name
    if (!nameInput.value.trim()) {
        showError("Please enter your name.");
        nameInput.focus();
        return;
    }

    // Validate comment
    if (!commentInput.value.trim()) {
        showError("Please enter a comment.");
        commentInput.focus();
        return;
    }

    // Validate name length
    if (nameInput.value.length > 50) {
        showError("Names cannot exceed 50 characters.");
        nameInput.focus();
        return;
    }

    // Validate comment length
    if (commentInput.value.length > 500) {
        showError("Comments cannot exceed 500 characters.");
        commentInput.focus();
        return;
    }

    // Disable button while submitting
    submitButton.disabled = true;
    submitButton.textContent = "Submitting...";

    try {
        const response = await fetch("/createComment", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                customer: nameInput.value,
                comment: commentInput.value
            })
        });

        if (!response.ok) {
            const result = await response.json().catch(() => null);

            showError(result?.message || "Unable to submit comment.");
            return;
        }

        // Clear the form
        commentForm.reset();

        // Display success message
        submissionStatus.textContent = "Comment submitted successfully!";

        // Refresh comments
        await loadComments();

    } catch (error) {
        console.error(error);
        showError("Unable to reach the server. Please try again later.");

    } finally {
        // Restore the submit button
        submitButton.disabled = false;
        submitButton.textContent = "Submit Comment";
    }
});

// Hide errors when the customer starts typing
nameInput.addEventListener("input", hideError);
commentInput.addEventListener("input", hideError);