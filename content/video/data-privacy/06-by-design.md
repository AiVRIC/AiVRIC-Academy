# Video script: Privacy by design and third-party risk

**Script, for approval.** Data Security and Privacy Fundamentals, lesson 6 of 6, the last lesson of the course. Follows `content/video/aiva-trainer-guide.md` and the finished models (`ai-governance/03-organizing.md`, and `ai-governance/07-operating.md` and `devsecops/06-maturity.md` for how a course closes; `grc-buyer/06-trust.md` for naming the next course after the certificate). What is on screen, and when, is in `06-by-design.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/data-privacy/by-design.html` |
| Target length | about 6½ minutes |
| Spoken words | about 945 |
| Chapters | By design and by default · Privacy threat modeling · Processor contracts · International transfers · Vendors and AI services |
| Bridge | None. This course names no product |

**Pronunciation.** GDPR: "G D P R", LINDDUN: "lin-dun", HIPAA: "hippa", EU: "E U", US: "U S" and ISO/IEC 27701: "ISO twenty-seven seven oh one" (all set in `_course.json`). DPA, DPIA and AI are left as written; the voice reads them as letters. Schrems: "shrems", and PIMS: "pims" (both added in `06-by-design.scenes.json`). Big Venture: read as written. Numbers and dates are written as words (Article twenty-five, Article twenty-eight, July twenty twenty-three, twenty twenty-five, twenty twenty, thirty days, seven threat types, lessons three and five, six lessons, eighty percent); on screen they are digits. Not said: ISO 31700-1:2023, Article 32, Article 49 and the 2021 form of the standard contractual clauses (the last two on screen only), ISO/IEC 42001 and the NIST AI Risk Management Framework.

**Left to the written lesson.** Ann Cavoukian, her seven foundational principles (the 1990s, 2009) and ISO 31700-1:2023; "taking account of the state of the art, cost, and the risks to people" in the by-design definition, and the four dimensions of by default (amount, extent, period, accessibility); five of the seven design strategies (Separate, Aggregate, Hide, Inform and control, Demonstrate), the table's design questions, and the release checklist as a gate (on screen only); the word "unintervenability" (the script and the screen say "unawareness", as the key-terms definition does) and the whistleblowing example of non-repudiation; "sufficient guarantees", Article 32 by number, helping the controller with rights requests, breach duties and DPIAs, and providing information and allowing audits; other US state laws' processor contracts; supplementary measures beside the transfer impact assessment, the UK's own regime, China and India, and the US Department of Justice rule on bulk sensitive personal data; the fourth AI question (automated decisions, DPIAs and California's ADMT rules), the inventory of AI systems, ISO/IEC 42001 and the NIST AI Risk Management Framework; the ninety minutes, product lead and vendor owner of the exercise; and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines arrive as AiVA names each: "A date of birth nobody needs", "Full request bodies, logged", and "Raw identifiers, kept forever". They clear for the title card: "Privacy by design and third-party risk".

**AiVA.**
A form asks for a date of birth nobody needs. A log records full request bodies. An analytics pipeline keeps raw identifiers forever.

Each was a choice someone made, without noticing it was a privacy decision.

This lesson is about making those decisions on purpose, and holding third parties to them.

## 2. Introduction (0:22)

**On screen.** Label "Lesson 6 of 6" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: build privacy in, by design and by default; find privacy threats with LINDDUN; put processor contracts in place; manage transfers and vendors, AI services included.

**AiVA.**
Welcome back to the last lesson of Data Security and Privacy Fundamentals.

You'll turn privacy by design into requirements, find privacy threats with LINDDUN, put processor contracts in place, and manage transfers and vendors, AI services included.

The full lesson is on this page. This video is the map.

## 3. Beat one: by design and by default (0:43)

**On screen.** Title: "Privacy built in, and private by default". Six cards, three by two, each arriving as AiVA reaches it: By design and By default, in the lesson's words; Big Venture's tracking page; two of the lesson's design strategies, Minimize and Expire, with their example requirements; and the gates you already have (requirements template, architecture review, release checklist). One line lands beneath: start from the most private setting.

**AiVA.**
First, privacy by design. Most privacy failures are designed in. Privacy by design moves those decisions to the start, when they're cheap to change.

Article twenty-five of the GDPR turned it into law. By design: build in measures, such as pseudonymization and minimization, that put the data protection principles into effect.

By default: process only the data each purpose needs, and don't make personal data public.

Big Venture's tracking page once showed the full delivery address to anyone with the link. Now it shows the town and delivery window, and the full address only to the logged-in recipient.

Principles become real as requirements a reviewer can test. Minimize: collect an age range, not a date of birth. Expire: delete raw location thirty days after delivery.

Put these questions into gates you already have, like the architecture review. A privacy review outside the delivery process gets skipped when deadlines tighten.

Make the most private setting the starting point.

## 4. Beat two: privacy threat modeling (1:50)

**On screen.** Title: "Harm from a system working as designed". Six cards, three by two, one for each LINDDUN threat type as AiVA names it (linking and identifying share a card): Linking and identifying, Non-repudiation, Detecting, Data disclosure, Unawareness, Non-compliance, each with a few of the lesson's words. One line lands beneath: look for harm in the design itself.

**AiVA.**
Next, privacy threat modeling. It asks how a system could harm people while working exactly as designed, not only how an attacker could break it.

LINDDUN is the most widely used method. It walks a data flow diagram through seven threat types.

Linking separate data about a person to learn more, and identifying someone from data meant to be anonymous or pseudonymous.

Non-repudiation, when people can't deny an action and deniability matters. And detecting that someone used a service, from side effects alone.

Data disclosure beyond what the purpose needs. Unawareness, when people don't know or can't intervene. And non-compliance with law, policy or your own promises.

Run it alongside the DPIA from lesson five. The DPIA asks whether processing is justified; the threat model finds the design flaws.

Look for harm in the design itself, not only in attacks.

## 5. Beat three: processors and their contracts (2:48)

**On screen.** Title: "Duties that flow down the chain". The lesson's own figure: controller, processor and sub-processor, with instructions and contract terms flowing right and breach notices and evidence flowing back. Four notes arrive beside it as AiVA names each: documented instructions only; sub-processors only with authorization, under the same terms; delete or return at the end; and the US versions, California's service provider terms and HIPAA's business associate agreement.

**AiVA.**
Now the third parties. A controller stays accountable for personal data it hands to a processor.

Under Article twenty-eight of the GDPR, the relationship must be governed by a contract, usually called a data processing agreement, or DPA.

The processor acts only on documented instructions, binds its staff to confidentiality, and applies the required security.

It uses sub-processors only with the controller's authorization, under the same terms. And at the end, it deletes or returns all the personal data.

US laws have their own versions. California requires specific terms with service providers, and HIPAA requires a business associate agreement before a vendor handles protected health information.

Each link in the chain carries the same duties. A gap anywhere is the controller's problem.

## 6. Beat four: international transfers (3:41)

**On screen.** Title: "Protection that travels with the data". Four cards, two by two, as AiVA names each mechanism: Adequacy decisions (certain countries found adequate; for the US, the Data Privacy Framework of July 2023, for self-certified organizations), Standard contractual clauses (the 2021 clauses, with a transfer impact assessment since Schrems II in 2020), Binding corporate rules, and Derogations (narrow Article 49 exceptions). One line lands beneath: whichever route you take, the protection travels with the data.

**AiVA.**
Next, international transfers. The GDPR restricts transfers outside the European Economic Area unless one of a set of mechanisms applies.

Adequacy decisions: the European Commission has found certain countries' protection adequate. For the US, the Data Privacy Framework, adopted in July twenty twenty-three, covers only organizations that self-certify to it.

The EU General Court rejected a challenge to it in twenty twenty-five. Further appeals are possible, so keep a fallback ready.

Standard contractual clauses are signed between exporter and importer. Since the Schrems Two judgment in twenty twenty, they must be backed by a transfer impact assessment.

Binding corporate rules cover transfers within a group: strong, but slow to obtain. Derogations are narrow exceptions, not a basis for routine flows.

Whichever route you take, the protection has to travel with the data.

## 7. Beat five: vendors, including AI services (4:38)

**On screen.** Title: "Every vendor, across its whole life". Two panels. "Across the vendor's life" fills on the left with four stages as AiVA names them: before contract, at contract, during the relationship, at exit. "AI services" fills on the right with three of the lesson's extra questions: prompts and files used for training, how long inputs are kept and where they are processed, which classification levels may be sent. One line lands beneath: settle the data question first.

**AiVA.**
Last, vendors, including AI services. Third-party privacy risk is managed across the vendor's whole life, not only at signing.

Before contract, assess its security, the data it will get, where it's processed, and its sub-processors. At contract, put the DPA and transfer terms in place.

During the relationship, review sub-processor changes and reassess on a cycle set by its risk. At exit, get written confirmation the data was deleted or returned.

AI services need extra questions, because what they receive can be retained, used for training, or exposed through outputs.

Are prompts and files used for training, and can that be switched off by contract? How long are inputs kept, and where are they processed? Which classification levels may be sent?

Settle those data questions first. They decide whether personal data may go to the service at all.

## 8. Recap (5:36)

**On screen.** "Three things to take with you", then three short lines: "Build privacy in from the start" · "Model privacy threats, not just attacks" · "Hold every third party to account", each with a short line beneath.

**AiVA.**
Three things to take with you.

Build privacy in from the start, as testable requirements, with the most private setting as the default.

Model privacy threats, not just attacks. A system working as designed can still harm people.

And hold every third party to the same duties, from the contract to the transfer to the AI questions.

## 9. Handoff (6:00)

**On screen.** Three steps for the page below the player: the lesson, the "In practice" exercise (review one feature and one vendor), and the knowledge check, which leads to the certificate. Final card: "Course complete · Next course: Building a Privacy Program: ISO/IEC 27701 and the PIMS".

**AiVA.**
Now it's your turn. Work through the lesson below, then review one feature and one vendor. Check the fields and defaults, the vendor's DPA and transfers, and the AI answers.

Then take the knowledge check. Complete all six lessons, score eighty percent across the knowledge checks, and sign in to claim your certificate.

After your certificate, the next Foundations course is Building a Privacy Program: ISO/IEC 27701 and the PIMS.

This course began with two questions: is the data protected, and should it be collected, used and kept at all? Keep asking both.

Thank you for learning with me.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| A form that asks for a date of birth nobody needs, a log that records full request bodies, an analytics pipeline that keeps raw identifiers forever; each was a choice someone made, usually without noticing it was a privacy decision (cold open) | Section 1, first paragraph |
| Most privacy failures are designed in; privacy by design moves those decisions to the start, when they are cheap to change | Section 1, first paragraph |
| Article twenty-five of the GDPR turned the idea into law | Section 1, second paragraph; knowledge check 1, its explanation (`by-design.json`) |
| By design: build in measures, such as pseudonymization and minimization, that put the data protection principles into effect | Section 1, "By design" tile |
| By default: process only the data needed for each purpose; personal data should not be made public by default | Section 1, "By default" tile; section 8, "Privacy by default" |
| Big Venture's recipient tracking page: the full delivery address to anyone with the tracking link; now the town and delivery window, and the full address only to the logged-in recipient | Section 1, "Example" |
| Principles become real as requirements an engineer can build and a reviewer can test | Section 2, first paragraph |
| Minimize: collect age range, not date of birth. Expire: raw location deleted thirty days after delivery | Section 2, the table (first and fifth rows) |
| Put the questions into gates that already exist (the product requirements template, the architecture review, the release checklist); a privacy review outside the delivery process gets skipped when deadlines tighten | Section 2, last paragraph |
| The most private setting should be the starting point | Knowledge check 1, its explanation; section 7, step 3 ("start at the most private option") |
| Security threat modeling asks how an attacker could break a system; privacy threat modeling also asks how the system, working exactly as designed, could harm the people in it | Section 3, first paragraph |
| LINDDUN is the most widely used method; it walks a data flow diagram through seven threat types | Section 3, first paragraph |
| Linking, identifying (from data meant to be anonymous or pseudonymous), non-repudiation (when deniability matters), detecting (that someone used a service, from side effects alone), data disclosure beyond what the purpose needs, unawareness (people do not know, or cannot do anything about it), non-compliance with law, policy or the organization's own promises | Section 3, the list; section 8, "LINDDUN"; knowledge check 2 groups linking and identifying |
| Run it alongside the DPIA from lesson five; the DPIA asks whether processing is justified; the threat model finds the design flaws | Section 3, last paragraph |
| A controller stays accountable for personal data it hands to a processor | Section 4, first paragraph; the figure ("stays accountable") |
| Under Article twenty-eight of the GDPR, the relationship must be governed by a contract, usually called a data processing agreement (DPA) | Section 4, first paragraph; section 8, "Data processing agreement" |
| Only on documented instructions; staff bound to confidentiality; the required security measures; sub-processors only with the controller's authorization, under the same terms; delete or return all personal data at the end of the service | Section 4, the checklist (first, second, third, fourth and sixth items); knowledge check 3 |
| California requires specific contract terms with service providers and contractors; HIPAA requires a business associate agreement before a vendor handles protected health information | Section 4, last paragraph; section 8, "Business associate agreement" |
| Instructions and contract terms flow right, breach notices and evidence flow back (on screen); each link in the chain carries the same duties, and a gap anywhere is the controller's problem | Section 4, the figure and its caption |
| The GDPR restricts transfers of personal data outside the European Economic Area unless one of a set of mechanisms applies, so that the protection travels with the data | Section 5, first paragraph |
| Adequacy decisions: the European Commission has found certain countries' protection adequate | Section 5, "Adequacy decisions" tile; section 8, "Adequacy decision" |
| The EU–US Data Privacy Framework, adopted in July twenty twenty-three, covers only organizations that self-certify to it; the EU General Court rejected a challenge to it in twenty twenty-five; further appeals are possible, so keep a fallback ready | Section 5, "Adequacy decisions" tile; knowledge check 4 |
| Standard contractual clauses, in their 2021 form (on screen), signed between exporter and importer; since the Schrems II judgment in twenty twenty, backed by a transfer impact assessment | Section 5, "Standard contractual clauses" tile; section 8, "Transfer impact assessment" |
| Binding corporate rules: transfers within a multinational group, strong but slow to obtain | Section 5, "Binding corporate rules" tile |
| Derogations: narrow exceptions (under Article 49, on screen), not a basis for routine flows | Section 5, "Derogations" tile; knowledge check 4, its explanation |
| Third-party privacy risk is managed across the vendor's whole life, not only at signing: before contract, at contract (the DPA and transfer terms), during the relationship (sub-processor changes, reassessment on a cycle set by the vendor's risk), at exit (written confirmation that data was deleted or returned) | Section 6, first paragraph |
| AI services need extra questions, because the data they receive can be retained, used for training or exposed through outputs | Section 6, second paragraph |
| Are prompts and files used for training, and can that be switched off by contract; how long are inputs kept, and where are they processed; which classification levels may be sent | Section 6, the list (first three questions; the third names lesson 3) |
| Settle the data question first; it decides whether personal data may go to the service at all | Knowledge check 5, its explanation |
| Review one feature and one vendor: the fields, the strategies, the defaults, the vendor's DPA and transfer mechanism, the AI questions | Section 7, the five steps |
| Certificate: all six lessons, eighty percent across the knowledge checks, sign in to claim | `course.json` (six lessons; `assessment.pass` is 80) and the certificate panel on the course page (`foundations/data-privacy/index.html`: "Complete all 6 lessons and score 80% across their 30 knowledge-check questions, then sign in to claim a certificate"), not the lesson |
| The next Foundations course is Building a Privacy Program: ISO/IEC 27701 and the PIMS | `content/catalog.json` (the Foundations course order: data-privacy, then privacy-program) and `content/foundations/privacy-program/course.json` (its title), not the lesson |
| The course began with two questions: is the data protected, and should it be collected, used and kept at all | Lesson 1 of the course (`foundations.html`, section 1, "Security and privacy: two questions about the same data") and the course's lede in `course.json`, not this lesson |
| Big Venture, named in beat one without an introduction, is the fictional freight-software company the course follows | Lesson 1 of the course (`foundations.html`, section 1), not this lesson |
