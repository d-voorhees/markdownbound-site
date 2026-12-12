function homeNotebook(name, folders) {
  const documents = Object.values(folders).flatMap((notes) => Object.values(notes));
  for (const [folder, notes] of Object.entries(folders)) {
    for (const note of Object.values(notes)) {
      note.filename = note.title.toLowerCase().replaceAll("'", "").replaceAll(" ", "-") + ".md";
      note.path = folder + "/" + note.filename;
    }
  }
  return { name, folders, documents };
}

const product = homeNotebook("Product Development", {
  "Product Ideas": {
    ideas: {
      title: "Ideas Worth Exploring",
      paragraphs: [
        "Rae takes a photo of the room number before every inspection so she can sort the rest later. Could Fieldmark keep that context with the photos instead?",
        "Try a room label that stays selected between shots. Ask Rae what happens when two floors use the same room numbers.",
      ],
    },
    direction: {
      title: "Product Direction",
      paragraphs: [
        "Fieldmark helps building inspectors turn site photos and short observations into a handoff someone can use the next morning.",
        "Keep the main screen centered on one visit. See [[Design Decisions/navigation-and-layout|the visit layout]] for the current design and [[Problems to Solve/open-questions|open questions]] for what still needs a field test.",
        "Start with a single inspector and a PDF handoff. The first pilot will tell me whether another person ever needs to edit the visit.",
      ],
    },
    wishlist: {
      title: "Feature Wishlist",
      properties: {
        status: "In progress",
        product: "Fieldmark",
        version: "0.4",
        "last reviewed": "2026-12-09",
        tags: ["product", "roadmap", "feature-ideas"],
      },
      paragraphs: [
        [
          "- Add customizable report templates.",
          "- Allow users to reorder photos before publishing a report.",
          "- Introduce saved searches for frequently accessed projects.",
          "- Add support for annotating images.",
          "- Explore integration with existing project management tools.",
        ].join("\n"),
      ],
    },
  },
  "Design Decisions": {
    interface: {
      title: "Interface Concepts",
      paragraphs: [
        "Try a large Add observation button below the room label. On the stairwell test I held the phone in my left hand and missed the toolbar button twice.",
        "Keep the most recent photo beside the observation until it saves. A thumbnail gives me something concrete to check before moving on.",
      ],
    },
    navigation: {
      title: "Navigation and Layout",
      paragraphs: [
        "The visit header keeps the current room visible while the observation list scrolls.",
        "The room picker sits in the header. Keep Report Preview inside the visit so closing it returns to the same observations and scroll position.",
      ],
    },
    principles: {
      title: "Design Principles",
      paragraphs: [
        "Show the **save state** beside the observation. Use text and an icon so people can read it without relying on color.",
        "See [[Design Decisions/navigation-and-layout|Navigation and Layout]] for how closing Report Preview returns people to their place in the list.",
      ],
      section: {
        title: "Keep recovery in context",
        text: "If a photo fails to save, keep the draft on screen and put Retry beside the error. Preserve the caption and move focus back to the observation after a successful retry.",
      },
    },
  },
  "Work in Progress": {
    priorities: {
      title: "Current Priorities",
      paragraphs: [
        "Walk the basement route with airplane mode enabled. Save three photos, close the app after the second, and check the visit after reopening.",
        "Use that same visit to review the PDF. Check that every photo stays with its room and caption across page breaks.",
      ],
    },
    implementation: {
      title: "Implementation Notes",
      properties: { status: "Ready for review" },
      paragraphs: [
        "Write photos to **local storage** before adding them to the visit.",
        "A visit stores relative photo paths so the entire visit can be copied to a test device. If the file write fails, keep the draft observation visible with a retry action.",
      ],
    },
    iteration: {
      title: "Next Iteration",
      paragraphs: [
        "Watch Rae prepare a handoff from a completed visit. Ask her to talk through the order she puts things in and note what she rewrites.",
        "If grouping by trade accounts for most of the cleanup, test manual reordering before adding a separate trade field.",
      ],
    },
  },
  "Problems to Solve": {
    issues: {
      title: "Known Issues",
      properties: { status: "Investigating", tags: ["export"] },
      paragraphs: [
        "A long caption can push its photo to the next PDF page. Reproduced with the boiler label photo in the basement test visit.",
        "Keep the photo and caption together during pagination. Test a portrait image as well as the wide boiler shot.",
      ],
    },
    questions: {
      title: "Open Questions",
      paragraphs: [
        "When two floors use the same room numbers, do inspectors identify the floor in every observation or only at the start of each group?",
        "Ask Rae to look at the export without opening the visit. Can she tell which Room 104 the damaged threshold belongs to?",
      ],
    },
    solutions: {
      title: "Potential Solutions",
      paragraphs: [
        "Try a floor and room pair in the report heading. Keep the short room number on the capture screen if the floor remains visible just above it.",
        "For existing visits with typed labels, leave the original text intact. Test the new picker on a fresh visit first.",
      ],
    },
  },
  "Release Notes": {
    release: {
      title: "Version 0.3",
      paragraphs: [
        "Fieldmark now saves observations and photos on your device during a visit, including when you have no signal. The current room stays visible as you scroll.",
        "To review the handoff, open Report Preview from the visit. The PDF follows the order of observations in the visit.",
      ],
      section: {
        title: "Known limitation",
        text: "A long caption can land on a different page from its photo. Check the PDF before sending it if you added several lines of detail to a caption.",
      },
    },
    improvements: {
      title: "Upcoming Improvements",
      paragraphs: [
        "Keep captions with their photos on export. Use the boiler label example in [[Problems to Solve/known-issues|Known Issues]] to verify the fix.",
        "Try grouping observations by trade after the first handoff review. Keep a copy of Rae’s original report to compare the amount of cleanup.",
      ],
    },
    history: {
      title: "Version History",
      paragraphs: [
        "**0.3** added local photo saving and kept the active room visible during capture. See [[Release Notes/version-0.3|the pilot release notes]].",
        "**0.2** introduced PDF preview inside a visit. **0.1** was a text-only walkthrough used to test observation order.",
      ],
    },
  },
});

const workspace = homeNotebook("Workspace", {
  "Projects": {
    website: {
      title: "Website Redesign",
      paragraphs: [
        "Alder Repair’s service pages should help people decide whether their job is covered and what to include in a quote request. Start with the three services the office receives the most calls about.",
        "The estimate covers templates, content migration, and a review round. Alder will supply current service-area wording and approve the redirect list.",
      ],
      estimate: { hours: 48, rate: 95, reserve: 15 },
    },
    research: {
      title: "Customer Research",
      paragraphs: [
        "Interview six trial customers for Larch Supply. Walk through their last order instead of asking which features they want.",
        "Two participants checked availability by phone even after seeing stock online. Confirm which part of the stock message left room for doubt.",
      ],
    },
    launch: {
      title: "New Product Launch",
      paragraphs: [
        "Larch Supply plans to launch its sample kit in January. The first announcement needs a price, a delivery window, and a photo of what’s in the box.",
        "Use the questions in [[Decisions/open-questions|Open Questions]] when the team reviews the first shipment.",
      ],
    },
  },
  "Meetings": {
    monday: {
      title: "Monday Meeting Notes",
      paragraphs: [
        "Alder Repair can provide its current service list this week. Mira asked to see the quote form on a phone before she signs off on the service page.",
        "For Larch Supply, hold the announcement draft until the warehouse confirms how many kits ship in January.",
      ],
    },
    discovery: {
      title: "Client Discovery",
      paragraphs: [
        "Mira at Alder Repair gets quote requests that say only ‘please call me.’ Her team usually needs the postcode, the job type, and a rough idea of timing before they can route it.",
        "She’ll share a few anonymized requests so we can check the wording against real jobs.",
      ],
      task: "Ask Mira for anonymized quote requests",
      date: "2026-12-09",
    },
    review: {
      title: "Weekly Project Review",
      paragraphs: [
        "Research recruiting is on track for six interviews. Keep one slot free for a customer who abandoned a sample order.",
        "The website review can go ahead with provisional photos. The launch announcement still depends on the warehouse count.",
      ],
    },
  },
  "Requirements": {
    client: {
      title: "Client Requirements",
      paragraphs: [
        "Alder Repair needs a short quote form that works on a phone. Ask for postcode, job type, and preferred timing. Leave photos optional.",
        "Keep the existing service URLs where possible. If a page moves, map the old address to the closest new page before launch.",
      ],
    },
    feedback: {
      title: "Stakeholder Feedback",
      paragraphs: [
        "Mira wants the form confirmation to say when the office usually calls back. Check the Friday cutoff before putting a response time on the site.",
        "The service manager asked for space to explain which jobs need a site visit before they can be priced.",
      ],
    },
    scope: {
      title: "Project Scope",
      paragraphs: [
        "Redesign Alder Repair’s landing page, three service pages, and quote form. Move the existing copy into the new templates and test the main paths on a phone.",
        "Alder Repair will handle new photography separately. Include one review round in the estimate and hold time for redirect checks.",
      ],
    },
  },
  "Decisions": {
    recent: {
      title: "Recent Decisions",
      paragraphs: [
        "Keep photo upload optional on the Alder Repair quote form. The office can request a photo after it confirms the job is in scope.",
        "Review templates using the existing service URLs. Revisit a URL only if the new page serves a substantially different purpose.",
      ],
    },
    questions: {
      title: "Open Questions",
      paragraphs: [
        "Can Larch Supply ship sample kits outside its usual delivery area? The announcement needs a clear answer before it goes to customers.",
        "Ask the warehouse whether the first run arrives together or in two deliveries. That changes what support can promise.",
      ],
    },
    issues: {
      title: "Outstanding Issues",
      paragraphs: [
        "One Alder Repair page lists a different service area from the quote form. Ask Mira which postcodes the office turns away.",
        "The Larch Supply kit photo shows the old insert. Leave time to retake it when the printed cards arrive.",
      ],
    },
  },
  "Planning": {
    week: {
      title: "This Week's Priorities",
      paragraphs: [
        "Get the Alder Repair service-page draft to Mira before Saturday’s review. Put the quote form directly below the service-area copy on the test page.",
        "Leave Thursday afternoon for Larch Supply interviews. Use Friday morning to compare the order walkthroughs.",
      ],
      task: "Send Mira the service-page draft",
      date: "2026-12-11",
    },
    milestones: {
      title: "Upcoming Milestones",
      event: "Alder Repair service-page review @2026-12-12",
      paragraphs: [
        "Walk through the draft with Mira on a phone. Try a postcode outside the service area and check that the form explains what to do next.",
        "Bring [[Requirements/client-requirements|Client Requirements]] and [[Decisions/recent-decisions|Recent Decisions]] so feedback can go back into the right note.",
      ],
    },
    followups: {
      title: "Follow-ups",
      paragraphs: [
        "Larch Supply’s interview guide asks whether ordering felt easy. Replace that question with a walkthrough of the last order.",
        "Ask about the first moment someone checked delivery timing, then ask what they did with the answer.",
      ],
      task: "Send the revised interview guide to Larch Supply",
    },
  },
  "Reference": {
    resources: {
      title: "Useful Resources",
      paragraphs: [
        "Use the [W3C forms tutorial](https://www.w3.org/WAI/tutorials/forms/) when reviewing the quote form’s labels and validation messages.",
        "Keep the old service-page addresses handy during Alder Repair’s review. They are the starting point for redirect checks.",
      ],
    },
    templates: {
      title: "Templates",
      paragraphs: [
        "For a client review, record the page or document, who needs to approve it, and the date they expect to reply.",
        "For an interview, open with the last real example and record the participant’s wording before adding an interpretation.",
      ],
    },
    process: {
      title: "Process Documentation",
      paragraphs: [
        "Before publishing an Alder Repair page, check it at phone width, submit a test quote, and verify where the confirmation email lands.",
        "Record approval in [[Decisions/recent-decisions|Recent Decisions]]. Keep the redirect check with the publication notes.",
      ],
    },
  },
});

function element(tag, value) {
  const node = document.createElement(tag);
  node.textContent = value;
  return node;
}

function homeTaskLine(note) {
  return "- [ ] " + note.task + (note.date ? " @" + note.date : "");
}

function homeProperties(note) {
  if (!note.properties) return "";
  const fields = Object.entries(note.properties).map(([key, value]) =>
    key + ": " + (Array.isArray(value) ? "[" + value.join(", ") + "]" : value));
  return ["---", ...fields, "---"].join("\n");
}

function homeSource(note, estimateResult) {
  const parts = [homeProperties(note), "# " + note.title, note.event, ...note.paragraphs];
  if (note.section) parts.push("## " + note.section.title, note.section.text);
  if (note.estimate) {
    const { hours, rate, reserve } = note.estimate;
    parts.push("hours = " + hours + "\nrate = " + rate + "\nreserve = " + reserve + "%\n" +
      "hours * rate * (1 + reserve) =" + (estimateResult ? " " + estimateResult : ""));
  }
  if (note.task) parts.push(homeTaskLine(note));
  return parts.filter(Boolean).join("\n\n");
}

function homePreview(markdown) {
  return markdown.replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g, "$1").replaceAll("**", "");
}
