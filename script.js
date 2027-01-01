
const taskInput = document.getElementById("task");
const dateInput = document.getElementById("date");
const priorityInput = document.getElementById("priority");
const addButton = document.getElementById("addButton");
const taskList = document.querySelector(".task-list");
const filterButtons = document.querySelectorAll(".filters button");

let tasks = [
    { title: "Complete Assignment", date: "2027-01-02", priority: "High", completed: false },
    { title: "Read Programming Notes", date: "2027-01-03", priority: "Medium", completed: false },
    { title: "Practice HTML", date: "2027-01-04", priority: "High", completed: false },
    { title: "Organize Study Material", date: "2027-01-05", priority: "Low", completed: true },
    { title: "Prepare Presentation", date: "2027-01-06", priority: "Medium", completed: false }
];

let currentFilter = "All";
let editIndex = null;

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        if (currentFilter === "Active" && task.completed) return;
        if (currentFilter === "Completed" && !task.completed) return;

        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", () => {
            task.completed = checkbox.checked;
            renderTasks();
        });

        const title = document.createElement("span");
        title.textContent = task.title;
        if (task.completed) title.classList.add("completed");

        const priority = document.createElement("span");
        priority.textContent = task.priority;
        priority.className = task.priority.toLowerCase();

        const date = document.createElement("span");
        date.textContent = task.date;

        const edit = document.createElement("button");
        edit.textContent = "Edit";
        edit.type = "button";

        edit.addEventListener("click", () => {
            taskInput.value = task.title;
            dateInput.value = task.date;
            priorityInput.value = task.priority;
            editIndex = index;
            taskInput.focus();
            addButton.textContent = "Update Task";
        });

        const del = document.createElement("button");
        del.textContent = "Delete";
        del.type = "button";

        del.addEventListener("click", () => {
            tasks.splice(index, 1);
            renderTasks();
        });

        li.append(checkbox, title, priority, date, edit, del);
        taskList.appendChild(li);
    });
}

addButton.addEventListener("click", () => {
    const title = taskInput.value.trim();
    const date = dateInput.value;
    const priority = priorityInput.value;

    if (!title || !date) {
        alert("Please enter task title and due date.");
        return;
    }

    if (editIndex !== null) {
        tasks[editIndex] = {
            title,
            date,
            priority,
            completed: tasks[editIndex].completed
        };
        editIndex = null;
        addButton.textContent = "Add Task";
    } else {
        tasks.unshift({ title, date, priority, completed: false });
    }

    taskInput.value = "";
    dateInput.value = "";
    priorityInput.value = "Low";

    renderTasks();
});

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        currentFilter = button.textContent.trim();
        renderTasks();
    });
});

renderTasks();
