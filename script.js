/* ==========================================================
   Ledger — Daily Task Manager
   Stage 2: add + display tasks only.
   In-memory for now — localStorage persistence comes in a later commit.
   ========================================================== */

/**
 * TaskManager
 * Owns the task array and the operations on it. Starting small on
 * purpose: this stage only needs add + read, so that's all it has.
 * Complete/edit/delete/localStorage get added to this same class
 * in the next two commits.
 */
class TaskManager {
  constructor() {
    this.tasks = [];
  }

  addTask(text) {
    const trimmed = text.trim();
    if (trimmed === "") {
      return { ok: false, error: "Task can't be empty." };
    }
    if (trimmed.length > 120) {
      return { ok: false, error: "Keep it under 120 characters." };
    }

    const task = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      text: trimmed,
      completed: false,
    };

    this.tasks.unshift(task);
    return { ok: true, task };
  }

  getStats() {
    // Loop requirement: count tasks explicitly rather than
    // relying only on .length, since later stages need done/pending too.
    let count = 0;
    for (let i = 0; i < this.tasks.length; i++) {
      count++;
    }
    return { total: count };
  }
}

// ==========================================================
// UI wiring
// ==========================================================

const manager = new TaskManager();

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const formError = document.getElementById("formError");
const taskList = document.getElementById("taskList");
const emptyState = document.getElementById("emptyState");
const statTotal = document.getElementById("statTotal");

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function render() {
  taskList.innerHTML = "";

  if (manager.tasks.length === 0) {
    emptyState.classList.add("visible");
  } else {
    emptyState.classList.remove("visible");
  }

  manager.tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = "task-item";
    li.dataset.id = task.id;
    li.innerHTML = `<span class="task-text">${escapeHtml(task.text)}</span>`;
    taskList.appendChild(li);
  });

  statTotal.textContent = manager.getStats().total;
}

taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const result = manager.addTask(taskInput.value);

  if (!result.ok) {
    formError.textContent = result.error;
    taskInput.classList.add("input-invalid");
    return;
  }

  formError.textContent = "";
  taskInput.classList.remove("input-invalid");
  taskInput.value = "";
  taskInput.focus();
  render();
});

render();
