(function() {
	// shared/dates.js
	function localDate(now = /* @__PURE__ */ new Date()) {
		return [
			now.getFullYear(),
			now.getMonth() + 1,
			now.getDate()
		].map((value, i) => String(value).padStart(i ? 2 : 4, "0")).join("-");
	}
	function leapYear(year) {
		return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
	}
	function monthLength(year, month) {
		if (month === 2) return leapYear(year) ? 29 : 28;
		return [
			4,
			6,
			9,
			11
		].includes(month) ? 30 : 31;
	}
	function validDate(key) {
		if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) return false;
		const [year, month, day] = key.split("-").map(Number);
		return year >= 1 && month >= 1 && month <= 12 && day >= 1 && day <= monthLength(year, month);
	}
	function calendarDate(year, month, day = 1) {
		const value = /* @__PURE__ */ new Date(0);
		value.setHours(12, 0, 0, 0);
		value.setFullYear(year, month - 1, day);
		return value;
	}
	// shared/date-words.js
	var weekdays = [
		"sunday",
		"monday",
		"tuesday",
		"wednesday",
		"thursday",
		"friday",
		"saturday"
	];
	function dateSuggestions(query, now = /* @__PURE__ */ new Date()) {
		const words = query.toLowerCase().trim().replace(/\s+/g, " ");
		const year = now.getFullYear();
		const month = now.getMonth() + 1;
		const day = now.getDate();
		const offset = (days) => calendarDate(year, month, day + days);
		const nextMonthLast = calendarDate(year, month + 2, 0).getDate();
		const suggestions = [
			["today", offset(0)],
			["tomorrow", offset(1)],
			["yesterday", offset(-1)],
			...weekdays.map((name, index) => [name, offset((index - now.getDay() + 7) % 7 || 7)]),
			["next week", offset((8 - now.getDay()) % 7 || 7)],
			["next month", calendarDate(year, month + 1, Math.min(day, nextMonthLast))]
		];
		const relative = /^in (\d{1,4})(?:\s+([dw]\w*))?$/.exec(words);
		if (relative && Number(relative[1]) > 0) {
			const count = Number(relative[1]);
			for (const [unit, days] of [["day", 1], ["week", 7]]) {
				const label = `in ${count} ${unit}${count === 1 ? "" : "s"}`;
				if (!relative[2] || label.startsWith(words)) suggestions.push([label, offset(count * days)]);
			}
		}
		return suggestions.filter(([label]) => label.startsWith(words)).map(([label, date]) => ({
			label,
			date: localDate(date)
		})).filter(({ date }) => validDate(date));
	}
	// website/features.js
	const { discovery } = workspace.folders.Meetings;
	const { week, followups, milestones } = workspace.folders.Planning;
	const sampleDate = discovery.date;
	const day = calendarDate(...sampleDate.split("-").map(Number));
	const notes = { discovery, week, followups, milestones };
	const dateFor = (note) => note.date || note.event?.split("@").at(-1);
	function button(label) {
		const node = element("button", label);
		node.type = "button";
		return node;
	}
	function resultButton(note, label) {
		const node = button(label);
		node.dataset.noteTarget = note;
		return node;
	}
	function showNote(example, key) {
		const note = notes[key];
		const passage = example.querySelector("[data-passage]");
		const source = document.createElement("pre");
		const line = note.event || homeTaskLine(note);
		const passageLine = key === "discovery" && completed
			? line.replace("- [ ]", "- [x]")
			: line;
		source.append(element("mark", passageLine));
		passage.hidden = false;
		passage.replaceChildren(element("strong", note.path), element("p", homePreview(note.paragraphs[0])), source);
	}
	var planning = document.querySelector("[data-example=\"planning\"]");
	planning.addEventListener("click", (event) => {
		const option = event.target.closest("[data-choice]");
		if (option) {
			const choice = option.dataset.choice;
			for (const control of planning.querySelectorAll("[data-choice]")) control.setAttribute("aria-pressed", String(control === option));
			for (const view of planning.querySelectorAll("[data-view]")) view.hidden = view.dataset.view !== choice;
		}
		const target = event.target.closest("[data-note-target]");
		if (target) showNote(planning, target.dataset.noteTarget);
	});
	var dateExample = document.querySelector("[data-example=\"date\"]");
	var dateInput = dateExample.querySelector("[data-date]");
	var suggestions = dateExample.querySelector("[data-suggestions]");
	var dateOutput = dateExample.querySelector("[data-date-output]");
	var suggestionButtons = () => [...suggestions.querySelectorAll("button")];
	function updateSuggestions() {
		suggestions.replaceChildren();
		dateOutput.textContent = "";
		const query = dateInput.value.trim();
		const matches = query.startsWith("@") ? dateSuggestions(query.slice(1), day) : [];
		for (const match of matches) {
			const option = button("@" + match.label + " → " + match.date);
			option.addEventListener("click", () => {
				dateInput.value = "@" + match.date;
				dateOutput.textContent = "Inserted " + dateInput.value;
				dateInput.focus();
				suggestions.replaceChildren();
			});
			suggestions.append(option);
		}
		if (!matches.length) dateOutput.textContent = "No matching date phrase.";
	}
	dateInput.addEventListener("input", updateSuggestions);
	dateInput.addEventListener("keydown", (event) => {
		const [first] = suggestionButtons();
		if (event.key === "Enter" && first) first.click();
		if (event.key === "ArrowDown" && first) {
			event.preventDefault();
			first.focus();
		}
	});
	var calendar = planning.querySelector("[data-calendar]");
	var dayResults = planning.querySelector("[data-day-results]");
	var dated = Object.entries(notes).filter(([, note]) => dateFor(note));
	for (const label of [
		"Mon",
		"Tue",
		"Wed",
		"Thu",
		"Fri",
		"Sat",
		"Sun",
		""
	]) calendar.append(element("span", label));
	for (let date = 1; date <= 31; date++) {
		const matches = dated.filter(([, note]) => Number(dateFor(note).slice(-2)) === date);
		if (matches.length === 0) {
			calendar.append(element("span", date));
			continue;
		}
		const pick = button(date);
		pick.setAttribute("aria-label", date + " December 2026, " + matches.length + (matches.length === 1 ? " result" : " results"));
		pick.setAttribute("aria-pressed", "false");
		pick.addEventListener("click", () => {
			for (const other of calendar.querySelectorAll("button")) other.setAttribute("aria-pressed", String(pick === other));
			dayResults.replaceChildren(element("p", date + " December 2026"), ...matches.map(([key, note]) => resultButton(key, (note.task || note.event.split(" @")[0]) + " · " + note.path)));
		});
		calendar.append(pick);
	}
	calendar.querySelector("button").click();
	const tasks = planning.querySelector("[data-planning-tasks]");
	for (const [key, note] of Object.entries(notes)) {
		if (!note.task) continue;
		const group = note.date === sampleDate ? "Today" : note.date ? "Upcoming" : "Undated";
		const item = document.createElement("li");
		item.append(element("strong", group), " ", resultButton(key, note.task));
		tasks.append(item);
	}
	const eventLabel = milestones.event.split(" @")[0];
	planning.querySelector("[data-planning-agenda]").append(resultButton("milestones", "12 Dec · " + eventLabel));
	const complete = planning.querySelector("[data-complete]");
	const discoveryTask = tasks.querySelector('[data-note-target="discovery"]').closest("li");
	let completed = false;
	const updateTaskButton = () => {
		complete.textContent = (completed ? "Reopen" : "Complete") + " “" + discovery.task + "”";
	};
	complete.addEventListener("click", () => {
		completed = !completed;
		discoveryTask.hidden = completed;
		updateTaskButton();
		showNote(planning, "discovery");
	});
	updateTaskButton();
	showNote(planning, "discovery");
	updateSuggestions();
})();
