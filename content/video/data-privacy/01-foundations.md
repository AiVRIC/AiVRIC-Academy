# Video script: Data security foundations

**Script, for approval.** Data Security and Privacy Fundamentals, lesson 1 of 6, the first video of the course. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `01-foundations.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/data-privacy/foundations.html` |
| Target length | 6½ to 6¾ minutes |
| Spoken words | about 950 |
| Chapters | Security and privacy · Confidentiality, integrity, availability · The data lifecycle · What makes data personal · How data is lost |
| Bridge | None. This course names no product |

**Pronunciation.** AiVA: "AY-vuh", AiVRIC: "AY-vrick" and GDPR: "G D P R" (all set in `_course.json`). AI and API are left as written; the voice reads them as letters. Big Venture Incorporated, pseudonymized and anonymized are read as written. The scenes file adds no `say` entries. Numbers are written as words: two questions, six stages, all four patterns, forty-five minutes; on screen they are digits ("45 minutes: 6 stages"), except inside the lesson's own figure, which reads "One dataset, six stages". Not said: NIST and SP 800-88 (only in the lesson's table, which the video does not show), CCPA, HIPAA, the EU, MFA (AiVA says "a second factor" and "multi-factor authentication"; "MFA" is not on screen either) and IP addresses.

**Left to the written lesson.** Big Venture is introduced in the last beat, where its near miss is told, not in section 1: its size (about 600 people), its platform's recipient names, addresses and phone numbers, its staff in the United States and the EU and its customers in California, Germany and the UK, which put it under several of the laws in lesson 2, are left to the page. Also left out: the two tiles' "measured by" lines beyond what the panels show; the two further properties, authenticity and non-repudiation; the section 2 "Watch out" about Big Venture's analysts using recipients' phone numbers for marketing calls (the same point is made by the cold open and the first beat); the table of risks and typical controls at each lifecycle stage, including sanitization to NIST SP 800-88; IP addresses as personal data "in many contexts"; the US terms "personal information" and "protected health information", and California's "sensitive personal information"; the full GDPR list of special categories (the video says "such as health, biometric or genetic data", the key term's words); released datasets re-identified by matching them with public records; stolen session tokens, search clusters, a dataset copied to a personal account and deliberate theft by a departing employee; AI features that ingest more data than their purpose needs, and the pointer that lesson 6 covers the AI exposure with vendors; the debugging purpose of Big Venture's test restore; the five steps of "In practice", which the handoff only summarizes; and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "Encrypted databases. Multi-factor logins." with "The security controls hold" beneath it, then "Then a use nobody was told about" with "Customer data, used for a new purpose", then "Nothing stolen. Privacy still failed." They clear for the title card: "Data security foundations".

**AiVA.**
Every database you run is encrypted. Every login needs a second factor.

Then customer data gets used for a purpose nobody was told about.

Nothing was stolen. And privacy has still failed.

If that sounds strange, this lesson is for you.

## 2. Introduction (0:19)

**On screen.** AiVA's portrait and name, with the label "AI presenter". Then three things the lesson covers, one line each, as AiVA names them, and a line saying the full lesson is on this page.

**AiVA.**
I'm AiVA, AiVRIC's AI guide, and I'll be your trainer for Data Security and Privacy Fundamentals.

In this lesson you'll learn how data security and privacy differ, what makes data personal, and how data actually gets lost.

The full lesson is on this page, with an exercise and a knowledge check. Think of this video as the map.

## 3. Beat one: security and privacy, two questions about the same data (0:43)

**On screen.** Two panels. "Data security" appears on the left as AiVA asks its question, under "Is it protected?"; "Privacy" on the right, under "Should we have it at all?". Each fills with what it asks and what it protects, then with the way it fails on its own: a stolen password, a use nobody was told about. The lesson's definition of data protection lands beneath in one line.

**AiVA.**
Start with two questions about the same data. Security asks whether data is protected from people and events that shouldn't touch it.

Privacy asks whether you should be collecting, using, sharing and keeping that data at all. And whether the people it describes know, and can have a say.

Data security protects data of every kind, personal or not: trade secrets, source code, customer records. Privacy protects people, through the data that describes them.

The two fail independently. Strong encryption won't stop a use nobody was told about. And a careful privacy notice won't stop a stolen password.

Here's the definition to keep. Data protection is the combined discipline: securing data and governing its use, so that the organization meets its legal, contractual and ethical obligations to the people the data describes.

A working program needs both answers, for every important dataset.

## 4. Beat two: confidentiality, integrity and availability, applied to data (1:42)

**On screen.** Three empty columns. As each property is named, its column fills with the lesson's question and a few words: Confidentiality (Who can see it?), Integrity (Can we trust it?), Availability (Is it there when needed?). Beneath, a "Watch out" box: programs often over-invest in confidentiality, and integrity failures are quieter and can be worse.

**AiVA.**
Next, confidentiality, integrity and availability, applied to data. Each one has to hold wherever the data goes: copies, exports, backups and vendors' systems.

Confidentiality: who can see it? Only authorized people and systems can read the data, in every copy.

Integrity: can we trust it? The data is accurate and complete, and changes only through authorized processes that leave a record.

Availability: is it there when needed? Authorized users can reach it, and it can be restored after loss.

Programs often over-invest in confidentiality. Integrity failures are quieter, and can be worse. An attacker who changes delivery addresses doesn't need to steal anything.

And ransomware is above all an availability attack. Modern groups also steal the data first, and threaten to publish it.

Don't stop at confidentiality. All three have to hold, in every copy.

## 5. Beat three: the data lifecycle (2:39)

**On screen.** The lesson's own figure: one dataset, six stages in a row (Collect, Store, Use, Share, Archive, Destroy), the question each stage raises beneath it, and a dashed line beneath all six: copies, backups and vendors inherit the same obligations. Four short notes appear beside it as AiVA walks the stages and reaches the dashed line.

**AiVA.**
Next, the data lifecycle. Mapping a dataset through its lifecycle shows where controls are needed, and where obligations fall.

Most frameworks use some version of the same six stages: collect, store, use, share, archive and destroy.

Each stage raises its own question. At collection: is there a lawful basis, a notice, and nothing more than you need? In storage: is it encrypted, with access limited?

In use: is it only for the stated purpose? When it's shared: is it under contract, and safe in transit?

In the archive: is it kept no longer than the schedule? And at destruction: is it gone from every copy, with proof?

Now the dashed line, the one most often forgotten. Copies, backups and vendors inherit the same obligations. Destruction is the most common gap.

Every copy carries the obligations of the original.

## 6. Beat four: what makes data personal (3:37)

**On screen.** A grid of six cards. Three fill as AiVA names the kinds of personal data: Direct identifiers, Indirect identifiers, and Special categories in a second colour. Then Pseudonymized, in a third colour, and Anonymized, in a fourth. The sixth card, in red, is the trap: removing names is not anonymization.

**AiVA.**
Now, what makes data personal. Privacy law turns on one question: does this data relate to an identified or identifiable person?

The GDPR's definition is deliberately wide. A name counts. So does a device identifier, a delivery address, or a postcode, birth date and job title that point to one person.

Direct identifiers name a person on their own, like an email address. Indirect identifiers do it in combination. Special categories, such as health, biometric or genetic data, get stricter rules.

The most misunderstood distinction is between pseudonymous and anonymous data. Pseudonymized data has identifiers replaced, but someone holding the key or other information can link it back. Under the GDPR, it's still personal data.

Anonymized data can't reasonably be linked back to anyone, by any party. Only then does it fall outside the law. True anonymization is hard.

A shipment table without names, but with full delivery addresses and dates, identifies most recipients to anyone with a map. Removing names is not anonymization.

## 7. Beat five: how data is actually lost (4:47)

**On screen.** A hub: "The same few patterns" at the centre, and the lesson's four loss patterns around it, each arriving as AiVA names it: Stolen credentials, Misconfiguration, Insiders and human error, Third parties and extortion. Beneath, chips appear for the newer exposure ("Unapproved generative AI") and for Big Venture's near miss (production copy in test, no multi-factor authentication, contractor with broad access), then clear for one line: "Nothing stolen. Every pattern one step away." Every sentence said while the chips and that line are on screen is short enough for a one-line caption, so the captions stay clear of them.

**AiVA.**
Last, how data is actually lost. Year after year, breach studies and regulators' case files point to the same few patterns.

Stolen and abused credentials. Phishing, password reuse and leaked API keys let attackers log in rather than break in. Phishing-resistant authentication and short-lived credentials do most of the work here.

Misconfiguration. Storage buckets, databases and backups left reachable from the internet. No exploit needed, only someone looking.

Insiders and human error. Mostly mistakes, like a spreadsheet emailed to the wrong person. Third parties and extortion: breaches at your vendors, and ransomware groups that steal data before they encrypt.

A newer exposure runs through all four. Staff paste personal or confidential data into generative AI tools. Tools your organization hasn't approved.

Big Venture Incorporated is this course's fictional company. It makes freight software. Its near miss: a production database copy in a test environment. That environment had no multi-factor authentication. And a contractor account had broad access.

Nothing was stolen, but every pattern was one step away. Know which one dominates your environment. That tells you which controls to fund first.

## 8. Recap (6:02)

**On screen.** "Three things to take with you", then three short lines: "Two questions, and you need both" · "Every copy carries the obligations" · "Removing names is not anonymization".

**AiVA.**
Three things to take with you.

Security and privacy ask different questions, and fail independently. You need both answers for every important dataset.

Every copy carries the obligations of the original, from collection to destruction.

And removing names is not anonymization. Pseudonymized data is still personal data.

## 9. Handoff (6:22)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise, the knowledge check. Final card: "Next lesson: Privacy regulations and principles".

**AiVA.**
Now it's your turn. Work through the lesson below, then map one dataset. Set aside forty-five minutes for the dataset whose loss would hurt most.

Then take the knowledge check. The next lesson is Privacy regulations and principles. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| A company can encrypt every database and enforce multi-factor authentication, and still break privacy law by using customer data for a purpose nobody was told about; when that happens, privacy is what has failed | Section 1, second paragraph; knowledge check, question 1 (`foundations.json`) |
| Two questions about the same data: security asks whether data is protected from people and events that should not touch it; privacy asks whether the organization should be collecting, using, sharing and keeping that data at all, and whether the people it describes know and can have a say | Section 1, heading and first paragraph |
| Data security protects data of every kind, personal or not: trade secrets, source code, customer records; it is measured by whether confidentiality, integrity and availability hold. Privacy protects people, through the data that describes them | Section 1, the two tiles |
| The two fail independently; a careful privacy notice does not stop the data being lost to a stolen password; a working program needs both answers for every important dataset | Section 1, second paragraph |
| The definition of data protection, word for word | Section 1, "Definition" |
| Applied to data, each objective has to hold wherever the data goes, including copies, exports, backups and the systems of vendors | Section 2, first paragraph |
| Confidentiality "Who can see it?", integrity "Can we trust it?", availability "Is it there when needed?", with what each means, in the lesson's words | Section 2, the three-part panel |
| Programs often over-invest in confidentiality; integrity failures are quieter and can be worse; an attacker who changes delivery addresses does not need to steal anything | Section 2, the paragraph after the panel; knowledge check, question 2 |
| Ransomware is above all an availability attack; modern groups steal data before encrypting it and threaten to publish it | Section 2, the paragraph after the panel |
| Mapping a dataset through its lifecycle shows where controls are needed and where obligations fall; most frameworks use some version of the same **six** stages: collect, store, use, share, archive and destroy | Section 3, first paragraph; key term "Data lifecycle" |
| The question at each stage: lawful basis, notice, minimal; encrypted, access limited; only for the stated purpose; under contract, in transit safe; kept no longer than the schedule; gone from every copy, with proof | Section 3, the figure |
| The dashed line is the one most often forgotten: copies, backups and vendors inherit the same obligations; every copy carries the obligations of the original | Section 3, the figure and its caption |
| Destruction is the most common gap | Section 6, "In practice", step 4; knowledge check, question 4 |
| Privacy law turns on one question: does this data relate to an identified or identifiable person? The GDPR's definition of personal data is deliberately wide: a name, a device identifier, a delivery address, a combination of postcode, birth date and job title that points to one person | Section 4, first paragraph |
| Direct identifiers name a person on their own (name, email address, government ID number); indirect identifiers identify in combination (postcode, date of birth, employer) | Section 4, the list |
| Special categories, such as health, biometric or genetic data, get stricter rules under the GDPR | Section 4, the list; key term "Special category data" |
| The most misunderstood distinction is between pseudonymous and anonymous data; pseudonymized data has identifiers replaced, but someone holding the key or other information can link it back, and under the GDPR it is still personal data | Section 4, the paragraph after the list; knowledge check, question 3 |
| Anonymized data cannot reasonably be linked back to anyone by any party, and only then falls outside the law; true anonymization is hard | Section 4, the paragraph after the list |
| A shipment table without names but with full delivery addresses and delivery dates identifies most recipients to anyone with a map; removing names is not anonymization | Section 4, "Watch out" |
| Year after year, industry breach studies and regulators' published case files point to the same few patterns; knowing which ones dominate your environment tells you which controls to fund first | Section 5, first paragraph |
| The **four** patterns: stolen and abused credentials (phishing, password reuse, leaked API keys; attackers log in rather than break in; phishing-resistant authentication and short-lived credentials do most of the work); misconfiguration (storage buckets, databases and backups reachable from the internet; no exploit, only someone looking); insiders and human error (mostly mistakes, a spreadsheet emailed to the wrong person); third parties and extortion (breaches at vendors who hold your data, ransomware groups that steal data before encrypting) | Section 5, the four tiles; knowledge check, question 5 |
| A newer exposure runs through all four: staff pasting personal or confidential data into generative AI tools the organization has not approved | Section 5, the paragraph after the tiles |
| Big Venture Incorporated, a fictional freight-software company the course follows | Section 1, the Big Venture paragraph |
| Big Venture's near miss: a copy of the production shipment database restored into a test environment that had no multi-factor authentication and a contractor account with broad access; nothing was stolen, but every one of the patterns was one step away | Section 5, "Example" |
| "Map one dataset": **forty-five** minutes; pick the dataset whose loss would hurt the organization or its customers most | Section 6, "In practice" |
| Next lesson: "Privacy regulations and principles" | The course outline (`course.json`) |

The only standard or law named aloud is the GDPR. No dates are said.
