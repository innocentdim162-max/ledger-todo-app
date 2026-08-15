/* ==========================================================
   Ledger — Daily Task Manager
   Stage 3: mark complete, edit, delete.
   Still in-memory — localStorage persistence lands next commit.
   ========================================================== */

/**
 * TaskManager
 * Owns the task array and every operation on it.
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

  editTask(id, newText) {
    const trimmed = newText.trim();
    if (trimmed === "") {
      return { ok: false, error: "Task can't be empty." };
    }

    const task = this.tasks.find((t) => t.id === id);
    if (!task) {
      return { ok: false, error: "Task not found." };
    }

    task.text = trimmed;
    return { ok: true, task };
  }

  toggleComplete(id) {
    const task = this.tasks.find((t) => t.id === id);
    if (!task) return;
    task.completed = !task.completed;
  }

  deleteTask(id) {
    this.tasks = this.tasks.filter((t) => t.id !== id);
  }

  getStats() {
    // Loop requirement: tally completed/pending explicitly.
    let done = 0;
    for (let i = 0; i < this.tasks.length; i++) {
      if (this.tasks[i].completed) {
        done++;
      }
    }
    return {
      total: this.tasks.length,
      done,
      pending: this.tasks.length - done,
    };
  }
}

// ==========================================================
// UI wiring
// ==========================================================

const manager = new TaskManager();
let editingId = null;

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const formError = document.getElementById("formError");
const taskList = document.getElementById("taskList");
const emptyState = document.getElementById("emptyState");
const statTotal = document.getElementById("statTotal");
const statDone = document.getElementById("statDone");
const statPending = document.getElementById("statPending");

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
    li.className = "task-item" + (task.completed ? " completed" : "");
    li.dataset.id = task.id;

    if (editingId === task.id) {
      li.innerHTML = `
        <button class="check-btn" aria-label="Toggle complete" disabled></button>
        <input type="text" class="task-edit-input" value="${escapeHtml(task.text)}" maxlength="120" />
        <div class="task-actions">
          <button class="icon-btn save" aria-label="Save task" data-action="save">✓</button>
          <button class="icon-btn delete" aria-label="Cancel edit" data-action="cancel">✕</button>
        </div>
      `;
    } else {
      li.innerHTML = `
        <button class="check-btn" aria-label="Toggle complete" data-action="toggle">
          ${task.completed ? "✓" : ""}
        </button>
        <span class="task-text">${escapeHtml(task.text)}</span>
        <div class="task-actions">
          <button class="icon-btn edit" aria-label="Edit task" data-action="edit">✎</button>
          <button class="icon-btn delete" aria-label="Delete task" data-action="delete">🗑</button>
        </div>
      `;
    }

    taskList.appendChild(li);
  });

  const stats = manager.getStats();
  statTotal.textContent = stats.total;
  statDone.textContent = stats.done;
  statPending.textContent = stats.pending;
}

// ---------- Add task ----------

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

// ---------- List actions (event delegation) ----------

taskList.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;

  const li = e.target.closest(".task-item");
  const id = li.dataset.id;
  const action = btn.dataset.action;

  if (action === "toggle") {
    manager.toggleComplete(id);
    render();
  } else if (action === "delete") {
    manager.deleteTask(id);
    render();
  } else if (action === "edit") {
    editingId = id;
    render();
    const input = taskList.querySelector(".task-edit-input");
    if (input) {
      input.focus();
      input.select();
    }
  } else if (action === "save") {
    const input = li.querySelector(".task-edit-input");
    const result = manager.editTask(id, input.value);
    if (result.ok) {
      editingId = null;
      render();
    } else {
      input.classList.add("input-invalid");
    }
  } else if (action === "cancel") {
    editingId = null;
    render();
  }
});

render();
