const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("task");
const submitButton = document.getElementById("submitButton");
const errorMessage = document.getElementById("errorMessage");
const todoList = document.getElementById("todoList");

// Load tasks when the page opens
document.addEventListener("DOMContentLoaded", loadTodos);

// Display the error bar
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.hidden = false;
}

// Hide the error bar
function hideError() {
    errorMessage.textContent = "";
    errorMessage.hidden = true;
}

// Retrieve and display all tasks
async function loadTodos() {
    try {
        const response = await fetch("/api/todos");

        if (!response.ok) {
            showError("Unable to load tasks. Please try again later.");
            return;
        }

        const todos = await response.json();

        todoList.replaceChildren();

        for (const todo of todos) {
            const listItem = document.createElement("li");

            // Display task name
            const taskName = document.createElement("span");
            taskName.textContent = todo.task + " - ";

            // Display completion status
            const status = document.createElement("span");

            if (todo.completed > 0) {
                status.textContent = "Completed";
            } else {
                status.textContent = "Not Completed";
            }

            // Create delete button
            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", function() {
                deleteTask(todo.id, deleteButton);
            });

            // Add everything to the list
            listItem.append(taskName, status, deleteButton);
            todoList.appendChild(listItem);
        }

    } catch (error) {
        showError("Unable to load tasks. Please try again later.");
        console.error(error);
    }
}

// Handle task creation
taskForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    // Prevent duplicate submissions
    if (submitButton.disabled) {
        return;
    }

    hideError();

    // Validate empty or whitespace-only input
    if (!taskInput.value.trim()) {
        showError("Please enter a task.");
        taskInput.focus();
        return;
    }

    // Validate character length
    if (taskInput.value.length > 500) {
        showError("Tasks cannot exceed 500 characters.");
        taskInput.focus();
        return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Creating...";

    try {
        const response = await fetch("/create", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                task: taskInput.value
            })
        });

        if (!response.ok) {
            const result = await response.json().catch(() => null);

            showError(result?.message || "Unable to create task.");
            return;
        }

        // Clear the form
        taskForm.reset();

        // Refresh the task list
        await loadTodos();

    } catch (error) {
        showError("Unable to reach the server. Please try again later.");
        console.error(error);

    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Create Task";
    }
});

// Delete an existing task
async function deleteTask(id, deleteButton) {
    if (deleteButton.disabled) {
        return;
    }

    hideError();

    deleteButton.disabled = true;
    deleteButton.textContent = "Deleting...";

    try {
        const response = await fetch("/delete", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                id: id
            })
        });

        if (!response.ok) {
            const result = await response.json().catch(() => null);

            showError(result?.message || "Unable to delete task.");
            return;
        }

        // Refresh the task list
        await loadTodos();

    } catch (error) {
        showError("Unable to reach the server. Please try again later.");
        console.error(error);

    } finally {
        deleteButton.disabled = false;
        deleteButton.textContent = "Delete";
    }
}

// Hide the error when the user starts typing
taskInput.addEventListener("input", hideError);