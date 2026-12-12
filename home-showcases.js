(() => {
  const { principles, navigation } = product.folders["Design Decisions"];
  const { direction, wishlist } = product.folders["Product Ideas"];
  const { issues, questions } = product.folders["Problems to Solve"];
  const { client } = workspace.folders.Requirements;
  const { discovery } = workspace.folders.Meetings;
  const { recent } = workspace.folders.Decisions;

  const demonstrations = {
    "[data-release-budget]": `
      <div class="figure-bar" data-home-text="estimate-title"></div>
      <div class="home-example">
        <p data-home-text="estimate-context"></p>
        <form id="release-budget">
          <div class="estimate-inputs">
            <label><code>development_hours =</code><input name="development_hours" type="number" value="40" min="0" step="any" required></label>
            <label><code>testing_hours =</code><input name="testing_hours" type="number" value="12" min="0" step="any" required></label>
            <label><code>hourly_rate =</code><input name="hourly_rate" type="number" value="95" min="0" step="any" required></label>
            <label><code>contingency =</code><span><input name="contingency" type="number" value="15" min="0" step="any"
                  aria-label="Contingency percentage" required> %</span></label>
          </div>
          <pre><code>(development_hours + testing_hours) * hourly_rate * (1 + contingency) = <span data-accepted></span></code></pre>
          <output data-suggestion aria-live="polite"></output>
          <div class="example-controls">
            <button type="submit">Evaluate</button>
            <button type="button" data-insert-result>Insert result</button>
          </div>
        </form>
      </div>
      <figcaption>Adjust the estimated hours or hourly rate to recalculate the release budget.</figcaption>
    `,
    "#editor-appearance": `
      <div class="figure-bar">Product Development · Editor appearance</div>
      <div class="home-example">
        <div class="appearance-controls" role="group" aria-label="Editor appearance">
          <label>Appearance
            <select name="appearance">
              <option value="system">System</option>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </label>
          <label>Typeface
            <select name="typeface">
              <option value="-apple-system, system-ui, sans-serif">System Sans</option>
              <option value="Georgia, serif">Serif</option>
              <option value="Menlo, monospace">Monospace</option>
            </select>
          </label>
          <label>Text size
            <select name="size">
              <option value="14px">14</option>
              <option value="16px" selected>16</option>
              <option value="18px">18</option>
              <option value="20px">20</option>
              <option value="24px">24</option>
            </select>
          </label>
          <label>Line spacing
            <select name="spacing">
              <option value="1.3">Compact</option>
              <option value="1.55" selected>Standard</option>
              <option value="1.85">Relaxed</option>
            </select>
          </label>
          <label>Editor margins
            <select name="margins">
              <option value=".65rem">Compact</option>
              <option value="1.15rem" selected>Standard</option>
              <option value="1.85rem">Wide</option>
            </select>
          </label>
          <label>Editor width
            <select name="width">
              <option value="min(640px, 72%)">640 px</option>
              <option value="min(840px, 84%)" selected>840 px</option>
              <option value="min(1080px, 96%)">1080 px</option>
              <option value="100%">Full width</option>
            </select>
          </label>
        </div>
        <div class="appearance-editor" data-appearance="system">
          <div class="appearance-tab">Ideas Worth Exploring.md</div>
          <div class="appearance-page">
            <article aria-label="Ideas Worth Exploring"></article>
          </div>
        </div>
      </div>
      <figcaption>Changes apply as you select them. Editor widths scale to fit this browser preview.</figcaption>
    `,
  };
  for (const [selector, markup] of Object.entries(demonstrations)) {
    for (const figure of document.querySelectorAll(selector)) figure.innerHTML = markup;
  }

  function homeInline(markdown, linkTargets) {
    const fragment = document.createDocumentFragment();
    for (const part of markdown.split(/(\*\*[^*]+\*\*|\[\[[^\]]+\]\])/)) {
      if (part.startsWith("**")) {
        fragment.append(element("strong", part.slice(2, -2)));
      } else if (part.startsWith("[[")) {
        const target = linkTargets?.get(part.slice(2, -2).split("|")[0]);
        const label = homePreview(part);
        if (target) {
          const link = element("a", label);
          link.href = "#" + target.id;
          link.addEventListener("click", () => { target.open = true; });
          fragment.append(link);
        } else {
          fragment.append(element("u", label));
        }
      } else {
        fragment.append(part);
      }
    }
    return fragment;
  }

  for (const designLines of document.querySelectorAll("#design-lines")) {
    for (const line of ["# " + principles.title, ...principles.paragraphs,
      "## " + principles.section.title, principles.section.text]) {
      const button = element("button", "");
      button.type = "button";
      button.className = line.startsWith("#") ? "sample-line sample-heading" : "sample-line";
      button.dataset.markdownLine = "";
      button.setAttribute("aria-pressed", "false");
      const preview = element("span", "");
      preview.append(homeInline(line.replace(/^#+ /, "")));
      const source = element("code", line);
      source.hidden = true;
      button.append(preview, source);
      designLines.append(button);
    }
  }

  const productTree = document.querySelector("#product-tree");
  if (productTree) productTree.textContent = [
    product.name + "/",
    ...Object.entries(product.folders).flatMap(([folder, documents]) => [
      "  " + folder + "/",
      ...Object.values(documents).map((note) => "    " + note.filename),
    ]),
  ].join("\n");

  for (const search of document.querySelectorAll("#product-query")) {
    const searchResults = document.querySelector("#product-results");
    function searchProduct() {
      const query = search.value.trim().toLowerCase();
      searchResults.replaceChildren();
      if (!query) return;
      for (const note of product.documents) {
        const passages = [...note.paragraphs, ...(note.section ? [note.section.text] : [])].map(homePreview);
        const match = passages.find((passage) => passage.toLowerCase().includes(query));
        if (!match && !note.path.toLowerCase().includes(query) && !note.title.toLowerCase().includes(query)) continue;
        const result = element("details", "");
        result.append(element("summary", note.title), element("code", note.path), element("p", match || passages[0]));
        searchResults.append(result);
      }
      if (!searchResults.childElementCount) searchResults.append(element("p", "No matching notes."));
    }
    search.addEventListener("input", searchProduct);
    searchProduct();
  }

  const directionSource = direction.paragraphs[1];
  const snippets = {
    "direction-source": directionSource,
    "renamed-link": directionSource.replace(navigation.path.slice(0, -3), "Design Decisions/visit-layout"),
    "estimate-title": "Product Development · Release budget",
    "estimate-context": "Estimate the cost of preparing the next release, including development time, testing, and a contingency for unexpected work.",
    "wishlist-yaml": homeProperties(wishlist),
    "bulk-tags": [wishlist, issues].map((note) =>
      note.filename + " → [" + [...note.properties.tags, "pilot-review"].join(", ") + "]").join("\n"),
  };

  for (const [key, value] of Object.entries(snippets)) {
    for (const target of document.querySelectorAll('[data-home-text="' + key + '"]')) target.textContent = value;
  }
  const linkTargets = new Map();
  for (const [key, note] of Object.entries({ navigation, questions })) {
    const details = document.querySelector('[data-home-link-target="' + key + '"]');
    if (!details) continue;
    details.id = "sample-" + key;
    details.append(element("summary", note.title), element("p", note.paragraphs[0]));
    if (document.querySelector('[data-home-text="direction-source"]')) {
      details.querySelector("summary").after(element("code", note.path));
    }
    linkTargets.set(note.path.slice(0, -3), details);
  }
  document.querySelector('[data-home-text="direction-links"]')?.append(homeInline(directionSource, linkTargets));

  function homeNotePreview(article, note, paragraphs = note.paragraphs) {
    article.append(element("h3", note.title));
    for (const markdown of paragraphs) {
      if (note === wishlist) {
        const list = document.createElement("ul");
        for (const item of markdown.split("\n")) {
          list.append(element("li", item.slice(2)));
        }
        article.append(list);
        continue;
      }
      const paragraph = element("p", "");
      paragraph.append(homeInline(markdown));
      article.append(paragraph);
    }
  }

  for (const article of document.querySelectorAll('[data-home-note="wishlist"]')) {
    const paragraphs = article.hasAttribute("data-note-excerpt") ? wishlist.paragraphs.slice(0, 1) : wishlist.paragraphs;
    homeNotePreview(article, wishlist, paragraphs);
  }

  const appearance = document.querySelector("#editor-appearance");
  if (appearance) {
    const { ideas } = product.folders["Product Ideas"];
    const editor = appearance.querySelector(".appearance-editor");
    const article = editor.querySelector("article");
    homeNotePreview(article, ideas);
    article.lastElementChild.before(element("h4", "Prototype to try"));

    for (const control of appearance.querySelectorAll("select")) {
      function applyPreference() {
        if (control.name === "appearance") {
          editor.dataset.appearance = control.value;
        } else {
          editor.style.setProperty("--editor-" + control.name, control.value);
        }
      }
      control.addEventListener("input", applyPreference);
      applyPreference();
    }
  }

  for (const properties of document.querySelectorAll(".metadata-values")) {
    for (const [key, value] of Object.entries(wishlist.properties)) {
      const row = element("div", "");
      row.append(element("dt", key.charAt(0).toUpperCase() + key.slice(1)),
        element("dd", Array.isArray(value) ? value.join(", ") : value));
      properties.append(row);
    }
  }

  for (const stack of document.querySelectorAll("#home-stack")) {
    const stackControls = stack.querySelector(".example-controls");
    const stackPreview = stack.querySelector(".stack-preview");
    for (const [index, note] of [client, discovery, recent].entries()) {
      const button = element("button", note.title);
      button.type = "button";
      button.dataset.homeChoice = note.filename;
      button.setAttribute("aria-pressed", String(index === 0));
      stackControls.append(button);

      const article = element("article", "");
      article.dataset.stackItem = note.filename;
      article.dataset.active = String(index === 0);
      homeNotePreview(article, note, note.paragraphs.slice(0, 1));
      const remainder = element("div", "");
      remainder.dataset.homeView = note.filename;
      remainder.hidden = index !== 0;
      for (const paragraph of note.paragraphs.slice(1)) remainder.append(element("p", paragraph));
      if (note.task) remainder.append(element("code", homeTaskLine(note)));
      article.append(remainder);
      stackPreview.append(article);
    }
  }

  for (const estimate of document.querySelectorAll("#release-budget")) {
    const developmentHours = estimate.elements.namedItem("development_hours");
    const testingHours = estimate.elements.namedItem("testing_hours");
    const hourlyRate = estimate.elements.namedItem("hourly_rate");
    const contingency = estimate.elements.namedItem("contingency");
    const acceptedResult = estimate.querySelector("[data-accepted]");
    const suggestion = estimate.querySelector("[data-suggestion]");
    const insertResult = estimate.querySelector("[data-insert-result]");
    const numberFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 8 });
    const currency = new Intl.NumberFormat("en-US", {
      style: "currency", currency: "USD", minimumFractionDigits: 0, maximumFractionDigits: 8,
    });
    let suggestedValue = "";

    function evaluateEstimate() {
      const totalHours = developmentHours.valueAsNumber + testingHours.valueAsNumber;
      const total = totalHours * hourlyRate.valueAsNumber * (1 + contingency.valueAsNumber / 100);
      const valid = estimate.checkValidity() && Number.isFinite(total);

      suggestedValue = valid ? numberFormat.format(total) : "";
      suggestion.textContent = valid ? "Suggested result: " + currency.format(total) : "Enter a valid number for each input.";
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
  }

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
})();
