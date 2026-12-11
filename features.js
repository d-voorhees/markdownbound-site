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
	var day = new Date(2026, 11, 9);
	var notes = {
		meeting: {
			path: "Research/meeting-notes.md",
			context: "We agreed to confirm the photo credits with the lenders.",
			line: "- [ ] Confirm the photo credits @2026-12-09",
			date: 9,
			title: "Confirm the photo credits"
		},
		brief: {
			path: "Planning/project-brief.md",
			context: "The exhibition follows the workers who kept the city’s printing presses running after dark.",
			line: "- [ ] Revise the opening section @2026-12-11",
			date: 11,
			title: "Revise the opening section"
		},
		release: {
			path: "Release/release-checklist.md",
			context: "Review the exported catalogue alongside the original Markdown before sharing it.",
			line: "- [ ] Check the PDF links",
			title: "Check the PDF links"
		},
		review: {
			path: "Release/editorial-review.md",
			context: "Check the caption credits against the signed loan records.",
			line: "Editorial review @2026-12-12",
			date: 12,
			title: "Editorial review"
		}
	};
	function element(tag, value) {
		const node = document.createElement(tag);
		node.textContent = value;
		return node;
	}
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
		source.append(element("mark", note.line));
		passage.hidden = false;
		passage.replaceChildren(element("strong", note.path), element("p", note.context), source);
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
	var estimate = document.querySelector("[data-example=\"calculator\"]");
	var copies = estimate.querySelector("[data-copies]");
	var expression = estimate.querySelector("[data-expression]");
	var formula = expression.value;
	var total = estimate.querySelector("[data-result]");
	var insert = estimate.querySelector("[data-insert]");
	var numberFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 8 });
	var insertedValue;
	function calculate(accept = false) {
		const amount = copies.valueAsNumber * 3.2 * 1.1;
		const valid = copies.checkValidity() && Number.isFinite(amount);
		const value = valid ? numberFormat.format(amount) : "";
		if (accept && valid) {
			insertedValue = value;
			expression.value = formula + value;
		}
		total.textContent = valid ? (insertedValue === value ? "Inserted " : "Suggested result ") + value : "Enter a nonnegative whole number.";
		insert.disabled = !valid || insertedValue === value;
	}
	copies.addEventListener("input", () => calculate());
	insert.addEventListener("click", () => calculate(true));
	expression.addEventListener("keydown", (event) => {
		if (event.key === "Enter") calculate(true);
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
	var dated = Object.entries(notes).filter(([, note]) => note.date);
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
		const matches = dated.filter(([, note]) => note.date === date);
		if (matches.length === 0) {
			calendar.append(element("span", date));
			continue;
		}
		const pick = button(date);
		pick.setAttribute("aria-label", date + " December 2026, " + matches.length + " result");
		pick.setAttribute("aria-pressed", "false");
		pick.addEventListener("click", () => {
			for (const other of calendar.querySelectorAll("button")) other.setAttribute("aria-pressed", String(pick === other));
			dayResults.replaceChildren(element("p", date + " December 2026"), ...matches.map(([key, note]) => resultButton(key, note.title + " · " + note.path)));
		});
		calendar.append(pick);
	}
	calendar.querySelector("button").click();
	var complete = planning.querySelector("[data-complete]");
	var meeting = planning.querySelector("[data-view=\"tasks\"] [data-note-target=\"meeting\"]").closest("li");
	complete.addEventListener("click", () => {
		const checked = !meeting.hidden;
		complete.textContent = (checked ? "Reopen" : "Complete") + " “Confirm the photo credits”";
		meeting.hidden = checked;
		notes.meeting.line = "- [" + (checked ? "x" : " ") + "] Confirm the photo credits @2026-12-09";
		showNote(planning, "meeting");
	});
	calculate();
	updateSuggestions();
})();
