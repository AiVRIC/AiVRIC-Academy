# Video script: Frameworks, standards and regulations

**Script, for approval.** GRC Management Fundamentals, lesson 3 of 8. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `03-frameworks.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/grc-management/frameworks.html` |
| Target length | about 6½ minutes |
| Spoken words | about 900 |
| Chapters | Must, agreed, chosen · Certificate or report · The voluntary frameworks · Choosing and sequencing · Crosswalks |
| Bridge | Optional, last 10 seconds |

**Pronunciation.** AiVA: "AY-vuh" and AiVRIC: "AY-vrick" (both to be confirmed). GRC: "G-R-C". SOC 2: "sock two". ISO 27001: "eye-so twenty-seven thousand and one". HIPAA: "hip-ah". GDPR, PCI DSS and CPA: spelled out. US: "U-S". NIST: "nist", one syllable. CSF: "C-S-F". NIST SP 800-53: "nist special publication eight hundred fifty-three"; 800-53 on its own: "eight hundred fifty-three". CIS: "C-I-S". Implementation Group 1: "implementation group one". Annex A: "annex ay". Not said: ISMS (AiVA says "information security management system"), MFA ("multi-factor authentication"), AICPA, IG1, CC6.1, and the edition labels 2.0, Rev. 5 and v8, which are on screen only.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Black. Three large lines arrive one at a time, each a name with who is asking beneath it: a SOC 2 report, an ISO/IEC 27001 certificate, HIPAA. They hold for the second paragraph, then clear for the lesson title. No title first.

**AiVA.**
A US customer asks for your SOC 2 report. A European hospital group wants an ISO 27001 certificate. And HIPAA applies to you, whatever you prefer.

Three names that look alike. They don't carry the same weight.

So which one do you answer first?

## 2. Introduction (0:19)

**On screen.** A "Lesson 3 of 8" tag and the lesson title. Then the lesson's four objectives, one line each, as AiVA names them.

**AiVA.**
Welcome back. This lesson is about frameworks, standards and regulations.

In the next six minutes you'll learn to tell laws, contracts and frameworks apart, and what the main frameworks each are. Then how to choose and sequence them, and how to map one control to many requirements.

The full lesson is on this page. This video is the map.

## 3. Beat one: must, agreed, chosen (0:43)

**On screen.** Three empty columns. As each kind is named, its column fills: must, agreed or chosen, the question exactly as in the lesson, and the kind's name. The lesson's definition of a framework appears as on-screen text for the last paragraph.

**AiVA.**
Every compliance program starts with a list of things you're expected to meet. Sort each one by where its authority comes from.

Laws and regulations ask: what must we do, whatever we prefer? Governments set them, and regulators enforce them. Think of HIPAA and the GDPR.

Contractual obligations ask: what did we sign up to? They bind you because you agreed to them. PCI DSS is one, if you take card payments.

Standards and frameworks ask: what do we use to organize and prove our work? They're voluntary in law and adopted by choice, often because customers ask.

So here's the definition to keep. A framework is a published, structured set of requirements, outcomes or controls that an organization uses to build, measure or demonstrate its security program. A framework only becomes mandatory when a law, regulation or contract makes it so.

## 4. Beat two: a certificate, or a report (1:41)

**On screen.** Two panels side by side. The left panel, "Certifiable standard · ISO/IEC 27001", fills line by line as AiVA describes it. Then the right panel, "Attestation framework · SOC 2", does the same. The lesson's "Watch out" lands as one line under both.

**AiVA.**
Two frameworks bring an external audit. They work differently.

ISO 27001 is a certifiable standard for an information security management system. It certifies how you manage security, not a product.

Clauses four to ten are the management system requirements, and all of them apply. Annex A is a reference list of ninety-three controls. You record which ones apply, and why, in a Statement of Applicability.

An accredited certification body audits you, and issues a certificate for a defined scope.

SOC 2 is an attestation, not a certificate. A licensed CPA firm examines your controls against the Trust Services Criteria and issues a report with its opinion. There's no pass mark.

Security is always in scope. The other four categories are optional.

One warning. Neither the certificate nor the report shows that you meet HIPAA, the GDPR or PCI DSS. Each law and contract has requirements of its own.

## 5. Beat three: the voluntary frameworks (2:46)

**On screen.** Three cards in a row, one per framework, each with its one-line description from the lesson: NIST CSF 2.0, NIST SP 800-53 Rev. 5, CIS Controls v8. A second row appears beneath, one card at a time, showing how the lesson's scheduling company uses each. Closing line: the company uses all three, and none is audited.

**AiVA.**
The voluntary frameworks issue nothing. They give your program its structure and vocabulary.

The NIST Cybersecurity Framework, or CSF, describes security as outcomes, not controls, in six functions.

NIST SP 800-53 is a detailed catalog of security and privacy controls. It's mandatory for US federal systems, and a reference everywhere else.

CIS Controls is a prioritized set of eighteen controls. Implementation Group 1 is the essential baseline for every organization.

The lesson follows a company that sells a patient scheduling platform to clinics in the US and Europe. It reports to its board in the six CSF functions. It borrows 800-53 wording when it writes controls. And it uses CIS Implementation Group 1 to decide what to fix first.

None is audited. All three shape the control set the audits examine.

## 6. Beat four: choosing and sequencing (3:46)

**On screen.** Five steps in a row, built left to right. The first three are the lesson's three questions: the law, customers, the business. The last two are the scheduling company's sequence: one control set, then SOC 2 first. Closing line: then ISO/IEC 27001, on the same controls and evidence.

**AiVA.**
So how do you choose? It's less about which framework is best, and more about who is asking. Work through three questions, in order.

One: what does the law require? Those aren't choices. List them first.

Two: what do customers require? Read your contracts, lost deals and questionnaires. US buyers often ask for SOC 2. European buyers and public tenders often ask for ISO 27001.

Three: what does the business need? A voluntary framework, to structure and report on the program.

Then sequence. The scheduling company's customers ask for both, so it builds one control set against both frameworks and its legal obligations. It takes the SOC 2 examination first, because that unblocks the most revenue. Then it pursues certification on the same controls and evidence.

## 7. Beat five: crosswalks and the common control set (4:41)

**On screen.** The lesson's own figure, "One control, many requirements": one control in the middle, six requirements around it, one owner and one evidence record beneath. Short notes appear beside it as AiVA names them: the common control set, the partial match for SOC 2, the four mapping types, and what to record on each mapping.

**AiVA.**
Here's what makes that possible: the crosswalk. Take one control, multi-factor authentication. It answers six requirements, with one owner and one evidence record.

A crosswalk records which requirements in one framework correspond to which in another. Built around your own controls, it becomes a common control set: each control written, owned and tested once, and mapped to every requirement it answers.

The type of each mapping matters. Multi-factor authentication only partly answers SOC 2's logical access criterion, which also expects access to be granted, removed and reviewed.

So mark every mapping as equivalent, partial, broader or related. Leave out the word "partial", and you leave a gap an auditor will find.

Mappings also age. Record the edition each one points to, its owner and its last review. Then a framework update is a planned review, not a surprise.

## 8. Recap (5:41)

**On screen.** "Three things to take with you", then three short lines: "Must, agreed or chosen" · "Certificate, report or structure" · "One common control set".

**AiVA.**
Three things to take with you.

Sort every name by its authority: must, agreed or chosen.

Know what each framework gives you: a certificate, a report, or structure.

And keep one common control set, with every mapping marked for how well it fits.

## 9. Handoff (5:58)

**On screen.** Three steps for the learner, one at a time: work through the lesson, build a one-page crosswalk, take the knowledge check. Final card: "Next lesson: Risk management: from register to decision".

**AiVA.**
Now it's your turn. Work through the lesson below, then build a one-page crosswalk with three controls you already run. It takes forty-five minutes and a spreadsheet.

Then take the knowledge check. The next lesson is risk management: from register to decision. I'll see you there.

## 10. Bridge (optional, 6:18)

**On screen.** The still already used in the lesson's bridge panel (one control crosswalked to several frameworks, demo workspace), with the panel's title, "One baseline, crosswalked". Label: "Demo workspace · sample data".

**AiVA.**
If you want to see one control baseline crosswalked to several frameworks, there's a short look at AiVRIC Enterprise Vision at the end of this page.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| A US customer asking for SOC 2, a European hospital group wanting ISO 27001, HIPAA applying whatever you prefer | Sections 1 and 5, the running example |
| Sort each name by where its authority comes from; the three kinds and their questions, word for word | Section 1, the three-column panel |
| Governments set laws and regulators enforce them (HIPAA, the GDPR); contracts bind because you agreed to them (PCI DSS, when you take card payments); frameworks are voluntary in law, adopted by choice, often because customers ask | Section 1, the three-column panel and the running example |
| The definition of a framework, word for word | Section 1, "Definition" |
| ISO 27001 and SOC 2 bring an external audit | Section 1, the three kinds of framework; knowledge check, question 5 |
| ISO 27001: a certifiable standard for an information security management system; certifies how security is managed, not a product | Sections 1 and 2 |
| Clauses four to ten all apply; Annex A is a reference list of ninety-three controls; which apply, and why, go in a Statement of Applicability | Section 2 |
| An accredited certification body audits and issues a certificate for a defined scope | Sections 1 and 2; section 5, the table |
| SOC 2 is an attestation, not a certificate: a licensed CPA firm, the Trust Services Criteria, a report with its opinion, no pass mark | Section 3 |
| Security is always in scope; the other four categories are optional | Section 3; section 8, "Trust Services Criteria" |
| Neither the ISO 27001 certificate nor the SOC 2 report shows that you meet HIPAA, the GDPR or PCI DSS; each law and contract has requirements of its own | Section 3, "Watch out" |
| The voluntary frameworks issue nothing; they give a program its structure and vocabulary | Section 4 |
| NIST CSF: outcomes, not controls, in six functions | Section 4 |
| NIST SP 800-53: a detailed catalog of security and privacy controls; mandatory for US federal systems; a reference elsewhere | Section 4; section 5, the table ("US federal systems; a reference library") |
| CIS Controls: a prioritized set of eighteen controls; Implementation Group 1 is the essential baseline for every organization | Section 4 |
| A company that sells a patient scheduling platform to clinics in the US and Europe | Section 1, the running example |
| It reports to its board in the six CSF functions, borrows 800-53 wording, uses CIS IG1 to decide what to fix first; none is audited, all three shape the control set the audits examine | Section 4, "Example" |
| Choosing is about who is asking; the three questions in order; what US and European buyers often ask for | Section 5 |
| The company's customers ask for both; one control set against both and its legal obligations; the SOC 2 examination first because it unblocks the most revenue; then certification on the same controls and evidence | Section 5, the running example |
| One control (multi-factor authentication), six requirements, one owner and one evidence record | Section 6, the figure |
| The crosswalk and the common control set, word for word | Section 6; section 8, key terms |
| Multi-factor authentication only partly answers SOC 2's logical access criterion, which also expects access to be granted, removed and reviewed; the gap an auditor will find | Section 6 |
| Equivalent, partial, broader, related | Section 6 |
| Record the edition, the owner and the last review, so an update is a planned review, not a surprise | Section 6 |
| "Build a one-page crosswalk", three controls you already run, forty-five minutes and a spreadsheet | Section 7 |
| Next lesson: "Risk management: from register to decision" | The course's lesson list |
| On screen only: NIST CSF 2.0, NIST SP 800-53 Rev. 5, CIS Controls v8, CIS IG1, SOC 2 CC6.1, MFA, "Clauses 4 to 10", "93 controls", "18 controls" | Sections 2, 4 and 6 |
| Bridge: one control baseline crosswalked to the frameworks you answer to | The lesson's bridge panel (`bridges.json`, "One baseline, crosswalked") |
