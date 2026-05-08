const API = "/api/tasks";
const form = document.getElementById("task-form");
const titleInput = document.getElementById("task-title");
const descInput = document.getElementById("task-desc");
const statusInput = document.getElementById("task-status");
const taskIdInput = document.getElementById("task-id");
const submitBtn = document.getElementById("submit-btn");
const cancelBtn = document.getElementById("cancel-btn");
const tasksList = document.getElementById("tasks-list");

async function loadTasks() {
    const res = await fetch(API);
    const tasks = await res.json();
    tasksList.innerHTML = tasks.length === 0
        ? "<p style='text-align:center;color:#999;'>No tasks yet. Add one above!</p>"
        : tasks.map(taskCard).join("");
}

function taskCard(t) {
    const statusLabel = t.status.replace("_", " ");
    return `
    <div class="task-card">
        <div class="task-info">
            <h3>${escapeHtml(t.title)}</h3>
            <p>${escapeHtml(t.description) || "<em>No description</em>"}</p>
            <span class="badge ${t.status}">${statusLabel}</span>
        </div>
        <div class="task-actions">
            <button class="btn-edit" onclick="editTask(${t.id})">Edit</button>
            <button class="btn-delete" onclick="deleteTask(${t.id})">Delete</button>
        </div>
    </div>`;
}

function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const body = {
        title: titleInput.value.trim(),
        description: descInput.value.trim(),
        status: statusInput.value,
    };
    const id = taskIdInput.value;
    if (id) {
        await fetch(`${API}/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    } else {
        await fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    }
    cancelEdit();
    loadTasks();
});

async function editTask(id) {
    const res = await fetch(`${API}/${id}`);
    const task = await res.json();
    taskIdInput.value = task.id;
    titleInput.value = task.title;
    descInput.value = task.description;
    statusInput.value = task.status;
    submitBtn.textContent = "Update Task";
    cancelBtn.classList.remove("hidden");
    titleInput.focus();
}

async function deleteTask(id) {
    if (!confirm("Delete this task?")) return;
    await fetch(`${API}/${id}`, { method: "DELETE" });
    loadTasks();
}

function cancelEdit() {
    taskIdInput.value = "";
    form.reset();
    submitBtn.textContent = "Add Task";
    cancelBtn.classList.add("hidden");
}

loadTasks();
