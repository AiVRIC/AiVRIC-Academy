# Video script: Beyond the walls: third parties, incidents and change

**Script, for approval.** GRC Management Fundamentals, lesson 8 of 8, the last lesson of the course. Follows `content/video/aiva-trainer-guide.md` and the approved pilot, `01-what-grc-is.md`. What is on screen, and when, is in `08-beyond.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/grc-management/beyond.html` |
| Target length | about 6½ minutes |
| Spoken words | about 940 |
| Chapters | Third parties · The vendor lifecycle · Reading the evidence · Incidents · Keeping the program current |
| Bridge | Optional, last 10 seconds |

**Pronunciation.** AiVA: "AY-vuh" and AiVRIC: "AY-vrick" (course defaults). GRC: "G-R-C". SOC 2: "sock two". ISO 27001: "eye-so twenty-seven thousand and one". Type II: "type two". AI: "A-I", corporate IT: "corporate I-T" and retier: "re-tier" (all three set in this lesson's `say` list). NIST: not said. Numbers are written as words (forty-five, eighty percent).

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Black. Three large lines arrive one at a time: "A vendor reports a breach", "Not your network", "Still your customers". They clear for the lesson title. No title first.

**AiVA.**
A vendor emails you. An attacker got into their system and exported some of your customers' records.

It wasn't your network. But your customers won't call the vendor. They'll call you.

This lesson is about the part of your program that sits outside your own walls.

## 2. Introduction (0:20)

**On screen.** "Lesson 8 of 8" and the lesson title. Then the four things the lesson covers, one line each, as AiVA names them.

**AiVA.**
Welcome back. This is the last lesson of GRC Management Fundamentals.

You'll learn how to manage vendor risk, how to read the evidence a vendor gives you, how an incident feeds back into your program, and how to keep that program current as the business changes.

The full lesson is on this page. This video is the map.

## 3. Beat one: accountability stays with you (0:45)

**On screen.** Three empty columns that fill as each point is made: Accountability (stays with you), Data and access (flow outward), Dependence (is a risk of its own), in the lesson's wording. The definition of third-party risk management appears as on-screen text for the last paragraph.

**AiVA.**
Every organization relies on others: cloud hosting, payroll, email, support software. Each one is a third party, an outside organization whose service may touch your data, your systems or your operations.

You can outsource the work, not the accountability. Customers and regulators look to the organization that collected the data.

Data and access flow outward. A vendor with a copy of your data, or a login to your environment, is part of your attack surface.

And dependence is a risk of its own. If a critical vendor goes down, your service goes down with it.

So here is the definition to keep. Third-party risk management is identifying, assessing, contracting for and monitoring the risks of relying on outside organizations, in proportion to how much each one matters, from before the contract is signed until after it ends.

## 4. Beat two: the third-party risk lifecycle (1:42)

**On screen.** Six steps in a row, each arriving as it is named: Inventory, Tiering, Due diligence, Contract, Ongoing monitoring, Offboarding, with a few words from the lesson under each. Then one line beneath: tier by data, access and dependence, never by spend.

**AiVA.**
That definition covers the whole relationship, not only the purchase. The lifecycle has six stages.

Three come before you sign. Inventory: every vendor, its owner, the data it receives and the access it has. Tiering: rank each vendor, and let the tier set how much scrutiny follows. Due diligence: assess its security, at a depth set by the tier.

Then comes the contract, with security requirements and prompt notice of a breach. Ongoing monitoring, on the tier's cadence. And offboarding: revoke accounts and keys, and get your data back, or written confirmation it was deleted.

Watch out for tiering by spend. A free tool with broad production access can be riskier than the largest invoice. Tier by data, access and dependence.

And a tier is not permanent. At Big Venture, our fictional freight software company, a small firm prints the tax forms. When it began receiving full bank details, its tier should have changed too.

## 5. Beat three: reading the evidence a vendor gives you (2:45)

**On screen.** Four cards, two by two, each arriving as it is named: Scope, Period, Exceptions, What is left to you. Then one line beneath: approve, approve with conditions, or decline.

**AiVA.**
For a critical vendor, the strongest evidence is an independent report, such as a SOC 2 report or an ISO 27001 certificate. Both are easy to misread, so check four things.

Scope. Does it cover the service you're buying? A report on corporate IT says little about the product holding your data.

Period. A SOC 2 Type II report covers a period that has already ended. For the gap since, ask for a bridge letter.

Exceptions. The auditor lists tests where a control did not operate as described. Ask what the vendor did about each one.

And what is left to you. Complementary user entity controls are the ones the vendor assumes you run. Check who on your side runs them.

Questionnaires and security ratings help, but neither is the whole answer. Then decide: approve, approve with conditions, or decline. Record who decided and when to revisit.

## 6. Beat four: incidents, when the program meets reality (3:48)

**On screen.** The lesson's own figure, "The incident feedback loop". Beside it, four short notes arrive as AiVA names each follow-up, under the lesson's own headings: Risk register, Corrective actions, Policy and vendors, Metrics.

**AiVA.**
An incident is the moment a risk on your register stops being hypothetical. The GRC question is whether the program learns from it.

Go back to that email. Big Venture's ticketing vendor reports that an attacker used a stolen session to export attachments, some of them customer shipping records.

The follow-up should reach every part of the program. Start with the risk register. The vendor data leak risk was scored unlikely, and it has happened, so re-rate it.

Each gap becomes a dated, owned action.

Update policy, retier the vendor if its role has grown, and check the contract. Did notice arrive as promised?

And track the metrics: time to detect, time to contain, and closure of actions.

Bring legal and compliance in early. You may have to inform customers or authorities within set timeframes.

An incident is closed when the program has changed, not only when systems are restored.

## 7. Beat five: change, keeping the program current (4:51)

**On screen.** Five cards arrive as the triggers are named: New products and markets, Acquisitions, Cloud migrations, New regulations, New technology such as AI. A sixth card, in a different colour, is the answer: one question, built into existing processes. The question itself lands as one line beneath.

**AiVA.**
A GRC program describes the organization as it was when someone last looked. Every significant change makes part of it wrong.

The triggers are predictable: new products and markets, acquisitions, cloud migrations, new regulations, and new technology, such as AI.

The answer is not a bigger annual review. It's one question, built into existing processes such as procurement, architecture review and product launch.

Does this change our scope, our risks or our controls? If so, the assessment reopens before the change ships.

## 8. Recap (5:26)

**On screen.** "Three things to take with you", then three short lines: "Accountability stays with you" · "Read each incident back into the program" · "One question keeps it current".

**AiVA.**
Three things to take with you.

You can outsource the work, not the accountability. Let each vendor's tier set the scrutiny.

An incident isn't over when systems are restored. It's closed when the program has changed.

And one question keeps the program current: does this change our scope, our risks or our controls?

## 9. Handoff (5:49)

**On screen.** Three steps for the page below the player: the lesson, the "In practice" exercise, the knowledge check. Final card: "Course complete: Claim your certificate".

**AiVA.**
Now it's your turn. Work through the lesson below, then try the exercise: test the program beyond your walls. Give it forty-five minutes, with your vendor list and your risk register.

Then take the knowledge check. When you've finished every lesson and scored eighty percent across the knowledge checks, sign in to claim your certificate.

This course began with three questions: who decided, what could go wrong, and can we show it. Keep asking them.

Thank you for learning with me.

## 10. Bridge (optional, 6:23)

**On screen.** The still already used in the lesson's bridge panel (threat intelligence, demo workspace). Label: "Demo workspace · sample data".

**AiVA.**
If you want to see vendor ratings and threat intelligence in the same workspace as your risk register, there's a short look at AiVRIC Enterprise Vision at the end of this page.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| Customers look to the organization that collected the data (cold open, beat one) | Section 1, "Accountability stays with you" |
| What a third party is; cloud hosting, payroll, email, support software | Section 1, first paragraph |
| Accountability stays with you; data and access flow outward; dependence is a risk of its own | Section 1, the three-point list |
| The definition of third-party risk management, word for word | Section 1, "Definition" |
| Managed across the whole relationship, not only at purchase; six stages and what each involves | Section 2, first paragraph and the lifecycle rows |
| Inventory, tiering and due diligence come before you sign | Section 2, the order of the rows; "Before the contract, assess security" |
| Tiering by spend; a free tool with broad production access; tier by data, access and dependence | Section 2, "Watch out" |
| A tier is not permanent; the printing firm that began receiving full bank details | Section 2, after the tiering table; the firm that prints and mails tax forms is in section 1 |
| Independent report: a SOC 2 report or an ISO 27001 certificate; easy to misread | Section 3, first paragraph |
| Scope, Period (Type II, bridge letter), Exceptions, What is left to you (complementary user entity controls) | Section 3, the four tiles |
| Who on your side runs those controls | Section 7, step 2 |
| Questionnaires and security ratings help, but neither is the whole answer | Section 3, the two paragraphs after the tiles (worded as in the lesson's TLDR, `beyond.extras.json`) |
| Approve, approve with conditions, or decline, recorded with who decided and when to revisit | Section 3, last paragraph |
| An incident is when a risk on the register stops being hypothetical; whether the program learns | Section 4, first paragraph |
| Big Venture, a fictional freight software company | Section 1, second paragraph |
| The email in the cold open; the ticketing vendor, a stolen session, exported attachments, customer shipping records | Section 4, the worked example |
| Re-rate the risk ("vendor data leak" scored unlikely); dated, owned actions; policy, retiering and the contract; time to detect, time to contain, closure of actions | Section 4, the four tiles |
| Legal and compliance early; you may have to inform customers or authorities within set timeframes | Section 4, "Watch out" |
| An incident is closed when the program has changed, not only when systems are restored | Section 4, the figure's caption |
| A program describes the organization as it was when someone last looked; five triggers | Section 5, first paragraph and list |
| Not a bigger annual review; one question in procurement, architecture review and product launch; the assessment reopens before the change ships | Section 5 |
| The three questions: who decided, what could go wrong, can we show it | Section 6 |
| "Test the program beyond your walls", forty-five minutes, vendor list and risk register | Section 7 |
| Certificate: every lesson finished, eighty percent across the knowledge checks, sign in to claim | `course.json` (`assessment.pass` is 80) and the certificate panel on the course page, not the lesson |
| Bridge: vendor ratings and threat intelligence in the same workspace as the risk register; title "Vendors and threats in the same record" | `bridges.json`, `beyond` |
