// Simple task list app used for practising Claude Code on the web.

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const counter = document.getElementById("counter");
const clearDoneButton = document.getElementById("clear-done");

let tasks = [
  { text: "Open this repo in Claude Code", done: true },
  { text: "Ask Claude to explain the project", done: false },
  { text: "Fix the bugs", done: false },
];

function render() {
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    if (task.done) li.classList.add("done");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.addEventListener("change", () => {
      task.done = checkbox.checked;
      render();
    });

    const label = document.createElement("span");
    label.textContent = task.text;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => {
      tasks.splice(index, 1);
      render();
    });

    li.append(checkbox, label, deleteButton);
    list.appendChild(li);
  });

  const remaining = tasks.filter((task) => !task.done).length;
  counter.textContent = remaining + (remaining === 1 ? " task left" : " tasks left");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  tasks.push({ text, done: false });
  input.value = "";
  render();
});

clearDoneButton.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.done);
  render();
});

render();
