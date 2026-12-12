const notes = Object.fromEntries(
  Object.values(workspace.folders).flatMap(Object.entries).filter(([, note]) => note.task),
);
const demoToday = workspace.folders.Meetings.discovery.date;
const sortedTasks = Object.entries(notes).sort(([, first], [, second]) =>
  (first.date || "9999").localeCompare(second.date || "9999"));

const modeButtons = document.querySelectorAll("[data-mode]");
const modeSwitch = document.querySelector("#mode-switch");
const tasksButton = document.querySelector("#show-tasks");
const filename = document.querySelector("#filename");
const content = document.querySelector("#note-content");
let activeNote = null;
let mode = "read";
let highlightTask = false;

function taskLabel(note) {
  const title = element("span", note.task);
  const group = note.date === demoToday ? "Today" : note.date ? "Upcoming" : "Undated";
  const meta = element("span", group + " · " + note.filename);
  meta.className = "task-meta";
  title.append(meta);
  return title;
}

function taskMarker() {
  const marker = document.createElement("span");
  marker.className = "task-check";
  marker.setAttribute("aria-hidden", "true");
  return marker;
}

function renderTasks() {
  const tasks = document.createElement("div");
  tasks.className = "task-groups";
  for (const [key, note] of sortedTasks) {
    const row = document.createElement("button");
    row.type = "button";
    row.className = "task-row";
    row.append(taskMarker(), taskLabel(note));
    row.addEventListener("click", () => {
      activeNote = key;
      mode = "source";
      highlightTask = true;
      render();
      content.querySelector("mark").focus();
    });
    tasks.append(row);
  }
  content.replaceChildren(element("h4", "Open tasks"), tasks);
}

function render() {
  const note = notes[activeNote];
  filename.textContent = note ? note.filename : "Across this notebook";
  modeSwitch.hidden = !note;
  tasksButton.hidden = !note;
  for (const button of modeButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.mode === mode));
  }

  if (!note) {
    renderTasks();
    return;
  }

  if (mode === "source") {
    const markdown = homeSource(note);
    const task = homeTaskLine(note);
    const source = element("pre", highlightTask ? markdown.slice(0, -task.length) : markdown);
    if (highlightTask) {
      const line = element("mark", task);
      line.tabIndex = -1;
      source.append(line);
    }
    content.replaceChildren(source);
    return;
  }

  const task = document.createElement("p");
  task.className = "note-line task-row";
  task.append(taskMarker(), taskLabel(note));
  content.replaceChildren(element("h2", note.title), ...note.paragraphs.map((paragraph) => element("p", paragraph)), task);
}

tasksButton.addEventListener("click", () => {
  const taskIndex = sortedTasks.findIndex(([key]) => key === activeNote);
  activeNote = null;
  highlightTask = false;
  render();
  content.querySelectorAll(".task-row")[taskIndex]?.focus();
});

for (const button of modeButtons) {
  button.addEventListener("click", () => {
    mode = button.dataset.mode;
    highlightTask = false;
    render();
  });
}

render();
