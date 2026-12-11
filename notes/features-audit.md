# MarkdownBound Features page audit

## Before and after

| Measure | Before | After |
| --- | ---: | ---: |
| Substantive words | 2,273 | 4,801 |
| Implemented capability groups represented | 36 | 36 |
| Individually titled, directly linked feature treatments added below the retained chapters | 0 | 20 |

Word counts use prose paragraphs and definition-list descriptions in main content. Navigation, headings, figures, sample documents, code blocks, keyboard labels and footer text are excluded. The capability count uses the same 36 source-based groups as the previous homepage audit. The baseline was already broad. This revision increases depth, discoverability and demonstration coverage.

The old page had eight chapters and the `#features` contents anchor. It included two desktop screenshots, three selectable Markdown lines, a dated-note example and a link to the homepage’s Task demo. It documented size limits, manual wikilink maintenance, conflict handling, filesystem prerequisites, supported paste and attachment behavior, and differences between export formats. The screenshot placements, existing anchors and homepage interaction link are preserved. The screenshots were recaptured with After Hours sample documents. The site extends its cream, blue and white palette, and the Features examples work at the scale of a passage or task.

## Implementation inventory and coverage matrix

Every row below has implementation evidence. The source files are relative to the repository root, with desktop JavaScript under `desktop/`, Rust under `src-tauri/src/`, and shared editor code under `prototype/` and `shared/`. Verification is by source and existing tests. The browser verification below identifies what was exercised end to end on the public page.

| # | Implemented capability and evidence | Previous chapter | Revised placement and depth |
| --- | --- | --- | --- |
| 1 | Open a chosen existing directory for browsing and editing. Native picker and scoped directory in `notebook.rs`. | Folders | [folders](build/features.html#folders) · Open an existing project immediately. Notebook tree |
| 2 | Plain local Markdown usable from Finder, other editors, backup and external Git. `notebook.rs`, `main.rs`, ARCHITECTURE. | Files | [portable-files](build/features.html#portable-files) · Use ordinary files in Finder, other editors and Git. Folder example |
| 3 | Multiple open roots, active notebook switching, Close Folder and restoration. `desktop/main.js`, `notebook.rs`. | Folders | [notebooks](build/features.html#notebooks) · Switch roots without mixing search, tasks, dates or tags. Notebook selector |
| 4 | Three-pane layout, branch navigation and parent folder navigation. `desktop/index.html`, `desktop/main.js`. | Folders | [notebooks](build/features.html#notebooks) · Navigate nested branches. Desktop editor image and tree |
| 5 | Count modes for direct and recursive notes. `renderTree`. | Folders | [folders](build/features.html#folders) · Understand expanded direct and collapsed recursive counts. Narrative |
| 6 | Filenames, snippets and optional dates. `renderList`, native preview extraction. | Folders | [folders](build/features.html#folders) · Skim notes using excerpts and dates. Desktop editor image |
| 7 | Name, modified and created sorts, both directions, and pins ahead of sorting. `sortedDocuments`. | Folders | [folders](build/features.html#folders) · Keep the brief above the active sort. Narrative |
| 8 | Create notes with optional heading and tags, and create folders. `desktop/main.js`, `notebook.rs`. | Folders | [file-actions](build/features.html#file-actions) · Create documents and folders within the working tree. Narrative |
| 9 | Rename and duplicate notes, reveal items in Finder, send files and folders to Trash. `desktop/main.js`, native no-overwrite file operations. | Folders | [file-actions](build/features.html#file-actions) · Duplicate, rename, reveal or trash project material. Narrative |
| 10 | Move or rename subfolders, drag notes and folders to destinations within a root. `moveItem`, `renderTree`. | Folders | [file-actions](build/features.html#file-actions) · Reorganize the underlying project. Narrative |
| 11 | Context actions by pointer or keyboard, focus restoration on dismissal. `openContext`, keyboard handler. | Folders | [controls](build/features.html#controls) · Reach file actions from the keyboard. Shortcut and scenario |
| 12 | Command- and Shift-selection, stack with active document focus and size-dependent editors. `renderSelection`, browser tests. | Folders | [document-stack](build/features.html#document-stack) · Compare a brief, review and release checklist. Stack selector |
| 13 | Separate editable windows, Keep on Top and editing ownership with history handoff. `windowing.rs`, `reader.js`, `drafts.js`. | Folders | [keep-on-top](build/features.html#keep-on-top) · Consult a floating reference and hand off a shared draft. Window illustration |
| 14 | Hybrid rendering with current-line syntax and multiline/block exceptions. `reader.js`, editor tests and EDITOR_EVALUATION. | Writing | [writing](build/features.html#writing) · Expose a line while revising the document. Five selectable lines |
| 15 | Whole-source mode without rewriting, shared draft and undo. `reader.js` source toggle and tests. | Writing | [technical-writing](build/features.html#technical-writing) · Inspect delimiters while retaining editing history. Formatted/source comparison |
| 16 | Prose syntax, lists, rules, blockquotes, links, code, tables, selections, rendered checkboxes and supported local images. Editor tests, `reader.js`, `desktop.vite.config.js`. | Formatting | [technical-writing](build/features.html#technical-writing) · Read tables, code, lists and checklist markers in context. Specification sample |
| 17 | Image import with local relative references, supported types and retained asset on undo. `reader.js`, `notebook.rs`. | Writing | [attachments](build/features.html#attachments) · Keep image evidence beside the note. Relative reference and attachment tree |
| 18 | Rich clipboard conversion, plain paste, and Finder basename paste. `editor-tools.js`, `reader.js`, `windowing.rs`. | Writing | [attachments](build/features.html#attachments) · Convert a message to Markdown or paste names from Finder. Narrative |
| 19 | Arithmetic suggestions, earlier named values and acceptance as plain source. `prototype/editor-tools.js` connected from desktop reader. | Writing | [calculations](build/features.html#calculations) · Keep estimates and their assumptions together. Named print quantity and editable scenario |
| 20 | Per-note find/replacement and case, whole-word and regex controls. `reader.js`. | Writing and Links | [statistics](build/features.html#statistics) · Locate and revise text using scoped search options. Narrative and commands |
| 21 | Word, character, paragraph and reading statistics plus file dates. `reader.js`, `indexer.js`. | Writing | [statistics](build/features.html#statistics) · Assess note length and file dates. Narrative |
| 22 | System/light/dark, installed fonts, size, spacing, margins, maximum width and Settings. `preferences.js`, `main.js`, `index.html`. | Writing | [workspace](build/features.html#workspace) · Set font, spacing, measure and appearance. Workspace selector |
| 23 | Pane resizing and visibility, focus, line numbers, persistent sidebar settings and reordering. `main.js`, `preferences.js`. | Writing and Shortcuts | [workspace](build/features.html#workspace) · Choose browse, editor-only or source layouts. Workspace selector |
| 24 | Fixed ISO date and relative entry suggestions, Insert Date and clickable dates. `date-entry.js`, `shared/date-words.js`, `reader.js`. | Dates | [natural-dates](build/features.html#natural-dates) · Convert a relative phrase to a fixed date. Shared-parser input |
| 25 | Notebook calendar with date dots, month/year jumping, Today, matching notes and paths. `calendar.js`, `main.js`, indexer tests. | Dates | [source-navigation](build/features.html#source-navigation) · Pick an indexed day and see source results. Calendar screenshot and demo |
| 26 | Dated events in Agenda, order and file-line navigation. `renderSchedule`, `indexer.js`. | Dates | [source-navigation](build/features.html#source-navigation) · Read past and future events. Agenda switch and source passage |
| 27 | Global open-checkbox groups, jump to source, editable completion and undo. `renderSchedule`, `toggleTask`, `reader.js`. | Dates | [source-navigation](build/features.html#source-navigation) · Collect work from several notes and return to the source. Tasks switch |
| 28 | Wikilink title/filename/path resolution, display labels and manual maintenance on moves and renames. `resolveWiki`, rename handler, README. | Links | [wikilinks](build/features.html#wikilinks) · Follow related evidence and maintain targets on rename or move. Linked passages |
| 29 | Body and YAML tags, sidebar filter, tagging on creation and previewed multi-note tag editing. `indexer.js`, `main.js`. | Links | [tags](build/features.html#tags) · Bring work from several folders together. Across-folder results and bulk review |
| 30 | Resizable YAML Properties, structured values, insert/remove rows and guarded edits. `properties.js`, `reader.js`. | Links | [properties](build/features.html#properties) · See document properties in and beside the source. Properties/YAML selector |
| 31 | Notebook search by path and content, whole-word mode, snippets and source location. `notebook.rs`, `main.js`. | Links | [search](build/features.html#search) · Find a remembered phrase and return to its context. Search form |
| 32 | Autosave/manual save, supported source representation and atomic swap. `drafts.js`, `notebook/save.rs`. | Files | [files](build/features.html#files) · Understand delayed/manual save and supported format preservation. Technical disclosure |
| 33 | External polling and manual refresh, disk conflicts, retained drafts, recovery records. `drafts.js`, `main.js`, `notebook/save.rs`. | Files | [conflicts](build/features.html#conflicts) · Protect a draft when another tool modifies the file. Three-state illustration |
| 34 | Scoped access, offline bundle, in-memory derived index, index and reader limits. ARCHITECTURE, `notebook.rs`, `tauri.conf.json`. | Files | [portable-files](build/features.html#portable-files) · Understand local/offline access and indexing limits. Folder example and technical disclosure |
| 35 | HTML, PDF with layout controls, Word, EPUB, TextBundle and Plain Text. Export menu, `desktop/export/`, `export.rs`, `export_pdf.rs`. | Export | [draft-export](build/features.html#draft-export) · Share working text across six destinations. Output preview selector |
| 36 | Native Mac commands, app bundle/DMG and local build path. `windowing.rs`, Cargo and Tauri configuration, README. | Shortcuts and homepage availability | [controls](build/features.html#controls) · Use native menus and shortcuts. Shortcut reference, site build link |

## Reference crosswalk

The earlier [homepage reference audit](homepage-audit.md#competitive-reference-crosswalk) records direct retrieval and rendered inspection of the three reference pages. During this pass, Glyph was directly accessible. Both Jetfold URLs failed on direct fetch and the shell could not resolve the host. The Jetfold analysis below uses the earlier inspection and corroborating current listing information. [Jetfold listing](https://appagg.com/macos/productivity/jetfold-45101544.html?hl=en)

| Reference | Treatment carried into the Features page | Scope and implementation differences |
| --- | --- | --- |
| [Jetfold Features](https://jetfold.app/features/) · writing, linking, search | A broad individual-feature taxonomy with source examples, a named-value estimate, and separate sections for link resolution and search. | MarkdownBound offers hybrid reveal, tables, code, arithmetic, regex find, and file wikilinks. Link rewriting, backlinks, OCR and Vim lack a verified equivalent. Math belongs to rendered export. |
| Jetfold Features · organizing, planning, Mac | Concrete demonstrations for multiple selections, separate windows, sidebar configuration and source-backed planning. | MarkdownBound has stacks, notebook roots, calendar markers, dates, tasks, Agenda and native commands. The page excludes Jetfold’s canvases, system capture, Focus filters, widgets, toolbar customization and daily-note templates. |
| Jetfold Features · Git, file safety, sharing | Put format decisions, external workflow and save boundaries next to the relevant examples. | MarkdownBound uses ordinary files with externally managed Git and separately stored recovery material. It has six verified formats including Word. The page excludes slides, integrated Git operations, and storage-provider guarantees. |
| [Jetfold homepage](https://jetfold.app/) · plain files, product views, appearance and planning | Show an actual editor and Calendar, then bring readers closer to the feature through workspace arrangements and a passage-level planning interaction. | Use native search and commands, date-indexed notes and file links with paths and labels. Command palette, link rewriting, mobile capture and built-in history stay outside the product claims. |
| [Glyph homepage](https://glyphformac.com/) · staged notebook and individual feature showcases | Use one notebook across realistic examples, with a dedicated scene for a setting, a source passage, or an output artifact. | Tags and YAML properties make the note findable and portable. Stacks and Keep on Top support reference work. Boards, custom collections, AI, graphs, backlinks, Quick Note and Excalidraw have no equivalent shown. |
| Glyph homepage · supporting examples | Give typography, navigation, export and desktop interaction meaningful treatments beyond the overview. | The page describes installed fonts, three appearance modes, native shortcuts, draft export and note Statistics. It excludes custom theme catalogs, remapping, global search, activity timelines, version history and sync claims. |

## Demonstrations

| Feature | Location | Implementation |
| --- | --- | --- |
| Active Markdown reveal | [Writing](build/features.html#writing) | Retained the native editor image and expanded the existing interaction to a heading, two prose lines, a wikilink and a checkbox. |
| Workspace and shortcuts | [Editor customization](build/features.html#workspace) | Three states show browsing, an editor-only prose measure and numbered source. |
| Rich formatting and technical writing | [Catalogue production](build/features.html#technical-writing) | Switch between formatted and source arrangements with a table, fence, emphasis, quote and checklist. |
| Inline arithmetic | [Print estimate](build/features.html#calculations) | Vary the print quantity and accept the result with Return. The website uses one fixed expression. The desktop supports additional expressions. |
| Attachments and portable files | [Attachments](build/features.html#attachments) and [Files](build/features.html#portable-files) | Relative image reference and nested project tree. |
| Folders and independent roots | [Notebooks](build/features.html#notebooks) | Change among three illustrated trees, including a nested after-hours structure. |
| Selected notes in a stack | [Document stack](build/features.html#document-stack) | Three selected notes remain visible while focus changes. The page models the active-note state without embedding the desktop editor. |
| Floating reference | [Keep on Top](build/features.html#keep-on-top) | Side-by-side illustration of the main note and a separate reference. |
| Relative date phrase | [Natural-language dates](build/features.html#natural-dates) | Shared desktop parser, pinned to the sample date for repeatable results. Enter or choose a suggestion. |
| Tasks, calendar, Agenda and source line | [Planning views](build/features.html#source-navigation) | Three views share example notes. Choose a marked date or a result. Complete or reopen a sample checkbox and see its source marker change. The Calendar screenshot above the demo shows the December 12 editorial review. |
| Wikilinks and tags | [Links](build/features.html#wikilinks) and [Tags](build/features.html#tags) | Follow two sample targets and inspect their written syntax. See cross-folder tag results. |
| YAML and bulk tag review | [Properties](build/features.html#properties) and [Bulk tags](build/features.html#bulk-tags) | Show a frontmatter panel and the source behind it, plus selected notes and proposed YAML changes. Site examples have no filesystem access. |
| Search | [Search](build/features.html#search) | Search the demo corpus by pathname or passage, then display the context of a match. |
| External change and recovery | [Conflicts](build/features.html#conflicts) | Switch through drafting, paused autosave and the later manual-save decision. The side-by-side disk and draft states explain the behavior. The native prompt is described in the text. |
| Current draft and six output formats | [Draft export](build/features.html#draft-export) | The app’s renderer produced the HTML and plain-text examples. PDF, Word and EPUB show representative layouts of the same rendered content. TextBundle shows Markdown and the package filenames. These are previews of output. |

## Changes and boundaries

- Retained substantive details from the existing Features page. Corrected the stack description against the compact-stack implementation. Two to four visible notes can mount live editors. Larger stacks use source excerpts around the active editor.
- Clarified Word’s image omission, chosen export destinations, external edits, character/line-ending preservation, and the difference between tag actions and general YAML editing. Date illustrations use the homepage sample’s December timeline.
- Wikilink targets still require manual maintenance after a move or rename. Desktop math and diagrams are limited by the renderer configuration. Dollar-delimited TeX in supported exports and arithmetic suggestions are separate capabilities.
- The examples use refreshed app captures and representative website states. Keep on Top, conflicts, metadata, and system export dialogs should be evaluated in the Mac app for exact chrome and behavior. The captures show the actual desktop frontend with a simulated native bridge.
- The static site uses no remote scripts for the demos. To regenerate the local-file-compatible demo script after changing the script or shared date parser, run `node_modules/.bin/rolldown website/features.js --format iife --file website/build/features.js`.

## Verification

The After Hours revision was checked in Chromium across the same five widths, including loading the demos directly from the local Features file.

- Read the page in chapter order and checked the eight elevated themes against their implementation entry points. Rechecked macOS menu accelerators in `src-tauri/src/windowing.rs` and refresh in `desktop/main.js`. Confirmed link resolution and its maintenance boundary, compact versus large stacks, manual conflict replacement, YAML skips, and source-based export.
- Chromium verified the Features page and homepage at 320, 390, 768, 1024 and 1440 CSS pixels. Checks covered horizontal overflow, image decoding, fragment targets, unique IDs, loaded assets, and browser errors. Visually reviewed screenshots of the introduction at 390, 768 and 1440 and the estimate at mobile and tablet widths.
- Exercised keyboard line reveal, workspace and Markdown view switches, calculation acceptance, root switching, stack focus, keyboard date selection, Tasks completion and reopening, Calendar and Agenda source jumps, wikilinks, YAML and bulk-tag views, notebook search, external-change views, all six output views, and mobile navigation dismissal. Verified the exact `.chapter kbd` declarations and that `.guide-nav` no longer uses space-between.
- Eight existing export, indexing, date, arithmetic and metadata tests passed. The desktop frontend build passed, with the existing large-chunk warning. The public Features page is served directly from `website/build`; its JavaScript parsed successfully and the browser loaded the static assets and module.
- Native macOS integration and assistive technology were outside this browser verification. System dialogs and native output appearance are represented by illustrative previews as documented above.

## Comprehensive editorial correction

The baseline for this pass was the current Features page after the earlier redesign and individual heading edits. That version had eight chapters, 20 anchored feature treatments, 36 capability groups, two desktop screenshots, and the controls listed in the demonstration inventory above. It contained **4,776 substantive words**, measured from main-content prose paragraphs and definition-list descriptions. The same count gives **3,739 words** after revision. The reduction reflects the removal of overlapping explanations and recurring fictional scenarios. The eight chapters, 20 feature treatments, and 36 capability groups remain.

| Before correction | Where the distinct information is now |
| --- | --- |
| Intro and feature prose narrated the exhibition | Intro establishes the product scope. The exhibition remains in sample documents, the interactive controls that name those documents, and screenshots. |
| Editor overview repeated customization, attachments, calculations, and revision tools | Live Preview describes the editing model. Layout and typography, attachments, statistics and Find, and arithmetic have their own sections. |
| Folder intro and comparison panels repeated notebook switching, stacks, windows, and file actions | Folder overview covers the three panes, counts, sorting, and pins. Dedicated sections cover independent notebooks, editor behavior for compact and larger stacks, Keep on Top with draft ownership, and the full list of file actions. |
| Introductory date instructions repeated suggestion syntax and source navigation | Dates and the three indexed views introduce the model. The suggestion section explains the local date rules. The source section explains the task-completion example and jumps from each view. |
| Reference chapter summaries repeated links, tags, Properties, batch operations, and search | Each feature has one substantive explanation beside its demonstration, including manually maintained links, unsupported YAML, skipped files, and path-only search results. |
| Local file introduction, interoperability illustration, and conflict overview repeated file behavior | The chapter introduction explains local source files. The file illustration explains offline and external workflows. The dedicated conflict section explains polling, revision checks, retained drafts, reload, and manual recovery. The technical disclosure lists limits and filesystem requirements. |
| Export intro and ending repeated format recommendations | The format list covers each output. Draft export explains unsaved edits and the output comparison. The technical disclosure keeps image limits and destination behavior. |

No distinct capability or technical limitation was removed. The exact IDs, anchor links, demonstration hooks, and asset references matched the baseline in the structural comparison. The copy adds specific guidance on assignment syntax, compact-stack Find, relative wikilinks, date completion, JSON values, bulk-tag outcomes, and path-only search. The app and other public pages were outside this revision.

Reviewed the finished copy in chapter order and checked factual changes against the editor, date and link parsers, document and window handling, Properties, save and recovery, export code, and keyboard bindings. The eight existing tests for arithmetic, dates, indexing, Properties, and exports passed. Chromium tested the page from 320 to 1440 CSS pixels at five widths, exercised the demonstrations and navigation, and verified direct local-file loading. The existing reference crosswalk was consulted. Glyph was accessible directly, and both Jetfold pages were reviewed from earlier captures after direct retrieval failed.
