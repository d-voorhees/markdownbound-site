const estimate = document.querySelector("#estimate");
const acceptedResult = estimate.querySelector("[data-accepted]");
const suggestion = estimate.querySelector("[data-suggestion]");
const insertResult = estimate.querySelector("[data-insert-result]");
const numberFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 8 });
let suggestedValue = "";

function evaluateEstimate() {
  const { hours, rate, reserve } = estimate.elements;
  const total = hours.valueAsNumber * rate.valueAsNumber * (1 + reserve.valueAsNumber / 100);
  const valid = estimate.checkValidity() && Number.isFinite(total);

  suggestedValue = valid ? numberFormat.format(total) : "";
  suggestion.textContent = valid ? "Suggested result " + suggestedValue : "Enter a valid number for each input.";
  insertResult.disabled = !valid;
}

estimate.addEventListener("submit", (event) => {
  event.preventDefault();
  evaluateEstimate();
});

estimate.addEventListener("input", () => {
  suggestedValue = "";
  suggestion.textContent = "Inputs changed. Evaluate to see the new estimate.";
  insertResult.disabled = true;
});

insertResult.addEventListener("click", () => {
  if (!suggestedValue) return;
  acceptedResult.textContent = suggestedValue;
  suggestion.textContent = "Inserted " + suggestedValue;
  insertResult.disabled = true;
});

evaluateEstimate();

for (const example of document.querySelectorAll("[data-home-views]")) {
  const choices = example.querySelectorAll("[data-home-choice]");
  const views = example.querySelectorAll("[data-home-view]");
  const notes = example.querySelectorAll("[data-stack-item]");

  for (const button of choices) {
    button.addEventListener("click", () => {
      const choice = button.dataset.homeChoice;
      for (const option of choices) option.setAttribute("aria-pressed", String(option === button));
      for (const view of views) view.hidden = view.dataset.homeView !== choice;
      for (const note of notes) note.dataset.active = String(note.dataset.stackItem === choice);
    });
  }
}
