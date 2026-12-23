
const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const searchInput = document.getElementById("searchInput");
const list = document.getElementById("taskList");
const count = document.getElementById("taskCount");

let tasks = JSON.parse(
  localStorage.getItem("studentTasks") || "[]"
);
let currentFilter = "all";
function saveTasks() {
  localStorage.setItem("studentTasks", JSON.stringify(tasks));
}

function renderTasks() {
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const searchText = searchInput.value.toLowerCase();

if (!task.text.toLowerCase().includes(searchText)) return;
  
  if (currentFilter === "pending" && task.done) return;
  if (currentFilter === "completed" && !task.done) return;
    const li = document.createElement("li");
    if (task.done) li.classList.add("done");

    const span = document.createElement("span");
    span.textContent = task.text;
    span.style.cursor = "pointer";
    span.onclick = () => {
      tasks[index].done = !tasks[index].done;
      saveTasks();
      renderTasks();
    };
    const edit = document.createElement("button");
edit.textContent = "Edit";
edit.className = "edit";

edit.onclick = () => {
  const newText = prompt("Edit your task:", task.text);

  if (newText !== null && newText.trim() !== "") {
    tasks[index].text = newText.trim();
    saveTasks();
    renderTasks();
  }
};

    const del = document.createElement("button");
    del.textContent = "Delete";
    del.className = "delete";
    del.onclick = () => {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    };

    li.append(span,edit, del);
    list.appendChild(li);
  });

  count.textContent = `Tasks: ${tasks.length}`;
  const completed = tasks.filter(task => task.done).length;
const pending = tasks.length - completed;

document.getElementById("pendingCount").textContent =
  `Pending: ${pending}`;

document.getElementById("completedCount").textContent =
  `Completed: ${completed}`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  tasks.push({ text, done: false });
  saveTasks();
  renderTasks();
  input.value = "";
});

renderTasks();

function setFilter(filter) {
  currentFilter = filter;
  renderTasks();
}
searchInput.addEventListener("input", renderTasks);