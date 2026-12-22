# Video script: Knowing what you hold

**Script, for approval.** Information Management Fundamentals, lesson 3 of 7. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `03-knowing.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/information-management/knowing.html` |
| Target length | About 6¾ minutes (6.65 in the silent timing check) |
| Spoken words | about 950 (952 by count) |
| Chapters | The register and the inventory · The catalog and the glossary · Metadata · Data lineage · Unstructured information |
| Bridge | None. This course names no product |

**Pronunciation.** ROT: "rot" (set in `_course.json`); it is said once. VP is left as written; the voice reads it as letters. Big Venture is read as written. The scenes file adds no `say` entries. "IT" is said once, in the cold open, as "the IT team": the lesson's sentence is "a chat workspace that IT does not know exists", and the word alone risks being read as "it". Numbers are written as words: one row, three types, two sources, three consumers, one month, three critical terms, one choice instead of two; on screen the handoff shows "3 critical terms". The figure's label "Warehouse system" is said as "the warehouse management system", the name the lesson's register row uses. Not said: "ISO/IEC 27001" and its Annex A control 5.9, and the table and column names `delivery_events` and `on_time_flag`; `delivery_events` appears only inside the lesson's own figure.

**Left to the written lesson.** That this work is unglamorous, and the foundation for all the rest; the three questions to answer about any body of information (what is it, where is it, where did it come from) and which tools answer them; the examples of an information asset (a customer database, a contract archive, an HR case file system, a data warehouse); that the register lists assets at the level a leader would recognize, and is a governance tool; the inventory of information and other associated assets that ISO/IEC 27001:2022 expects (Annex A control 5.9); the register's other rows (description, record class and retention, shared with), the two cloud regions, and why the criticality is high, which is on screen only; the privacy team's version of the inventory for records of processing; that an inventory built once in a spreadsheet is out of date within months, and the other two update events (architecture review and vendor onboarding); that a catalog also tells an analyst what is in a dataset and who to ask; the examples of glossary terms (a shipment, a delivery exception, an active customer), related terms, and that the glossary is where decisions like the one in lesson 2 are published; the wording of the on-time delivery definition (on or before the committed date in the customer's local time zone, excluding customer-requested delays); the table and column by name, the hourly refresh and the quality score in the catalog entry; "not with an attempt to describe everything"; customer and summary under descriptive metadata, and rights and technical format under administrative; the parallel split into business, technical and operational metadata; that a hold can only be targeted if items carry a custodian and a date; the three practical questions lineage answers (where did the number go wrong, which reports and models break, which downstream copies hold a customer's data); how lineage is captured (automatically from pipeline code, query logs and integration tools, or by hand for critical flows) and that most programs combine the two; what automated scanning does (indexes content, finds duplicates, flags age and last access, detects sensitive patterns), and the privacy course's scanning for personal data; information architecture; the examples of taxonomy terms (functions, activities and document types) and of a functional file plan (finance, then accounts payable, then supplier invoices); controlled vocabularies, and the master data in lesson 6; the two steps of "In practice" that the handoff leaves out (list its datasets and the repositories that hold copies; check the metadata on a sample); and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "A repository nobody has listed" with "Retention cannot be applied to it" beneath it, then "A table nobody can define" with "Quality cannot be measured on it", then "A chat workspace the IT team does not know exists" with "A legal hold cannot reach it". They clear for the title card: "Knowing what you hold".

**AiVA.**
Retention cannot be applied to a repository nobody has listed.

Quality cannot be measured on a table nobody can define.

A legal hold cannot reach a chat workspace that the IT team does not know exists.

You cannot manage what you cannot find.

## 2. Introduction (0:19)

**On screen.** Label "Lesson 3 of 7" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: a register and an inventory that stay current; the catalog, the glossary and metadata; lineage: tracing a figure; organizing unstructured information.

**AiVA.**
Welcome back. The last lesson covered data governance: decisions, owners and stewards. This one is about knowing what you hold.

You'll learn how to keep a register and an inventory current, how a catalog, a glossary and metadata work together, how lineage traces a figure, and how to organize unstructured information.

The full lesson is on this page. Think of this video as the map.

## 3. Beat one: the register and the inventory (0:46)

**On screen.** Title: "The register: one row per asset". A table with two columns, "Field" and "One row of the register". Its five rows appear one at a time as AiVA reads Big Venture's shipment records: Asset, Owner / steward, Systems and locations, Classification, Criticality. One line lands beneath as AiVA closes: "The register is part of the change process, not a yearly survey."

**AiVA.**
Start with the register and the inventory. An information asset is a body of information that is managed as a unit because it has value to the organization.

An information asset register lists those assets, one row per asset. It shows what exists, who owns it and how much it matters.

Here's one row from Big Venture, the company this course follows. The asset: shipment and delivery records. The owner: the VP of Operations, with an operations data steward.

The systems: the shipment platform database, the warehouse management system and the analytics warehouse. The classification: confidential, with personal data. The criticality: high.

A data inventory goes a level deeper: the datasets, tables and stores within each asset. Build one inventory with fields for each purpose, not separate lists for security, privacy and records that drift apart.

And tie updates to events that already happen, such as procurement and system retirement. The register should be part of the change process, not a yearly survey.

## 4. Beat two: the catalog and the business glossary (1:54)

**On screen.** Two panels. "Data catalog" on the left, under "A searchable index", fills as AiVA describes it: built by scanning systems, enriched by people, and what an analyst can find out. "Business glossary" on the right, under "Agreed meaning", fills with what it holds and what each term has. Big Venture's example adds a line to each panel: the term on-time delivery, and the column that implements it. One line lands beneath: start with the critical data elements.

**AiVA.**
Next, the catalog and the business glossary. A data catalog is a searchable index of the organization's data assets.

It's built largely by scanning systems for their technical metadata, then enriched by people with descriptions, ratings and ownership. It's where an analyst finds out whether a dataset exists, and whether it can be trusted.

A business glossary holds the agreed meaning of business terms, independent of any system. Each term has a definition, an owner, a steward, and the physical fields that carry it.

At Big Venture, the glossary term on-time delivery has a definition and an owner, the VP of Operations. The catalog entry shows the column that implements that term, with a named steward.

Both are only as good as their curation. Start with the critical data elements the business argues about and relies on most.

## 5. Beat three: metadata (2:51)

**On screen.** Title: "Metadata: data about data". Three columns, each appearing as AiVA names it, with the lesson's question and examples: Descriptive, "What is it about?"; Structural, "How is it put together?"; Administrative, "How is it managed?". A box lands beneath as AiVA says which matters most: a retention rule can only be applied automatically if every item carries a record class.

**AiVA.**
Now metadata. Metadata is data about data. It's what lets people and systems find information, understand it, trust it and apply rules to it.

Records and library practice divides it into three types. Descriptive: what is it about? Title, subject, author, keywords. It's used to find and identify information.

Structural: how is it put together? The pages of a file, the tables and keys in a schema, the attachments to an email.

Administrative: how is it managed? Owner, classification, record class, retention, and creation and change dates.

Administrative metadata matters most for this course. A retention rule can only be applied automatically if every item carries a record class.

And the cheapest moment to apply metadata is at capture, ideally by default from the repository or template, not by asking users to fill in forms.

## 6. Beat four: data lineage (3:47)

**On screen.** The lesson's own figure: the lineage of the on-time delivery figure, from two sources through the raw layer and the curated table to three consumers. It appears as AiVA says what lineage traces. Four short notes appear beside it as AiVA reaches them: back from any consumer, forward from any source, the pipeline update that changed the figure, and the rule restored.

**AiVA.**
Next, data lineage. Lineage traces where data comes from, what happens to it on the way, and where it ends up.

Here is the lineage of Big Venture's on-time delivery figure. Two sources, the shipment platform and the warehouse management system, feed a raw layer in the analytics warehouse.

A curated table joins them, and that's where the glossary rule for on-time delivery is applied. Three consumers read from it: the board report, a service dashboard and a prediction model.

Trace back from any consumer to find the source. Trace forward from any source to find what breaks.

One month, the board report showed on-time delivery jumping. Lineage traced the change to a pipeline update that had started excluding shipments with missing timestamps.

The steward restored the glossary rule, and the figure was restated with a note to the board. Without lineage, a wrong figure on the board report means days of reverse engineering.

## 7. Beat five: unstructured information, found and organized (4:51)

**On screen.** Title: "Unstructured information: found, then organized". Four cards in two columns, each appearing as AiVA names it: Discovery, What the scans answer, Taxonomy, Functional file plan. One line lands beneath as AiVA closes: every node maps to a record class, so users make one choice instead of two.

**AiVA.**
Last, unstructured information. Structured databases are the easy part. Most of an organization's information sits in documents, email, chat, recordings and file shares, where no schema says what is inside.

Discovery here combines interviews with owners and automated scanning. For information management, the scans answer how much is ROT, which repositories are orphaned, and which hold records that belong in a governed system.

Then people need to find it every day. A taxonomy is a controlled, usually hierarchical set of terms, used to classify content consistently.

A functional file plan is a records taxonomy organized by what the organization does, not by department, so it survives reorganizations.

Keep taxonomies shallow, and tied to retention. If every node in the file plan maps to a record class, classifying a document also sets its retention. Users make one choice instead of two.

## 8. Recap (5:49)

**On screen.** "Three things to take with you", then three short lines, each with a few words beneath: "One inventory, kept current" · "Glossary, catalog, lineage" · "Administrative metadata, at capture".

**AiVA.**
Three things to take with you.

You cannot manage what you cannot find. Keep one inventory, and update it as part of the change process.

The glossary holds the agreed meaning. The catalog indexes the data that carries it. And lineage connects the glossary to the systems.

And administrative metadata, applied at capture, is what lets a retention rule be applied automatically.

## 9. Handoff (6:15)

**On screen.** Three steps for the page beneath the player: work through the lesson; register one information asset end to end; take the knowledge check. Final card: "Next lesson: Classification and handling".

**AiVA.**
Now it's your turn. Work through the lesson below, then register one information asset end to end. Fill in its register row, define three critical terms, and trace lineage for one figure a leader relies on.

Then take the knowledge check. The next lesson is Classification and handling. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| Retention cannot be applied to a repository nobody has listed; quality cannot be measured on a table nobody can define; a legal hold cannot reach a chat workspace that IT does not know exists (said as "the IT team") | Section 1, first paragraph |
| You cannot manage what you cannot find | Section 1, the heading |
| The last lesson covered "Data governance: decisions, owners and stewards"; this lesson's title | The course outline (`course.json`) |
| What the lesson covers: a register and an inventory that stay current; how a catalog, a glossary and metadata work together; lineage, to trace a figure; organizing unstructured information | The lesson's objectives (`knowing.json`) |
| The definition of an information asset, word for word (its examples are left to the lesson) | Section 1, "Definition" |
| An information asset register lists information assets, **one** row per asset; it shows what exists, who owns it and how much it matters | Section 2, first paragraph |
| Big Venture's row. Asset: shipment and delivery records. Owner / steward: VP of Operations / operations data steward. Systems and locations: shipment platform database, warehouse management system, analytics warehouse. Classification: confidential; contains personal data. Criticality: high | Section 2, the table |
| A data inventory goes a level deeper, listing the datasets, tables and stores within each asset; build one inventory with fields for each purpose rather than separate lists for security, privacy and records that drift apart | Section 2, the paragraph after the table; knowledge check, question 1 |
| Tie updates to events that already happen (procurement, system retirement); the register should be part of the change process, not a yearly survey | Section 2, "Watch out"; knowledge check, question 1 |
| A data catalog is a searchable index of the organization's data assets, built largely by scanning systems for their technical metadata and enriched by people with descriptions, ratings and ownership; it is where an analyst finds out whether a dataset exists and whether it can be trusted | Section 3, first paragraph |
| A business glossary holds the agreed meaning of business terms, independent of any system; each term has a definition, an owner, a steward and the physical fields that carry it | Section 3, second paragraph |
| The glossary term on-time delivery has a definition and an owner, the VP of Operations; the catalog entry shows the column that implements the term, with a steward named | Section 3, the "Glossary term" and "Catalog entry" tiles. The tiles do not name Big Venture; the owner and the table are Big Venture's (section 2, the table; section 5, the figure and "Example") |
| Catalogs and glossaries are only as good as their curation; start with the critical data elements the business argues about and relies on most | Section 3, last paragraph |
| Metadata is data about data; it is what lets people and systems find information, understand it, trust it and apply rules to it; records and library practice divides it into **three** types | Section 4, first paragraph |
| Descriptive, "What is it about?": title, subject, author, keywords; used to find and identify information. Structural, "How is it put together?": the pages of a file, the tables and keys in a schema, attachments to an email. Administrative, "How is it managed?": owner, classification, record class, retention, creation and change dates | Section 4, the three tiles |
| Administrative metadata matters most for this course; a retention rule can only be applied automatically if every item carries a record class | Section 4, last paragraph; knowledge check, question 3 |
| The cheapest moment to apply metadata is at capture, ideally by default from the repository or template rather than by asking users to fill in forms | Section 4, last paragraph |
| Lineage traces where data comes from, what happens to it on the way and where it ends up | Section 5, first paragraph |
| **Two** sources (the shipment platform and the warehouse system) feed a raw layer in the warehouse; a curated, joined table is where the glossary rule for on-time delivery is applied; **three** consumers: the board report, a service dashboard and a prediction model | Section 5, the figure. "The warehouse management system" and "the analytics warehouse" are the names in section 2's table and section 3's catalog entry; the figure's own labels are "Warehouse system" and "Warehouse" |
| Trace back from any consumer to find the source; trace forward from any source to find what breaks | Section 5, the figure's note |
| Big Venture's board report showed on-time delivery jumping in **one** month; lineage traced the change to a pipeline update that had started excluding shipments with missing timestamps; the steward restored the glossary rule, and the figure was restated with a note to the board | Section 5, "Example"; knowledge check, question 2 |
| Without lineage, a wrong figure on the board report means days of reverse engineering | Section 5, the figure's caption |
| Structured databases are the easy part; most of an organization's information sits in documents, email, chat, recordings and file shares, where no schema says what is inside | Section 6, first paragraph |
| Discovery combines interviews with owners and automated scanning; for information management the scans answer how much is ROT, which repositories are orphaned, and which hold records that belong in a governed system | Section 6, first paragraph |
| People need to find it every day | Section 6, second paragraph |
| Taxonomy: a controlled, usually hierarchical set of terms, used to classify content consistently | Section 6, the list, "Taxonomy" |
| Functional file plan: a records taxonomy organized by what the organization does, not by department, so it survives reorganizations | Section 6, the list, "Functional file plan"; knowledge check, question 5 |
| Keep taxonomies shallow and tied to retention; if every node in the file plan maps to a record class, classifying a document also sets its retention, and users make **one** choice instead of **two** | Section 6, last paragraph; knowledge check, question 5 |
| Recap: the glossary holds the agreed meaning, the catalog indexes the data that carries it; lineage connects the glossary to the systems | Knowledge check, question 4; section 5, the figure's caption |
| "Register one information asset end to end": fill in the register row; define **three** critical terms; trace lineage for one figure a leader relies on | Section 7, "In practice", steps 1, 3 and 4 |
| Next lesson: "Classification and handling" | The course outline (`course.json`) |

No standard or law is named aloud. No dates are said. The only period said is the one month in which Big Venture's on-time delivery figure jumped.
