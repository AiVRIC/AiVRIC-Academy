# Video script: Third-party and vendor AI risk

**Script, for approval.** AI Governance Fundamentals, lesson 6 of 7. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `06-third-party.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/ai-governance/third-party.html` |
| Target length | 6 to 6½ minutes |
| Spoken words | about 930 |
| Chapters | Why AI vendor risk is different · Due diligence · Contract terms · Ongoing oversight · When you are the supplier |
| Bridge | None. This course names no product. |

**Pronunciation.** ISO/IEC 42001: "eye-so forty-two thousand and one" (set in the course file). AI: left as written; the voice reads it as two letters. Larkspur: "LARK-spur", as spelled. This lesson adds nothing to the `say` list. All other numbers are written as words. Not said: API (the lesson's "through APIs" is left out) and the EU declaration of conformity (left off the regulatory role card as well).

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark. Three large lines arrive one at a time: an AI note-taking tool bought with a company card, the customer calls it records, and the terms that allow training on those recordings. They clear for the lesson title. No title first.

**AiVA.**
A sales team signs up for an AI note-taking tool with a company card, and starts recording customer calls.

The vendor's consumer terms allow it to train on those recordings. Nobody reviewed them.

If that sounds familiar, this lesson is for you.

## 2. Introduction (0:19)

**On screen.** Label "Lesson 6 of 7" and the lesson title. Then the four things the lesson covers, one line each, as AiVA names them.

**AiVA.**
Welcome back. This lesson is about the AI you buy.

You'll see what AI adds to vendor risk, how to run due diligence before you buy, which contract terms matter, and how to keep oversight current after you sign.

The full lesson is on this page. Think of this video as the map.

## 3. Beat one: why AI vendor risk is different (0:41)

**On screen.** A centre, "The AI you buy". Four boxes arrive around it and point at it, one per paragraph, under the lesson's own headings: Your data as training material, Layered supply chains, Silent change, Opacity. For the last paragraph one line lands beneath: accountability does not move with the purchase.

**AiVA.**
Most organizations buy far more AI than they build. Your existing third-party risk management still applies. But AI adds four questions those processes were not designed to ask.

Your data as training material. Are your prompts, files and outputs retained, reviewed by people, or used to train the vendor's models?

Layered supply chains. Your vendor often builds on another company's model, hosted by a third. The company behind the model is the model provider: it develops and supplies a foundation or general-purpose model that others build on. Your contract reaches only the first link.

Silent change. The model behind a product can be updated or replaced without notice, with no change on your side.

And opacity. Vendors may not disclose training data, evaluation results or model details, which limits how far you can assess the system yourself.

Through all of it, accountability does not move with the purchase. You remain answerable to your customers, staff and regulators for how you use a vendor's AI.

## 4. Beat two: due diligence before you buy (1:49)

**On screen.** Six cards in two rows of three, each arriving as its area is named: Models and supply chain, Data use, Performance and fairness, Security, Regulatory role and, last, Governance. Under each name is the evidence to request, in the words of the lesson's table. One line lands beneath: specify the tier and terms, not just the product name.

**AiVA.**
Next, due diligence. For a higher-risk purchase, ask for evidence rather than assurances, in six areas.

Start with the models and supply chain behind the product, and data use. Are your inputs and outputs used for training?

Then performance and fairness, security, and the vendor's regulatory role. How was the system evaluated, and with what results by group?

Finally, governance. An ISO/IEC 42001 certificate is useful evidence that a vendor runs a management system. But check its scope. And it says nothing directly about whether a particular model is fair or accurate for your use.

Scale that diligence to the risk tier from intake. A writing assistant for internal drafts needs a short review. A system that screens job applicants or prices insurance needs a full one.

One trap. Consumer and enterprise tiers of the same AI product often carry very different data terms. So specify the tier and terms, not just the product name.

## 5. Beat three: contract terms that matter (2:55)

**On screen.** Two panels that hold the lesson's eight clauses. The left panel fills as AiVA names the limits on your data and the notices the vendor owes you. The right panel fills with the four that remain. One line lands beneath: where you cannot change the contract, record the gap as a risk.

**AiVA.**
Diligence tells you where the vendor stands today. The contract is what holds it there. So have an AI clause set, applied by risk tier.

Start with your data. No training on it without explicit, opt-in consent, with the same restriction passed to the vendor's own model providers. And retention and deletion limits for prompts and outputs.

Then notice of material change to models, sub-processors, hosting location or data handling, early enough to reassess. And incident notification, for AI incidents as well as security breaches.

The clause set also covers transparency and documentation, audit and assessment rights, intellectual property, and exit rights with data return.

Large model providers often offer standard terms that are hard to negotiate. Where you can't change the contract, record the gap as a risk, decide whether it's acceptable, and compensate with your own controls, such as limiting the data sent.

## 6. Beat four: after the contract, ongoing oversight (3:54)

**On screen.** Four rows built top to bottom under the lesson's own headings: Watch for embedded AI, Reassess on change, Monitor in use and, set apart, Report concentration. Then the Larkspur Mutual example arrives beneath as short labels: more than half of its AI systems, six vendors, two foundation models, known within a day.

**AiVA.**
AI vendor risk changes faster than most vendor reviews do. Three practices keep oversight current.

Watch for embedded AI. Ask existing vendors, at renewal and when release notes mention AI, whether new features use AI and on what data. Set a default: new AI features stay off until reviewed.

Reassess on change. Treat a notice of a model change, a new sub-processor or changed data terms as a trigger for a proportionate review, and update the register.

Monitor in use. Your own monitoring of outputs, overrides and complaints is often the first sign that a vendor system has changed.

Then, for the committee: report concentration. Tell it how many systems depend on each model provider. Heavy dependence on one provider is a risk in its own right.

Larkspur Mutual, this course's fictional insurer, mapped its register against model providers. More than half of its AI systems, across six different vendors, depended on the same two foundation models.

When one provider changed its data retention terms, Larkspur knew within a day which systems and contracts to check. The register recorded the underlying model for each.

## 7. Beat five: when you are the supplier (5:11)

**On screen.** Five ticked lines, the contents of a standard AI disclosure pack, each arriving as it is named: which models and from whom, how customer data is used, evaluation and fairness testing, the incident process, the regulatory role.

**AiVA.**
Last, you may be the supplier. If you sell a product with AI features, expect the same questions in reverse.

So prepare a standard AI disclosure pack. It says which models you use and from whom, and how customer data is and is not used.

It covers your evaluation and fairness testing approach, your incident process, and your regulatory role.

Keep it consistent with what your contracts promise and what your engineers actually do. A disclosure that overstates your controls creates its own legal and reputational risk.

## 8. Recap (5:47)

**On screen.** "Three things to take with you", then three short lines: "Accountability does not move" · "Evidence first, then the contract" · "Record the model behind each system".

**AiVA.**
Three things to take with you.

Accountability does not move with the purchase. Keep your vendor process, and add the questions AI raises.

Ask for evidence rather than assurances. Then let the contract hold the vendor there.

And record the underlying model for each system. Then you can see concentration, and act when a provider changes.

## 9. Handoff (6:11)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise, the knowledge check. Final card: "Next lesson: Operating and evidencing the program".

**AiVA.**
Now it's your turn. Work through the lesson below, then review one AI vendor. Pick the one whose system has the most effect on customers or staff.

Then take the knowledge check. The next lesson is Operating and evidencing the program. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| A sales team signs up for an AI note-taking tool with a company card and starts recording customer calls; the vendor's consumer terms allow it to train on recordings; nobody reviewed them | Knowledge check, question 1 (`third-party.json`); section 2, "Watch out" |
| Most organizations buy far more AI than they build | Section 1, first paragraph |
| Existing third-party risk management still applies; AI adds questions those processes were not designed to ask ("four" counts the lesson's four tiles) | Section 1, second paragraph and the four tiles |
| Your data as training material: prompts, files and outputs retained, reviewed by people, or used to train the vendor's models | Section 1, first tile |
| Layered supply chains: the vendor often builds on another company's model, hosted by a third; your contract reaches only the first link | Section 1, second tile |
| A model provider is the company that develops and supplies a foundation or general-purpose model that others build on | Section 7, "Model provider", word for word; section 3, "Definition" |
| Silent change: the model behind a product can be updated or replaced without notice, with no change on your side | Section 1, third tile |
| Opacity: vendors may not disclose training data, evaluation results or model details, which limits how far you can assess the system yourself | Section 1, fourth tile |
| Accountability does not move with the purchase; a deployer remains answerable to its customers, staff and regulators for how it uses a vendor's AI | Section 1, first paragraph |
| For higher-risk purchases, ask for evidence rather than assurances; six areas: governance, models and supply chain, data use, performance and fairness, security, regulatory role (said and shown with governance last, so that the certificate follows it) | Section 2, first paragraph and the table |
| Are inputs and outputs used for training; how was the system evaluated, and with what results by group | Section 2, the table, "Questions to ask" |
| The evidence named on the six cards | Section 2, the table, "Evidence to request" (the regulatory role card stops before the EU declaration of conformity) |
| An ISO/IEC 42001 certificate is useful evidence that a vendor runs a management system; check its scope; it says nothing directly about whether a particular model is fair or accurate for your use | Section 2, the paragraph after the table |
| Scale diligence to the risk tier from intake; a writing assistant for internal drafts needs a short review; a system that screens job applicants or prices insurance needs a full one | Section 2, first paragraph |
| Consumer and enterprise tiers of the same AI product often carry very different data terms; specify the tier and terms, not just the product name | Section 2, "Watch out" |
| Diligence tells you where the vendor stands today; the contract is what holds it there; an AI clause set, applied by risk tier | Section 3, first paragraph |
| No training on your data without explicit, opt-in consent, the same restriction passed to the vendor's own model providers; retention and deletion limits for prompts and outputs | Section 3, the checklist, items 1 and 2 |
| Notice of material change to models, sub-processors, hosting location or data handling, early enough to reassess; incident notification for AI incidents as well as security breaches | Section 3, the checklist, items 3 and 5 |
| Transparency and documentation, audit and assessment rights, intellectual property, exit rights and data return (eight clauses in all; the two panel headings on screen are the video's grouping, not the lesson's) | Section 3, the checklist, items 4, 6, 7 and 8 |
| Large model providers often offer standard terms that are hard to negotiate; where you cannot change the contract, record the gap as a risk, decide whether it is acceptable, and compensate with your own controls, such as limiting the data sent | Section 3, the paragraph after the checklist |
| AI vendor risk changes faster than most vendor reviews do; three practices keep oversight current | Section 4, first paragraph |
| Watch for embedded AI: ask existing vendors, at renewal and when release notes mention AI, whether new features use AI and on what data; by default new AI features stay off until reviewed (on screen: "where the product allows it") | Section 4, first row |
| Reassess on change: a notice of a model change, a new sub-processor or changed data terms triggers a proportionate review; update the register | Section 4, second row |
| Monitor in use: your own monitoring of outputs, overrides and complaints is often the first sign that a vendor system has changed | Section 4, third row |
| Report concentration: tell the committee how many systems depend on each model provider; heavy dependence on one provider is a risk in its own right | Section 4, fourth row (set apart in the lesson too); section 7, "Concentration risk" |
| Larkspur Mutual mapped its register against model providers; more than half of its AI systems, across six different vendors, depended on the same two foundation models; when one provider changed its data retention terms, it knew within a day which systems and contracts to check, because the register recorded the underlying model for each | Section 4, "Example" |
| Larkspur Mutual is the fictional insurer used in this course | The course's running example: `what-ai-governance-is.html`, section 3, and `organizing.html`, "Example" |
| You may be the supplier; if you sell a product with AI features, expect the same questions in reverse | Section 5 |
| A standard AI disclosure pack: which models you use and from whom, how customer data is and is not used, your evaluation and fairness testing approach, your incident process, your regulatory role | Section 5 |
| Keep it consistent with what your contracts promise and what your engineers actually do; a disclosure that overstates your controls creates its own legal and reputational risk | Section 5 |
| Recap: accountability does not move; evidence rather than assurances, then the contract; record the underlying model for each system, to see concentration and act when a provider changes | Sections 1, 2, 3 and 4, as above |
| "Review one AI vendor"; pick the vendor whose system has the most effect on customers or staff; on screen, five steps with your actual contract | Section 6, the title, step 1, step 2 and the five-step list |
| The knowledge check counts toward the course certificate (on screen only) | `course.json` (`assessment`), worded as in the approved GRC videos; not in the lesson |
| Next lesson: "Operating and evidencing the program" | The course outline (`course.json`) |
