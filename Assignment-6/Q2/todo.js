let total = 0;
let completed = 0;

function addTask() {

    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    // Prevent empty tasks
    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    // Create a new list item
    let li = document.createElement("li");

    // Create checkbox
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // Create task text
    let span = document.createElement("span");
    span.innerText = task;
    span.className = "task-text";

    // Mark task as completed
    checkbox.addEventListener("change", function() {

        if (checkbox.checked) {
            span.classList.add("completed");
            completed++;
        }
        else {
            span.classList.remove("completed");
            completed--;
        }

        updateCount();
    });

    // Create delete button
    let deleteButton = document.createElement("button");
    deleteButton.innerText = "Delete";
    deleteButton.className = "delete-btn";

    // Delete task
    deleteButton.addEventListener("click", function() {

        if (checkbox.checked) {
            completed--;
        }

        total--;

        li.remove();

        updateCount();
    });

    // Add elements to list item
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteButton);

    // Add task to list
    document.getElementById("taskList").appendChild(li);

    total++;

    updateCount();

    // Clear input field
    input.value = "";
}

// Update task counts
function updateCount() {

    document.getElementById("totalTasks").innerText = total;

    document.getElementById("completedTasks").innerText = completed;
}