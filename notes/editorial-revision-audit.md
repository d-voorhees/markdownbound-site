# MarkdownBound homepage editorial revision

The revised [homepage](build/index.html) contains **2,254 substantive words**, up from **548** in the two-page baseline. Both counts use main-content headings, prose and captions and exclude navigation, footer, code, keyboard labels, demo controls, repeated actions and FAQ disclosure labels. The baseline had eight short capability summaries, a three-step workflow, one task demonstration, build guidance and FAQs. The detailed [Features page](build/features.html) remains available as the reference companion.

## Homepage coverage matrix

The groups below correspond to the implementation inventory in the [original discovery audit](homepage-audit.md#capability-inventory-and-coverage-matrix). A feature can be introduced through a working scenario on the homepage, with operating details retained on Features. The application was not changed.

| Inventory | Homepage location and coverage | Product evidence and reference detail |
| --- | --- | --- |
| 1–2 | [Files](build/index.html#files) explains existing directories, ordinary Markdown, text editors, external publishing, backups and Git. | Native picker and scoped folders in `src-tauri/src/notebook.rs`. External tools are compatible workflows. |
| 3 | [Workspace](build/index.html#folders) shows multiple top-level notebooks and active scope. | `desktop/main.js`. Restoration and Close Folder remain on Features. |
| 4–7 | [Hero](build/index.html#main) and [Workspace](build/index.html#folders) show the expandable folder tree, three-pane relationship, note previews, sort criteria and pinning. | Desktop captures, `renderTree`, `renderList`, `sortedDocuments`. Parent navigation, counts and sort directions remain on Features. |
| 8–11 | [Workspace](build/index.html#folders) explains creating folders and notes, Finder reveal and moving items by dragging. | `moveItem`, `renderTree`, `openContext`. Duplicate, Trash, optional note fields and keyboard context menus remain on Features. |
| 12–13 | [Workspace](build/index.html#folders) covers stacks, separate windows, Keep on Top and draft handoff. | `renderSelection`, `windowing.rs`, `reader.js`, `drafts.js`. |
| 14–15 | [Writing](build/index.html#writing) explains in-place line reveal, whole-source view, block-level behavior and shared undo. The interactive example shows headings, emphasis and a labelled link. | `reader.js`, existing editor tests and EDITOR_EVALUATION. |
| 16–18 | [Formatting](build/index.html#formatting) covers tables, highlighted code, local image attachments, relative paths and rich/plain paste. [Tasks](build/index.html#tasks) covers editable checkboxes. | `reader.js`, `prototype/editor-tools.js`, desktop and editor tests. Supported image types, Finder-name paste and import undo details remain on Features. |
| 19, 21–23 | [Workspace](build/index.html#folders) covers arithmetic suggestions, Statistics, installed typography settings, width, line numbers and pane visibility. | `editor-tools.js`, `reader.js`, `preferences.js`. Named arithmetic values, sidebar order and display preferences have more detail on Features. |
| 20, 31 | [Links and discovery](build/index.html#references) covers filename and content search, passages and context. [Keyboard](build/index.html#controls) distinguishes notebook and note scopes. | `notebook.rs`, `main.js`, `reader.js`. Regex, whole-word and replacement details remain on Features. |
| 24–26 | [Calendar and Agenda](build/index.html#dates) demonstrates literal dates, relative suggestions, date filtering, past events and results returning to the source. | `date-entry.js`, `calendar.js`, `renderSchedule`, indexer tests. Month control and direct date links are documented on Features. |
| 27 | [Tasks](build/index.html#tasks) shows a unified open list built from three notes, deadline groups, source-line navigation and editable completion. | `renderSchedule`, `toggleTask`, `reader.js`. Read-only session behavior remains on Features. |
| 28 | [Links and discovery](build/index.html#references) shows unqualified and qualified targets, visible labels, and the edit required after a rename or move. | `resolveWiki` and rename/move handlers. Incoming references require manual edits. |
| 29–30 | [Links and discovery](build/index.html#references) shows cross-folder tags. [Workspace](build/index.html#folders) introduces Properties and previewed bulk tag edits. | `indexer.js`, `properties.js`, `editSelectedTags`. Supported YAML structures are described on Features. |
| 32–34 | [Files](build/index.html#files) explains derived views, external polling, revision checks, paused saves and manual recovery. | `drafts.js`, `main.js`, `notebook/save.rs`. Autosave interval, atomic-swap requirements, scoped reads and index limits are deeper operating details. |
| 35 | [Export](build/index.html#sharing) connects six outputs to real handoffs and explains export of the current draft. | Native export menu, `desktop/export/`, `export.rs`, `export_pdf.rs` and existing export tests. |
| 36 | [Keyboard](build/index.html#controls) and [Build](build/index.html#try) cover Mac shortcuts and the local app build. | Native menus and current README. The dedicated Get the app page retains build commands and prerequisites. |

## Visual acceptance

| Required concept | Implemented location and treatment |
| --- | --- |
| Complete working environment | [Hero](build/index.html#main) uses an authentic Chromium capture of the desktop frontend with the simulated native bridge and After Hours exhibition notes. The tree, previews and formatted editor are all visible. |
| Hybrid Markdown | [Writing](build/index.html#writing) shows a formatted sample of the same guide. Select a heading, sentence or link to reveal its Markdown while the other lines stay formatted. |
| Notebook-wide tasks | [Tasks](build/index.html#tasks) preserves the existing interactive notebook, now beside the discussion of documentary context. Three source notes feed its open list. Select an item to focus its highlighted source line. |
| Calendar and Agenda | [Dates](build/index.html#dates) pairs a real application capture with two interactive date entries. Each explains the applicable views, shows Markdown and jumps into the appropriate note and source line in the task demo. |
| Desktop supporting capabilities | [Workspace](build/index.html#folders) uses a close-up of the real folder and preview panes, a set of developed workflow explanations, and a keyboard subsection. |
| File ownership | [Files](build/index.html#files) shows a sample project tree alongside four ways to use the same files, plus the external-change and recovery workflow. |
| Additional demonstration | [Wikilinks](build/index.html#references) shows a link in context and the source before and after manually changing its target. The label stays constant. |

## Competitive reference integration

All three designated pages were reviewed in the previous discovery cycle, including full rendered imagery, captions and Glyph’s interactive controls. Fresh downloads for this revision were byte-for-byte identical to those reviewed versions. The [original competitive crosswalk](homepage-audit.md#competitive-reference-crosswalk) records section-by-section features, unsupported equivalents and evidence. The following maps the applicable presentation findings into the revised homepage.

| Reference | Editorial finding applied | Revised homepage |
| --- | --- | --- |
| [Jetfold feature page](https://jetfold.app/features/) | Group related tools by how someone writes, organizes, finds and shares. Pair interaction descriptions with product crops and give smaller tools specific examples. | [Writing](build/index.html#writing), [Workspace](build/index.html#folders), [Export](build/index.html#sharing). Each illustrates an implemented workflow and references the existing detailed Features page. |
| [Jetfold homepage](https://jetfold.app/) | Establish the relationship to plain files early. Show the whole workspace, then isolate individual behaviors such as navigation, links and planning. | [Hero](build/index.html#main), [Files](build/index.html#files), [Dates](build/index.html#dates), [Links](build/index.html#references). The file-tree figure depicts external tools as separate workflows using ordinary files. |
| [Glyph homepage](https://glyphformac.com/) | Let one example grow from a folder into connected work. Alternate larger showcases, interactive examples, visual explanations and shorter supporting discussions. | Exhibition project progression from [Writing](build/index.html#writing) to [Tasks](build/index.html#tasks), [Dates](build/index.html#dates), the [workflow recap](build/index.html#how), and [Export](build/index.html#sharing). |

Automatic reference rewriting was excluded because neither renaming nor moving rewrites incoming links in MarkdownBound. Competitor-only boards, backlinks, live embeds, command palettes, global capture, built-in Git sync and AI were excluded for the same evidence standard. The old eight-item feature grid was replaced with chapters and a supporting workspace group. The information and prior section IDs were retained. Hero placement of the task demo was replaced by the authentic workspace capture, and the demo itself moved into its own chapter while keeping the existing `#demo` link. The short workflow, availability, FAQ, site navigation and detailed Features page remain.

## Verification

Reviewed the rendered homepage at desktop and mobile widths and read the sequence as a prospective visitor. Chromium checks passed at **320, 390, 768, 1024 and 1440 CSS pixels**. Checks covered page overflow, image decoding, all in-page anchors, keyboard line reveal, task selection and Read/Source switching, date disclosure and source focus, and mobile FAQ navigation. Eight existing indexer and exporter tests passed. The two desktop screenshots and the cropped detail use fixture data and the unchanged application frontend.
