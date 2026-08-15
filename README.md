# Ledger — Daily Task Manager

A To-Do List web app built with vanilla HTML, CSS, and JavaScript — no framework, no backend. Tasks are stored in the browser's LocalStorage so they persist across reloads.

This README is the project plan. Code is added in the commits that follow.

## What the app will do

1. Add a new task (empty tasks are rejected).
2. Display all tasks with a live total count.
3. Mark a task complete / incomplete.
4. Edit an existing task's text in place.
5. Delete a task.
6. Persist all tasks in LocalStorage so they survive a page refresh.

## Classes / functions planned

- **`TaskManager` class** — owns the task list and every operation on it: `addTask()`, `editTask()`, `toggleComplete()`, `deleteTask()`, `getStats()`, plus `loadFromStorage()` / `saveToStorage()` for persistence.
- **UI layer** (`script.js`, outside the class) — `render()` to draw the list, and event listeners wiring up the form, buttons, and filters.

## Input / output sketch

| Feature | Input | Output |
|---|---|---|
| Add task | Text typed into the input, then submit | New item appears at the top of the list; total count increases by 1 |
| Empty task | Empty or whitespace-only text, submit | Error message shown; nothing added |
| Mark complete | Click the check circle on a task | Task shows a strikethrough; done/pending counts update |
| Edit | Click edit, change text, save | Task text updates in the list and in storage |
| Delete | Click delete on a task | Task removed from the list and from storage |
| Reload the page | Refresh the browser | All tasks reappear exactly as left |

## How to run it

No build step, no Node required — this is plain HTML/CSS/JS.

1. Clone the repo.
2. Open `index.html` in a browser, or serve it locally: `npx serve .`

## Build plan (commit sequence)

1. `docs: initial project plan and README` — this commit.
2. `feat: base structure with add & display tasks`
3. `feat: mark complete, edit, and delete tasks`
4. `feat: add localStorage persistence, filtering, and validation polish`
