// DOM Elements
const taskList = document.getElementById("task-list");
const newTaskBtn = document.getElementById("new-task-btn");
const clearListBtn = document.getElementById("clear-list-btn");
const completedCount = document.getElementById("completed-count");
const currentDateEl = document.getElementById("current-date");
const taskModal = document.getElementById("task-modal");
const taskInput = document.getElementById("task-input");
const cancelTaskBtn = document.getElementById("cancel-task-btn");
const saveTaskBtn = document.getElementById("save-task-btn");

// State
let tasks = [];
let editingTaskId = null;

// Initial Setup
document.addEventListener("DOMContentLoaded", () => {
  loadTasks();
  renderTasks();
  updateDate();
});

// Event Listeners
newTaskBtn.addEventListener("click", () => openModal());
cancelTaskBtn.addEventListener("click", closeModal);
saveTaskBtn.addEventListener("click", saveTask);
clearListBtn.addEventListener("click", clearList);
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") saveTask();
});

// Close modal when clicking outside
taskModal.addEventListener("click", (e) => {
  if (e.target === taskModal) closeModal();
});

// Functions
function updateDate() {
  const today = new Date();
  const options = {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  };
  // "Monday 9th February 2026" format approximation
  // Native Intl.DateTimeFormat doesn't do "9th" easily, so we can do a simplified version or custom
  const dayName = today.toLocaleDateString("en-US", { weekday: "long" });
  const dayNum = today.getDate();
  const month = today.toLocaleDateString("en-US", { month: "long" });
  const year = today.getFullYear();

  const suffix = (dayNum) => {
    if (dayNum > 3 && dayNum < 21) return "th";
    switch (dayNum % 10) {
      case 1:
        return "st";
      case 2:
        return "nd";
      case 3:
        return "rd";
      default:
        return "th";
    }
  };

  currentDateEl.textContent = `${dayName} ${dayNum}${suffix(dayNum)} ${month} ${year}`;
}

function loadTasks() {
  // Try to load from localStorage first
  const storedTasks = localStorage.getItem("todoist_tasks");
  if (storedTasks) {
    tasks = JSON.parse(storedTasks);
  } else {
    // Initial Mock Data if nothing valid found
    tasks = [
      { id: 1, text: "Go to the gym", completed: true },
      { id: 2, text: "Watch 100 DOD", completed: true },
    ];
    saveToLocalStorage();
  }
}

function saveToLocalStorage() {
  localStorage.setItem("todoist_tasks", JSON.stringify(tasks));
  updateStats();
}

function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task) => {
    const item = document.createElement("div");
    item.className = `task-item ${task.completed ? "completed" : ""}`;
    item.innerHTML = `
            <div class="task-left" onclick="toggleTask(${task.id})">
                <div class="custom-checkbox">
                    ${task.completed ? '<i class="fa-solid fa-check"></i>' : ""}
                </div>
                <span class="task-text">${task.text}</span>
            </div>
            <div class="task-actions">
                <i class="fa-solid fa-trash" onclick="deleteTask(${task.id})"></i>
                <!-- <i class="fa-solid fa-pen" onclick="openModal(${task.id})"></i> --> 
            </div>
        `;
    taskList.appendChild(item);
  });
  updateStats();
}

function updateStats() {
  const completed = tasks.filter((t) => t.completed).length;
  const total = tasks.length;
  completedCount.textContent = `${completed}/${total} tasks completed`;
}

function openModal(taskId = null) {
  taskModal.style.display = "flex";
  editingTaskId = taskId;
  if (taskId) {
    const task = tasks.find((t) => t.id === taskId);
    taskInput.value = task.text;
    document.getElementById("modal-title").textContent = "Edit Task";
  } else {
    taskInput.value = "";
    document.getElementById("modal-title").textContent = "Add Task";
  }
  taskInput.focus();
}

function closeModal() {
  taskModal.style.display = "none";
  editingTaskId = null;
}

function saveTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  if (editingTaskId) {
    const task = tasks.find((t) => t.id === editingTaskId);
    task.text = text;
  } else {
    const newTask = {
      id: Date.now(),
      text: text,
      completed: false,
    };
    tasks.push(newTask);
  }

  saveToLocalStorage();
  renderTasks();
  closeModal();
}

// Make these global so onclick attributes work
window.toggleTask = function (id) {
  const task = tasks.find((t) => t.id === id);
  if (task) {
    task.completed = !task.completed;
    saveToLocalStorage();
    renderTasks();
  }
};

window.deleteTask = function (id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveToLocalStorage();
  renderTasks();
};

function clearList() {
  if (confirm("Are you sure you want to clear the list?")) {
    tasks = [];
    saveToLocalStorage();
    renderTasks();
  }
}
