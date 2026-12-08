// Function to add a new task
function addTask() {
  var input = document.getElementById("taskInput");
  var taskText = input.value;

  // Check if the input is empty
  if (taskText === "") {
    alert("Please write a task first!");
    return;
  }

  // Create a new <li> element
  var li = document.createElement("li");
  li.innerText = taskText;

  // Add click event to mark as done
  li.onclick = function() {
    toggleDone(this);
  };

  // Create the Delete button
  var deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Delete";
  deleteBtn.className = "delete-btn";

  // Add click event to delete the task
  deleteBtn.onclick = function(event) {
    deleteTask(event, this);
  };

  // Put the delete button inside the <li>, and <li> inside the <ul>
  li.appendChild(deleteBtn);
  document.getElementById("taskList").appendChild(li);

  // Clear the input box
  input.value = "";
}

// Function to cross out a task when clicked
function toggleDone(listItem) {
  listItem.classList.toggle("done");
}

// Function to remove a task
function deleteTask(event, button) {
  // Stop the click from also triggering toggleDone on the <li>
  event.stopPropagation();

  var listItem = button.parentElement;
  listItem.remove();
}

// Allow pressing the "Enter" key to add a task
document.getElementById("taskInput").addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    addTask();
  }
});
