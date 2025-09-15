const taskForm = document.getElementById("task-form");

const taskList = document.getElementById("task-list");

loadTasks();

taskForm.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const taskInput = document.getElementById("task-input");
    
    const task = taskInput.value;
    console.log(task);

    if(task) {
        taskList.append(createTaskElement(task));
        storeTaskInLocalStorage(task);
        taskInput.value = "";
    }

});

function createTaskElement(task) {
  const li = document.createElement("li");
  li.textContent = task;
  li.className = "task-item";
  li.append(createButton("Eliminar ❌","delete-btn"), createButton("Editar ✏️","edit-btn"));
  return li;
}

function createButton(text, className) {
  const btn = document.createElement("span");
  btn.textContent = text;
  btn.className = className;
  return btn;
}

taskList.addEventListener("click", (evento) => {
    if (evento.target.classList.contains("delete-btn")) {
        deleteTask(evento.target.parentElement);
    } else if (evento.target.classList.contains("edit-btn")) {
        editTask(evento.target.parentElement);
    }
});


function deleteTask(taskItem) {
    if (confirm("Estás seguro de eliminar este elemento?")) {
        const taskContent = taskItem.firstChild.textContent;
        taskItem.remove();
        removeFromLocalStorage(taskContent);
    }
}

function editTask(taskItem) {
    const newTask = prompt("Edita la tarea:",taskItem.firstChild.textContent);
    if (newTask !== null) {
        taskItem.firstChild.textContent = newTask;
        updateLocalStorage();
    }
} 

function storeTaskInLocalStorage(task) {
    const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    tasks.forEach((task) => {
        taskList.appendChild(createTaskElement(task));
    })
}

function updateLocalStorage() {
    const tasks = Array.from(taskList.querySelectorAll("li")).map((li) => li.firstChild.textContent);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function removeFromLocalStorage(taskContent) {
    const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    const updateTasks = tasks.filter((task) => task  !== taskContent);
    localStorage.setItem("tasks", JSON.stringify(updateTasks));
}

const themeToggleButton = document.getElementById("toggle-theme-btn");
const currentTheme = localStorage.getItem("theme");
themeToggleButton.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");

    const theme = document.body.classList.contains("dark-theme")
        ? "dark"
        : "light";
    localStorage.setItem("theme", theme);
});

if (currentTheme === "dark") {
    document.body.classList.add("dark-theme");
}