import { Task, PersonalTask, WorkTask } from "./task.js";

const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = "";
    tasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "task";
        let extra = "";
        if (task.type === "work") {
            extra = `<div>Project: ${task.category}</div>`;
        } else if (task.type === "personal") {
            extra = `<div>Notes: ${task.notes}</div>`;
        }
        li.innerHTML = `
            <strong>${task.title}</strong>
            <div>Status: ${task.status} | Priority: ${task.priority} | Type: ${task.type.charAt(0).toUpperCase() + task.type.slice(1)}</div>
            ${extra}
            <button class="delete-btn" data-id="${task.id}">Delete</button>
        `;
        taskList.appendChild(li);
    });
}

taskForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const title = document.getElementById("title").value;
    const status = document.getElementById("status").value;
    const priority = document.getElementById("priority").value;
    const type = document.getElementById("type").value;
    const category = document.getElementById("category").value;
    const notes = document.getElementById("notes").value;
    let newTask;
    if (type === "personal") {
        newTask = new PersonalTask(title, status, priority, notes);
    } else if (type === "work") {
        newTask = new WorkTask(title, status, priority, category);
    } else {
        newTask = new Task(title, status, priority);
    }
    tasks.push(newTask);
    saveTasks();
    renderTasks();
    taskForm.reset();
});

taskList.addEventListener("click", function(e) {
    if (e.target.classList.contains("delete-btn")) {
        const id = e.target.dataset.id;
        tasks = tasks.filter(t => t.id != id);
        saveTasks();
        renderTasks();
    }
});

renderTasks();
