const notes = {
  brief: {
    filename: "project-brief.md",
    title: "Project brief",
    intro: "The exhibition follows the workers who kept the city’s printing presses running after dark.",
    task: "Revise the opening section",
    date: "2026-12-11",
    group: "Upcoming",
  },
  meeting: {
    filename: "meeting-notes.md",
    title: "Meeting notes",
    intro: "We agreed to confirm the photo credits with the lenders before the next editorial review.",
    task: "Confirm the photo credits",
    date: "2026-12-09",
    group: "Today",
  },
  release: {
    filename: "release-checklist.md",
    title: "Release checklist",
    intro: "Review the exported catalogue alongside the original Markdown before sharing it.",
    task: "Check the PDF links",
    group: "Undated",
  },
};

const noteButtons = document.querySelectorAll("[data-note]");
const modeButtons = document.querySelectorAll("[data-mode]");
const modeSwitch = document.querySelector("#mode-switch");
const tasksButton = document.querySelector("#show-tasks");
const filename = document.querySelector("#filename");
const content = document.querySelector("#note-content");
let activeNote = null;
let mode = "read";
let highlightTask = false;

function element(tag, value) {
  const node = document.createElement(tag);
  node.textContent = value;
  return node;
}

function markdownTask(note) {
  return "- [ ] " + note.task + (note.date ? " @" + note.date : "");
}

function taskLabel(note) {
  const title = element("span", note.task);
  const meta = element("span", note.group + " · " + note.filename);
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
  for (const [key, note] of Object.entries(notes).sort(([, first], [, second]) => (first.date || "9999").localeCompare(second.date || "9999"))) {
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
  content.replaceChildren(element("h2", "Open tasks"), tasks);
}

function render() {
  const note = notes[activeNote];
  filename.textContent = note ? note.filename : "Across this notebook";
  modeSwitch.hidden = !note;
  tasksButton.setAttribute("aria-pressed", String(!note));
  for (const button of noteButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.note === activeNote));
  }
  for (const button of modeButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.mode === mode));
  }

  if (!note) {
    renderTasks();
    return;
  }

  if (mode === "source") {
    const source = element("pre", "# " + note.title + "\n\n" + note.intro + "\n\n");
    if (highlightTask) {
      const line = element("mark", markdownTask(note));
      line.tabIndex = -1;
      source.append(line);
    } else {
      source.append(markdownTask(note));
    }
    content.replaceChildren(source);
    return;
  }

  const task = document.createElement("p");
  task.className = "note-line task-row";
  task.append(taskMarker(), taskLabel(note));
  content.replaceChildren(element("h2", note.title), element("p", note.intro), task);
}

document.querySelector("#task-count").textContent = Object.keys(notes).length;

tasksButton.addEventListener("click", () => {
  activeNote = null;
  highlightTask = false;
  render();
});

for (const button of noteButtons) {
  button.addEventListener("click", () => {
    activeNote = button.dataset.note;
    mode = "read";
    highlightTask = false;
    render();
  });
}

for (const button of modeButtons) {
  button.addEventListener("click", () => {
    mode = button.dataset.mode;
    highlightTask = false;
    render();
  });
}

render();

for (const link of document.querySelectorAll("[data-open-sample]")) {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    activeNote = link.dataset.openSample;
    mode = "source";
    highlightTask = true;
    render();
    location.hash = "demo";
    content.querySelector("mark").focus({ preventScroll: true });
  });
}
