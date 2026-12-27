// Application To-Do List avec localStorage, filtres et édition
const STORAGE_KEY = "esen_tp_todo_tasks";

const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const errorMsg = document.getElementById("form-error");
const listEl = document.getElementById("todo-list");
const counterEl = document.getElementById("task-counter");
const emptyStateEl = document.getElementById("empty-state");
const filterButtons = document.querySelectorAll(".filter-btn");

let tasks = loadTasks();
let currentFilter = "all";

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (err) {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function getFilteredTasks() {
  if (currentFilter === "active") return tasks.filter((t) => !t.completed);
  if (currentFilter === "completed") return tasks.filter((t) => t.completed);
  return tasks;
}

function updateCounter() {
  const remaining = tasks.filter((t) => !t.completed).length;
  counterEl.textContent = `${remaining} tâche${remaining > 1 ? "s" : ""} restante${remaining > 1 ? "s" : ""}`;
}

function renderTasks() {
  listEl.innerHTML = "";
  const visible = getFilteredTasks();
  emptyStateEl.style.display = visible.length === 0 ? "block" : "none";

  visible.forEach((task) => {
    const li = document.createElement("li");
    li.className = `todo-item${task.completed ? " completed" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Marquer "${task.text}" comme terminée`);
    checkbox.addEventListener("change", () => toggleTask(task.id));

    const span = document.createElement("span");
    span.className = "todo-text";
    span.textContent = task.text;

    const actions = document.createElement("div");
    actions.className = "item-actions";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn-small";
    editBtn.textContent = "Modifier";
    editBtn.addEventListener("click", () => editTask(task.id));

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn-small btn-delete";
    deleteBtn.textContent = "Supprimer";
    deleteBtn.addEventListener("click", () => deleteTask(task.id));

    actions.append(editBtn, deleteBtn);
    li.append(checkbox, span, actions);
    listEl.appendChild(li);
  });

  updateCounter();
}

function addTask(text) {
  const trimmed = text.trim();
  if (!trimmed) {
    errorMsg.textContent = "Veuillez saisir une tâche valide (non vide).";
    return;
  }
  errorMsg.textContent = "";
  tasks.push({ id: Date.now(), text: trimmed, completed: false });
  saveTasks();
  renderTasks();
  input.value = "";
  input.focus();
}

function toggleTask(id) {
  tasks = tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
  saveTasks();
  renderTasks();
}

function editTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return;
  const updated = prompt("Modifier la tâche :", task.text);
  if (updated === null) return;
  const trimmed = updated.trim();
  if (!trimmed) {
    errorMsg.textContent = "Le texte de la tâche ne peut pas être vide.";
    return;
  }
  errorMsg.textContent = "";
  task.text = trimmed;
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveTasks();
  renderTasks();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  addTask(input.value);
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

renderTasks();
