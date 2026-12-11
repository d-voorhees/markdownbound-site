import { dateSuggestions } from '../shared/date-words.js';

const day = new Date(2026, 11, 9);
const notes = {
  meeting: {
    path: 'Research/meeting-notes.md',
    context: 'We agreed to confirm the photo credits with the lenders.',
    line: '- [ ] Confirm the photo credits @2026-12-09',
    date: 9,
    title: 'Confirm the photo credits',
  },
  brief: {
    path: 'Planning/project-brief.md',
    context: 'The exhibition follows the workers who kept the city’s printing presses running after dark.',
    line: '- [ ] Revise the opening section @2026-12-11',
    date: 11,
    title: 'Revise the opening section',
  },
  release: {
    path: 'Release/release-checklist.md',
    context: 'Review the exported catalogue alongside the original Markdown before sharing it.',
    line: '- [ ] Check the PDF links',
    title: 'Check the PDF links',
  },
  review: {
    path: 'Release/editorial-review.md',
    context: 'Check the caption credits against the signed loan records.',
    line: 'Editorial review @2026-12-12',
    date: 12,
    title: 'Editorial review',
  },
};

function element(tag, value) {
  const node = document.createElement(tag);
  node.textContent = value;
  return node;
}

function button(label) {
  const node = element('button', label);
  node.type = 'button';
  return node;
}

function resultButton(note, label) {
  const node = button(label);
  node.dataset.noteTarget = note;
  return node;
}

function showNote(example, key) {
  const note = notes[key];
  const passage = example.querySelector('[data-passage]');
  const source = document.createElement('pre');
  source.append(element('mark', note.line));
  passage.hidden = false;
  passage.replaceChildren(element('strong', note.path), element('p', note.context), source);
}

const planning = document.querySelector('[data-example="planning"]');
planning.addEventListener('click', (event) => {
  const option = event.target.closest('[data-choice]');
  if (option) {
    const choice = option.dataset.choice;
    for (const control of planning.querySelectorAll('[data-choice]')) {
      control.setAttribute('aria-pressed', String(control === option));
    }
    for (const view of planning.querySelectorAll('[data-view]')) {
      view.hidden = view.dataset.view !== choice;
    }
  }
  const target = event.target.closest('[data-note-target]');
  if (target) showNote(planning, target.dataset.noteTarget);
});

const estimate = document.querySelector('[data-example="calculator"]');
const copies = estimate.querySelector('[data-copies]');
const expression = estimate.querySelector('[data-expression]');
const formula = expression.value;
const total = estimate.querySelector('[data-result]');
const insert = estimate.querySelector('[data-insert]');
const numberFormat = new Intl.NumberFormat('en-US', { maximumFractionDigits: 8 });
let insertedValue;

function calculate(accept = false) {
  const amount = copies.valueAsNumber * 3.2 * 1.1;
  const valid = copies.checkValidity() && Number.isFinite(amount);
  const value = valid ? numberFormat.format(amount) : '';
  if (accept && valid) {
    insertedValue = value;
    expression.value = formula + value;
  }
  total.textContent = valid
    ? (insertedValue === value ? 'Inserted ' : 'Suggested result ') + value
    : 'Enter a nonnegative whole number.';
  insert.disabled = !valid || insertedValue === value;
}

copies.addEventListener('input', () => calculate());
insert.addEventListener('click', () => calculate(true));
expression.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') calculate(true);
});

const dateExample = document.querySelector('[data-example="date"]');
const dateInput = dateExample.querySelector('[data-date]');
const suggestions = dateExample.querySelector('[data-suggestions]');
const dateOutput = dateExample.querySelector('[data-date-output]');
const suggestionButtons = () => [...suggestions.querySelectorAll('button')];

function updateSuggestions() {
  suggestions.replaceChildren();
  dateOutput.textContent = '';
  const query = dateInput.value.trim();
  const matches = query.startsWith('@') ? dateSuggestions(query.slice(1), day) : [];
  for (const match of matches) {
    const option = button('@' + match.label + ' → ' + match.date);
    option.addEventListener('click', () => {
      dateInput.value = '@' + match.date;
      dateOutput.textContent = 'Inserted ' + dateInput.value;
      dateInput.focus();
      suggestions.replaceChildren();
    });
    suggestions.append(option);
  }
  if (!matches.length) dateOutput.textContent = 'No matching date phrase.';
}

dateInput.addEventListener('input', updateSuggestions);
dateInput.addEventListener('keydown', (event) => {
  const [first] = suggestionButtons();
  if (event.key === 'Enter' && first) first.click();
  if (event.key === 'ArrowDown' && first) {
    event.preventDefault();
    first.focus();
  }
});

const calendar = planning.querySelector('[data-calendar]');
const dayResults = planning.querySelector('[data-day-results]');
const dated = Object.entries(notes).filter(([, note]) => note.date);
for (const label of ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun', '']) {
  calendar.append(element('span', label));
}
for (let date = 1; date <= 31; date++) {
  const matches = dated.filter(([, note]) => note.date === date);
  if (matches.length === 0) {
    calendar.append(element('span', date));
    continue;
  }
  const pick = button(date);
  pick.setAttribute('aria-label', date + ' December 2026, ' + matches.length + ' result');
  pick.setAttribute('aria-pressed', 'false');
  pick.addEventListener('click', () => {
    for (const other of calendar.querySelectorAll('button')) other.setAttribute('aria-pressed', String(pick === other));
    dayResults.replaceChildren(element('p', date + ' December 2026'),
      ...matches.map(([key, note]) => resultButton(key, note.title + ' · ' + note.path)));
  });
  calendar.append(pick);
}
calendar.querySelector('button').click();
const complete = planning.querySelector('[data-complete]');
const meeting = planning.querySelector('[data-view="tasks"] [data-note-target="meeting"]').closest('li');
complete.addEventListener('click', () => {
  const checked = !meeting.hidden;
  complete.textContent = (checked ? 'Reopen' : 'Complete') + ' “Confirm the photo credits”';
  meeting.hidden = checked;
  notes.meeting.line = '- [' + (checked ? 'x' : ' ') + '] Confirm the photo credits @2026-12-09';
  showNote(planning, 'meeting');
});


calculate();
updateSuggestions();
