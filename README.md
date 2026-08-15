# Ledger — Daily Task Manager

A single-page To-Do List app. Vanilla HTML/CSS/JS, no framework, no backend — all data lives in the browser's LocalStorage.

## What it does

Add tasks, mark them done, edit them in place, delete them, filter by All / Pending / Completed, and see a live count of total / done / pending. Everything persists across page reloads via LocalStorage.

## How to run it

No build step, no Node required.

1. Clone the repo.
2. Open `index.html` directly in a browser — or, for a local server (recommended so relative paths behave the same as production):
   ```
   npx serve .
   ```
3. Done. Start adding tasks.

## Requirements (Section 1)

1. User can add a new task with non-empty text (max 120 chars).
2. User can view all tasks, with a live total count.
3. User can mark a task complete/incomplete by clicking the check circle.
4. User can edit an existing task's text in place.
5. User can delete a task.
6. Tasks persist in LocalStorage across page reloads.

## Classes / functions used

- **`TaskManager` class** — owns the `tasks` array and all operations on it:
  - `loadFromStorage()` / `saveToStorage()` — LocalStorage read/write
  - `addTask(text)` — validates and adds
  - `editTask(id, newText)` — validates and updates
  - `toggleComplete(id)` — flips completed state
  - `deleteTask(id)` — removes by id
  - `getFiltered(filter)` — returns tasks matching All/Pending/Completed
  - `getStats()` — counts total/done/pending (uses a `for` loop)
- **UI functions** (`script.js`, outside the class): `render()`, `escapeHtml()`, plus event listeners wiring form submit, list clicks (event delegation), filter buttons, and edit keyboard shortcuts (Enter to save, Escape to cancel).

## Input / output sketch

| Feature | Input | Output |
|---|---|---|
| Add task | Text in the input field, Enter or "Add task" click | New item at top of list; total count +1; input clears |
| Empty task | Empty/whitespace-only text, submit | Red error message, input outlined red, nothing added |
| Mark complete | Click the check circle | Item gets strikethrough + green background; Done/Pending counts update |
| Edit | Click ✎, type new text, Enter or ✓ | Item text updates in list and in LocalStorage |
| Delete | Click 🗑 | Item removed from list and LocalStorage; total count −1 |
| Filter | Click All / Pending / Completed | List re-renders showing only matching tasks |
| Reload page | Refresh browser | All tasks reappear exactly as left (LocalStorage) |

## Git workflow (Section 2 — how this repo was committed)

Committed in 4 stages, each a real working step, not squashed into one final commit:

1. `docs: initial project plan and README` — README only, before any code.
2. `feat: base structure with add & display tasks` — TaskManager with addTask() only, in-memory, total count shown.
3. `feat: mark complete, edit, and delete tasks` — toggleComplete(), editTask(), deleteTask() added; done/pending counters.
4. `feat: add localStorage persistence, filtering, and validation polish` — saveToStorage()/loadFromStorage(), the All/Pending/Completed filter, responsive layout, accessibility polish.

## Testing log (Section 5)

**Normal input:** Added several tasks with ordinary text, marked some complete, edited one, deleted one — all behaved and survived a page reload.

**Edge cases tested:**
- Empty string submit → blocked, error shown, nothing added to the list or storage.
- Whitespace-only submit (e.g. `"   "`) → also blocked by `.trim()` check.
- 120+ character task → blocked by `maxlength` + the length check in `addTask()`.
- Editing a task down to an empty string → blocked, input flagged red, edit not saved.
- Reloading with LocalStorage manually cleared → app falls back to an empty list instead of crashing.

**Bug found + fix:**
Submitting an empty task first added a blank entry because validation ran after the task was pushed into the array. Fixed by moving the empty-check to the top of `addTask()`, so it exits early instead.
