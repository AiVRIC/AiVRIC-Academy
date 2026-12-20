# Video script: Secure SDLC and threat modeling

**Script, for approval.** DevSecOps Fundamentals, lesson 2 of 6. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `02-secure-sdlc.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/devsecops/secure-sdlc.html` |
| Target length | 6½ to 6¾ minutes |
| Spoken words | about 945 |
| Chapters | The SSDF · Security requirements · Threat modeling · Finding threats with STRIDE · Features that use AI |
| Bridge | None. This course names no product |

**Pronunciation.** NIST: "Nist", SSDF: "S S D F", OWASP: "oh-wasp", STRIDE: "stride", DREAD: "dread" and DevSecOps: "dev-sec-ops" (all set in `_course.json`). URL: "U R L", spelled out, in the cold open and the lesson's abuse case; this one is in the `say` list of `02-secure-sdlc.scenes.json`. "AI", "API", "SDLC", "ASVS" and "LLM" are left as written; the voice reads them as letters. Big Venture: as written. Numbers and dates are written as words (an hour, four groups, twenty twenty-four, three levels, four questions, four kinds of element, five flows, the Top Ten, four entries); on screen they are digits: "2024", "Levels 1, 2 and 3", "1." to "4." before the questions, "Top 10". Not said: the identifiers SP 800-218 and SP 800-218A (AiVA says "the SSDF" and "a profile for generative AI"; "SP 800-218A" is on screen), the group codes PO, PS, PW and RV, and PW.7; the ASVS version, 5.0, and the edition of the OWASP list, 2025, are on screen only.

**Left to the written lesson.** The lesson has seven teaching sections and the video has room for five beats. Sections 3 and 4, the four questions and the data flow diagram, share one beat, because the diagram answers the first question and the lesson's figure shows it. Section 7, "When to threat model", closes the last beat: three of its six triggers are said, and the rest stay in the lesson (a new data store or one taking on sensitive data, a significant change to authentication, authorization or session handling, an incident or penetration test finding that shows the model was wrong). Also left to the lesson: US federal attestation and private buyers asking the same questions; the example practices in each SSDF group; what SP 800-218A covers (training data provenance and integrity, protecting model weights, testing models for unsafe behavior); what each ASVS level is for (on screen only as "Levels 1, 2 and 3"); encryption, request size and rate (on screen only), and the "no SQL injection" line; who sits at the whiteboard (developer, architect, security champion); the trust boundary between a service and its database; the mitigation for each STRIDE threat, and the tampering and denial of service examples, which are on screen but not said; PASTA, LINDDUN and attack trees; what the DREAD letters stand for; a model that takes actions as a second way a feature gains AI threats; constraining what the model can reach, checking the provider's data handling terms, encoding model output and where it goes (a page, a database, a shell), and least privilege; the other six entries of the OWASP list; keeping each model with the design documents; and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "The shipment ID, changed in the URL" with "One edit, by a customer" beneath it, then "Another company's shipment" with "Shown to the wrong customer", then "An hour of threat modeling" with "Before it was built, could have caught it". They clear for the title card: "Secure SDLC and threat modeling".

**AiVA.**
A customer changes one thing in the URL: the shipment ID.

The page loads. It shows another company's shipment.

An hour of threat modeling, before it was built, could have caught that.

This lesson shows you how.

## 2. Introduction (0:18)

**On screen.** Label "Lesson 2 of 6" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: the NIST SSDF's four practice groups; testable security requirements; data flow diagrams and STRIDE; threat models for features that use AI.

**AiVA.**
Welcome back. The last lesson covered what DevSecOps is, and where security work lands at each stage of delivery. This one is about building security into the design.

You'll learn the four practice groups of the NIST SSDF, and write testable security requirements. Then you'll draw a data flow diagram, find threats with STRIDE, and extend the model to features that use AI.

The full lesson is on this page. Think of this video as the map.

## 3. Beat one: the SSDF (0:51)

**On screen.** Title: "The SSDF: four practice groups". A centre card, "Secure SDLC", with "Across every phase of building software" beneath it, and four cards around it, each appearing as AiVA names the group, with the question it asks: Prepare the Organization, Protect the Software, Produce Well-Secured Software, Respond to Vulnerabilities. A chip lands beneath for the AI profile, "SP 800-218A · generative AI · 2024", and gives way to the line to remember: "A framework, not a checklist".

**AiVA.**
Start with the secure SDLC: the set of security practices an organization commits to across every phase of building software.

The reference everyone now uses is NIST's Secure Software Development Framework, the SSDF. It describes outcomes, not a fixed process, so it fits agile and DevOps teams.

Its practices sit in four groups. Prepare the Organization asks: are people, process and tooling ready? Protect the Software: can the code and releases be trusted?

Produce Well-Secured Software: is security designed, built and tested in? And Respond to Vulnerabilities: what happens when a flaw is found?

In twenty twenty-four, NIST added a profile for generative AI. If your teams train, fine-tune or embed models, start there.

And it's a framework, not a checklist to tick once. A claim of code review is only as good as the evidence that reviews happen on every change.

## 4. Beat two: security requirements (1:51)

**On screen.** Title: "Security requirements, written down". Four rows from the lesson's tiles, each appearing as AiVA names it, with a few of the lesson's words: Identity and access, Data protection, Input and output, Logging and audit. Three labels land beneath: "OWASP ASVS 5.0", "Levels 1, 2 and 3" and "Abuse cases: the attacker's side".

**AiVA.**
Next, security requirements. A system can't be tested against security expectations nobody wrote down.

They belong in the same backlog as functional ones, with acceptance criteria a tester can check.

Identity and access: which role may read or change each kind of record. Most serious web flaws are failures here.

Data protection: what's sensitive, and what must never appear in logs. Input and output: validation, encoding and limits. And logging and audit: which events are recorded, and who can alter them.

You don't have to start from nothing. The OWASP Application Security Verification Standard is a catalog of testable requirements in three levels. Choose a level per application, and pull in the matching ones.

Then add abuse cases: user stories from the attacker's side. "As a customer, I change the shipment ID in the URL to view another company's shipment." A test case, a requirement and a threat in one sentence.

## 5. Beat three: threat modeling (2:55)

**On screen.** Title: "Threat modeling: four questions". The four questions appear on the right, one at a time, as AiVA asks them. Then, on the left, the lesson's own figure, the data flow diagram for Big Venture's shipment tracking feature, with its three dashed trust boundaries and five boundary-crossing flows.

**AiVA.**
Now, threat modeling: examining a design to find what could go wrong before it's built, so mitigations go into the design, not bolted on later.

At its core are four questions. What are we working on? What can go wrong? What are we going to do about it? And did we do a good job?

The first is usually answered with a data flow diagram. It needs only four kinds of element: external entities, processes, data stores, and the flows between them.

Then draw trust boundaries: lines where the level of trust changes, such as between the internet and your API. Most threats sit on flows that cross one.

Here's Big Venture's shipment tracking feature. It now uses an external AI model. Five flows cross a trust boundary.

For one feature, this can take an hour at a whiteboard. A rough model that finds the missing authorization check is worth far more than a polished one that arrives after release.

## 6. Beat four: finding threats with STRIDE (4:01)

**On screen.** Title: "Finding threats with STRIDE". Six cards from the lesson's table, each appearing as AiVA names the threat, with the property it violates and the lesson's example on the tracking feature: Spoofing, Tampering, Repudiation, Information disclosure, Denial of service, Elevation of privilege. One line lands beneath: rank by likelihood and impact, consistent with your risk method.

**AiVA.**
The most widely used way to answer "what can go wrong?" is STRIDE, developed at Microsoft. Each letter is a category of threat, mapped to the property it violates.

Walk each element, and each flow that crosses a boundary, and ask which apply.

Spoofing violates authentication: a forged carrier webhook. Tampering, integrity. Repudiation, non-repudiation: a support agent changes a delivery status, and denies it.

Information disclosure violates confidentiality: that changed shipment ID. Denial of service, availability. And elevation of privilege, authorization: a customer calls an admin-only endpoint.

Then rank what you find. You may meet DREAD, but Microsoft itself stopped using it: scores varied too much from person to person.

A simple likelihood and impact rating, consistent with your risk method, is easier to defend, and feeds the risk register directly.

## 7. Beat five: features that use AI (4:56)

**On screen.** Title: "Threat modeling features that use AI". Two panels. Left, "OWASP Top 10 for LLM Applications (2025)", "Four in almost every model": prompt injection, sensitive information disclosure, improper output handling, excessive agency, one at a time. Right, "When to threat model", "Write down the triggers": a new internet-facing service, a new third-party integration, a feature that uses AI. One line lands beneath: architecture changed, revisit the model.

**AiVA.**
Last, features that use AI. When a feature sends data to a large language model, the model's output is untrusted input. And anything in its context, including retrieved documents, can carry instructions.

The standard reference is the OWASP Top Ten for LLM Applications. Four entries come up in almost every threat model.

Prompt injection: text in input or retrieved content changes what the model does. Never rely on the prompt alone to enforce rules.

Sensitive information disclosure: send only what the task needs. Improper output handling: validate model output like any other input. And excessive agency: the narrowest tools, and human approval for consequential steps.

Finally, write down when to model. A new internet-facing service, a new third-party integration, a feature that uses AI: each is a trigger.

Revisit each model when the architecture changes. A model of last year's architecture gives false comfort.

## 8. Recap (5:56)

**On screen.** "Three things to take with you", then three short lines: "Write requirements down" · "Walk the crossings with STRIDE" · "Keep threat models current".

**AiVA.**
Three things to take with you.

Write security requirements down, so they can be tested. ASVS and abuse cases give you a head start.

Draw the data flow diagram, mark the trust boundaries, and walk every crossing with STRIDE.

And keep your threat models current. Write down the triggers, including any feature that uses AI.

## 9. Handoff (6:19)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (run a first threat model), the knowledge check. Final card: "Next lesson: Application security testing".

**AiVA.**
Now it's your turn. Work through the lesson below, then run a first threat model on one feature in design. Draw the diagram, walk the crossings, decide on each threat, pull requirements, and check later.

Then take the knowledge check. Next up: application security testing. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| A customer changes the shipment ID in the URL and sees another company's shipment (the lesson: "returns another customer's data"; the abuse case: "to view another company's shipment") | Section 5, the STRIDE table, "Information disclosure"; section 2, the abuse case |
| An hour of threat modeling, before the feature is built, could catch it: a useful model for one feature can take an hour, threat modeling finds what could go wrong before it is built, and a rough model finds the missing authorization check; the mitigation is object-level authorization | Section 3, first and last paragraphs; section 5, the table |
| The last lesson covered what DevSecOps is and where security work lands at each stage of delivery | The course outline (`course.json`), lesson 1; it is only the "welcome back" line |
| The four things the lesson covers (the triggers in objective 4 are on screen in beat five, not in the agenda) | The lesson's objectives (`secure-sdlc.json`) |
| A secure SDLC is the set of security practices an organization commits to across every phase of building software | Section 1, first paragraph |
| NIST SP 800-218, the Secure Software Development Framework (SSDF), is the reference everyone now uses; it describes outcome-based practices rather than a fixed process, so it fits agile and DevOps teams (the lesson adds "as well as slower ones") | Section 1, first paragraph |
| Four practice groups: Prepare the Organization, Protect the Software, Produce Well-Secured Software, Respond to Vulnerabilities, and the question each asks, word for word | Section 1, the table |
| In 2024 NIST extended the framework with SP 800-218A, a community profile for generative AI and dual-use foundation models (said: "added a profile for generative AI"; on screen: "SP 800-218A · generative AI · 2024"); if your teams train, fine-tune or embed models, it is the place to start | Section 1, the paragraph after the table |
| The SSDF is a framework, not a checklist to tick once; a claim of code review is only as good as the evidence that reviews happen on every change (the lesson adds "to production code, including emergency fixes") | Section 1, "Watch out" |
| A system cannot be tested against security expectations nobody wrote down; requirements go in the same backlog as functional ones, with acceptance criteria a tester can check | Section 2, first paragraph |
| Identity and access, Data protection, Input and output, Logging and audit, and what each covers (said in short: which role may read or change each kind of record; what is sensitive and what must never appear in logs; validation, encoding and limits; which events are recorded and who can alter them); most serious web flaws are failures of identity and access | Section 2, the four tiles |
| OWASP ASVS: a catalog of testable requirements in three levels; choose a level per application and pull the matching requirements into stories (on screen: "OWASP ASVS 5.0" and "Levels 1, 2 and 3"; version 5.0 was released in 2025) | Section 2, second paragraph |
| Abuse cases: user stories from the attacker's side; the shipment ID abuse case, word for word; a test case, a requirement and a threat in one sentence | Section 2, last paragraph |
| Threat modeling: examining a design to find what could go wrong before it is built, so mitigations go into the design instead of being bolted on later | Section 3, first paragraph |
| The four questions, word for word | Section 3, the numbered list |
| The first is usually answered with a data flow diagram (the lesson: "A model of the system, usually a data flow diagram") | Section 3, the list, question 1 |
| A data flow diagram needs only four kinds of element: external entities, processes, data stores and flows | Section 4, first paragraph |
| Trust boundaries are lines where the level of trust changes, such as between the internet and your API; most threats sit on flows that cross a boundary | Section 4, first paragraph |
| Big Venture's shipment tracking feature now uses an external AI model (the lesson: "summarizes delays using an external AI model"); five flows cross a trust boundary | Section 4, the figure and its caption (Big Venture is introduced as a fictional freight-software company in lesson 1, `fundamentals.html`) |
| A useful threat model for a single feature can take an hour at a whiteboard (said: "For one feature, this can take an hour at a whiteboard"); a rough model that finds the missing authorization check is worth far more than a polished one that arrives after release | Section 3, last paragraph |
| STRIDE, developed at Microsoft, is the most widely used way to answer "what can go wrong?"; each letter is a category of threat that maps to the security property it violates | Section 5, first paragraph |
| Walk each element and boundary-crossing flow, and ask which categories apply | Section 5, first paragraph |
| Each STRIDE threat, the property it violates and the examples said: a forged carrier webhook; a support agent changes a delivery status and denies it; the changed shipment ID (returns another customer's data); a customer calls an admin-only endpoint (the lesson: "a customer user"); on screen also the tampering and denial of service examples | Section 5, the table |
| DREAD; Microsoft stopped using it because scores varied too much from person to person; a simple likelihood and impact rating consistent with the organization's risk method is easier to defend and feeds the risk register directly | Section 5, last paragraph; knowledge check 2 |
| When a feature sends data to a large language model, the model's output is untrusted input; anything placed in its context, including retrieved documents, can carry instructions | Section 6, first paragraph |
| The OWASP Top 10 for LLM Applications (2025) is the standard reference list; four entries come up in almost every threat model (on screen: the edition, 2025) | Section 6, first paragraph |
| Prompt injection (text in user input or retrieved content changes what the model does; never rely on the prompt alone to enforce rules), sensitive information disclosure (send only what the task needs), improper output handling (validate it like any other input; the lesson says "encode and validate"), excessive agency (the narrowest tools, and human approval for consequential steps) | Section 6, the list |
| Write down the triggers; three of the six: a new system or service with an internet-facing component, a new third-party integration (the lesson: "that receives customer or personal data"), a feature that sends data to an AI model or lets a model take actions | Section 7, the paragraph and the checklist; knowledge check 5 |
| Revisit each model when the architecture changes; a model that describes last year's architecture gives false comfort | Section 7, last paragraph |
| Recap: write requirements down so they can be tested, with ASVS and abuse cases as a head start ("far faster than writing them from nothing"); draw the DFD, mark trust boundaries, walk each crossing with STRIDE; keep threat models current, with written triggers that include features using AI | Sections 2, 4, 5 and 7; section 8, step 2 ("Walk the crossings") |
| "Run a first threat model" on one feature in design: draw the DFD, walk the crossings, decide on each threat, pull requirements, check later | Section 8 |
| The knowledge check counts toward the course certificate (on screen) | The lesson page, under the knowledge check |
| Next lesson: "Application security testing" | The course outline (`course.json`) |
