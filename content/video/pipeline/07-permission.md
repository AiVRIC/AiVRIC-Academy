# Video script: Consent, privacy and deliverability

**Script, for approval.** Building Pipeline: Inbound and Outbound, lesson 7 of 8. Follows `content/video/aiva-trainer-guide.md` and the models in `ai-governance/03-organizing.md` and `grc-buyer/06-trust.md`. What is on screen, and when, is in `07-permission.scenes.json`.

| | |
|---|---|
| Lesson | `content/sales-marketing/pipeline/permission.html` |
| Target length | about 6½ minutes (silent timing 6.66) |
| Spoken words | about 945 |
| Chapters | What the rules ask · Opt-out and suppression · Where contact data comes from · Sender authentication · Keeping a list healthy |
| Bridge | None. This course names no product |

**Pronunciation.** CAN-SPAM: "can spam", CASL: "castle", DKIM: "D-kim", DMARC: "D-mark", and EU and UK spelled out (all set in `_course.json`). ePrivacy: "e-privacy" (the scenes file adds this one entry; the caption keeps the lesson's spelling). SPF, DNS, CRM and IT in capitals are read as letters. Halvern and Orrin Freight are read as written. Numbers are written as words: three regimes, three weeks, three standards, three things, ten contacts; on screen they are digits. Not said, and shown on screen only: the GDPR (in the email rules row, "GDPR and ePrivacy"). This script needs no other `say` entries.

**How the legal content is kept.** Every statement about a law or rule is said no more firmly than the lesson says it, and keeps the lesson's hedges ("generally", "commonly", "often", "rarely"). The introduction carries the lesson's own caveat: a practitioner's map, not legal advice, with counsel and the privacy lead deciding what the team may do. The first beat keeps the lesson's scope (most of what you'll meet selling into North America and Europe). Nothing in the script tells the viewer what a given law allows in a given case.

**Left to the written lesson.** The lesson has seven main sections and the video has five beats. Section 1, "Outreach that passes its own audit", has no beat of its own: the cold open carries its opening and the introduction gives its definition of permission and its caveat. Sections 2 and 3 (email rules, and calls and texts) share the first beat. Also left to the lesson: "your job is to know enough to ask them the right questions" (section 1); that CAN-SPAM covers email to businesses like any other; the lawful bases for marketing (consent or legitimate interests) and the pointer to the Data Security and Privacy Fundamentals course; the limited exception for your own customers under the ePrivacy rules; what every message needs under the EU and UK rules and under CASL; how CASL consent can be express or implied; that a single prospecting email from a rep's own mailbox is still commercial email; that the rules depend on where the recipient is, so a mixed list needs a trusted country field; that a named work address is personal data under the GDPR, and that countries differ on emailing a work address without consent; national do-not-call registers and your own do-not-call list; the GDPR right to object to direct marketing; what a suppression list keeps; the full wording of each source of contact data, including double opt-in; tracking and cookie consent; the rights people have over their data (including US state laws such as California's) and passing those requests to the privacy lead; how the receiver checks SPF, what a DKIM pass shows, and the bulk-sender requirements of large mailbox providers; that a hard bounce may be an address that will never accept mail; verifying addresses before a first send and raising volume gradually on a new domain or mailbox; unreliable open rates and when to stop mailing people who never respond; the five exercise steps in full; and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "A privacy lead opens your cold email" with "First question: not the product" beneath it, then "How did you get the address?" with "And would you treat a customer's data the same way?", then "A sample of your own controls" with "Sent to someone qualified to grade it". They clear for the title card: "Consent, privacy and deliverability".

**AiVA.**
A privacy lead opens your cold email. Their first question isn't whether your product is any good.

It's how you got the address. And whether you'd treat a customer's data the same way.

Every message you send is a sample of your own controls, sent to someone qualified to grade it.

This lesson is about outreach that passes its own audit.

## 2. Introduction (0:27)

**On screen.** Label "Lesson 7 of 8" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: what the rules ask of email and calls; a stop that reaches every system; where contact data comes from; reaching the inbox.

**AiVA.**
Welcome back. The last lesson covered sequences, emails and calls. This one asks: are they lawful, and are they delivered?

You'll learn what the rules ask of email and calls, how to make a stop reach every system, where contact data comes from, and how to reach the inbox.

One term runs through it: permission, the recorded ground on which you may contact one person through one channel. It's a working term, not a legal one.

And this is a practitioner's map, not legal advice. Counsel and your privacy lead decide what your team may do.

## 3. Beat one: what the rules ask of email and calls (1:07)

**On screen.** Title: "What the rules ask of email and calls". Four rows, each arriving as AiVA names it: CAN-SPAM Act (United States, opt-out), GDPR and ePrivacy (EU and UK, two layers), CASL (Canada, opt-in), and, set apart, calls and texts (their own rules), each with a few of the lesson's words. Two labels land beneath: "An unsubscribe link answers opt-out" and "Consent asks: may you send at all?"

**AiVA.**
Start with commercial email. Three regimes cover most of what you'll meet selling into North America and Europe.

In the United States, the CAN-SPAM Act is opt-out: no prior consent is needed. Every message needs honest sender information, a subject line that doesn't mislead, a valid postal address and a clear opt-out, honored promptly.

In the EU and UK, there are two layers. Data protection law needs a lawful basis, and the ePrivacy rules, set country by country, generally want prior consent to email individuals.

Canada's CASL is opt-in. Consent comes first, and the sender must be able to prove it.

Calls and texts have their own, often stricter rules. Automated calls and texts commonly need prior consent. A contact you may email isn't automatically one you may call or text.

So an unsubscribe link doesn't make a message lawful everywhere. It answers the question an opt-out regime asks. A consent regime asks an earlier one: were you allowed to send at all?

## 4. Beat two: opt-out and suppression (2:15)

**On screen.** Title: "When a person says stop, you stop". Two panels. Left, "Orrin Freight and Halvern: a stop that reached one tool", filling as AiVA tells the example: "please remove me", the sequence stopped; marketing's platform never heard; three weeks later, a webinar invitation; her vendor review, both emails in hand. Right, "Suppression: a stop that sticks": the lesson's practices, one at a time (any clear request is an opt-out; one step; suppress, don't delete; applied everywhere, checked before every send). One line lands beneath: a stop has to reach every system that can send.

**AiVA.**
Next, opt-out and suppression. Every regime agrees: when a person says stop, you stop. The hard part is operational.

The privacy counsel at Orrin Freight replied "please remove me" to a Halvern rep, who stopped the sequence in the sales engagement tool. Marketing's platform never heard. Three weeks later, she received a webinar invitation.

When Orrin Freight evaluated vendors, she reviewed Halvern's data processing agreement with both emails in hand.

So treat any clear request as an opt-out, whatever the wording or the channel. Make it one step: no login, no survey, no reason required.

Suppress, don't delete. Delete the whole record, and the next list import brings the person back.

Then apply the suppression list everywhere that can send, and check it before every import and every send.

## 5. Beat three: where contact data comes from (3:09)

**On screen.** Title: "Where contact data comes from". Four cards, two by two, each arriving as AiVA names the source: Given to you, Shared by an event or partner, Bought or licensed, Researched by hand, each with a few of the lesson's words. One line lands beneath: record the source, the date and what the person was told.

**AiVA.**
Now, where contact data comes from. Every record in your CRM got there somehow, and the buyer is entitled to ask how.

Data given to you, through a form, a trial or a webinar, is the strongest source, provided the form said plainly what the person would receive.

With a list from an event or partner, what matters is what the attendee was told. Consent given to someone else rarely stretches to cover you.

If you buy a list, assess the provider the way your buyers assess their vendors.

And a name you researched by hand? Public doesn't mean free to use. In Europe, it's still personal data.

So record the source, the date and what the person was told. That's the evidence behind your permission.

## 6. Beat four: sender authentication (4:02)

**On screen.** Title: "Sender authentication: SPF, DKIM and DMARC". The lesson's own figure: your sending tool, the receiving mail server and its verdict, the three checks, and your domain's DNS records beneath them. Four short notes appear beside it as AiVA reaches each: SPF, which servers may send; DKIM, signed and unaltered; DMARC, does it match, and if not; a new tool, tell IT before it sends.

**AiVA.**
Next, sender authentication. Email was designed with no check on who is sending, so a From address is easy to forge.

Three standards, each a record in your DNS, let a receiving server test whether a message comes from your domain.

SPF is a published list of the servers allowed to send mail for the domain.

With DKIM, the sending system signs each message, and the receiver checks the signature against a public key in DNS.

DMARC asks for an SPF or DKIM pass that matches the visible From domain. It tells receivers what to do with failures, and sends the domain owner reports.

The usual failure is a new tool, like a webinar platform, that sends as your domain. Nobody adds it to SPF or sets up its DKIM signing, so its mail fails the checks.

Setting the records is IT's job. Yours is to tell them about every tool before it sends.

## 7. Beat five: keeping a list healthy (5:06)

**On screen.** Title: "Keeping a list healthy". The lesson's table, three columns (Signal, What it means, What to do), built one row at a time as AiVA names each signal: hard bounce, soft bounce, spam complaint, spam trap. One line lands beneath: hygiene is routine work, not a clean-up project.

**AiVA.**
Authentication shows who sent a message, not that it was wanted. Reputation measures that.

Mailbox providers build your domain's reputation from how recipients treat your mail.

A hard bounce means the address doesn't exist: suppress at once. A soft bounce is temporary: retry a few times, then suppress.

A spam complaint is the strongest negative signal. Suppress, then review who was targeted and why.

A spam trap is an address no real person uses. It usually arrives in a bought, scraped or very old list, so fix the source.

A list decays on its own as people change jobs. So hygiene is routine work, not a clean-up project.

## 8. Recap (5:52)

**On screen.** "Three things to take with you", then three short lines: "Know your permission" · "One stop, every system" · "Protect the inbox".

**AiVA.**
Three things to take with you.

Know your permission for every contact: its source, the rule for that channel, and any request to stop.

When someone says stop, suppress, don't delete, and make the stop reach every system that can send.

And protect the inbox: authenticate every tool that sends as your domain, and keep the list healthy.

## 9. Handoff (6:16)

**On screen.** Three steps for the page below the player: work through the lesson, the "In practice" exercise (audit one live sequence), the knowledge check. Final card: "Next lesson: Measuring the funnel". The knowledge check's line notes that it counts toward the course certificate.

**AiVA.**
Now it's your turn. Work through the lesson below, then audit one live sequence. Trace ten contacts, read the first message as a regulator would, test the stop, check authentication, and take the gaps to counsel.

Then take the knowledge check. The next lesson is Measuring the funnel. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| A privacy lead receiving a cold email first asks not whether the product is any good, but how the company got the address and whether it would treat a customer's data the same way; every message is a sample of your own controls, sent to someone qualified to grade it | Section 1, first paragraph |
| Outreach that passes its own audit | Section 1, heading |
| The last lesson covered sequences, emails and calls | The course outline (`course.json`), lesson 6, "Outbound: sequences, emails and calls"; it is only the "welcome back" line |
| Two questions: is outreach lawful, and is it delivered | Section 1, second paragraph |
| The four things the lesson covers | The lesson's objectives (`permission.json`) |
| Permission: the recorded ground on which you may contact one person through one channel; this lesson's working term, not a legal one | Section 1, "Definition"; key terms, "Permission" |
| A practitioner's map, not legal advice; counsel and your privacy lead decide what the team may do | Section 1, last paragraph |
| Three regimes cover most of what a team selling into North America and Europe will meet | Section 2, first paragraph |
| United States, CAN-SPAM Act: opt-out; no prior consent is needed; honest sender information, a subject line that does not mislead, a valid postal address and a clear way to opt out, honored promptly | Section 2, the table, first row |
| EU and UK (on screen: GDPR and ePrivacy): two layers; data protection law needs a lawful basis (for using the personal data); the ePrivacy rules, set country by country, generally want prior consent to email individuals | Section 2, the table, second row |
| Canada, CASL: opt-in; consent comes first, and the sender must be able to prove it | Section 2, the table, third row |
| Calls and texts have their own, often stricter rules; a contact you may email is not automatically one you may call or text | Section 3, first paragraph |
| Automated calls and texts commonly need prior consent | Section 3, "Automated calls and texts" |
| An unsubscribe link does not make a message lawful everywhere; it answers the question an opt-out regime asks; a consent regime asks an earlier one: were you allowed to send at all? | Section 2, "Watch out" |
| Every regime agrees: when a person says stop, you stop; the hard part is operational | Section 4, first paragraph |
| Orrin Freight's privacy counsel replied "please remove me" to a Halvern rep, who stopped the sequence in the sales engagement tool; marketing's platform never heard; three weeks later she received a webinar invitation; when Orrin Freight evaluated vendors, she reviewed Halvern's data processing agreement with both emails in hand | Section 4, "Example" |
| Treat any clear request as an opt-out, whatever the wording or the channel; make it one step, with no login, no survey, no reason required | Section 4, the checklist, first and second items |
| Suppress, do not delete; delete the whole record and the next list import brings the person back | Section 4, the checklist, third item |
| Apply the suppression list everywhere that can send; check it before every import and every send | Section 4, the checklist, fourth and fifth items; the suppression list is named in its third item |
| Every record in the CRM got there somehow, and the buyer is entitled to ask how | Section 5, first paragraph |
| Given to you (a form, a trial sign-up, a webinar registration; said as "a form, a trial or a webinar"): the strongest source, provided the form said plainly what the person would receive | Section 5, "Given to you" |
| Shared by an event or partner (said as "a list from an event or partner"): what matters is what the attendee was told; consent given to someone else rarely stretches to cover you | Section 5, "Shared by an event or partner" |
| Bought or licensed (said as "if you buy a list"): assess the provider as your buyers assess their vendors | Section 5, "Bought or licensed" |
| Researched by hand: public does not mean free to use; in Europe it is still personal data | Section 5, "Researched by hand" |
| Record the source, the date and what the person was told; that is the evidence behind your permission | Section 5, first paragraph |
| Email was designed without any check on who is sending, which is why a From address is easy to forge; three standards, each published as a record in the domain's DNS, let a receiving server test whether a message that claims to come from the domain really does | Section 6, first paragraph |
| The figure: sending tool, receiving mail server, verdict, three checks, the domain's DNS records | Section 6, the figure |
| SPF: a published list of the servers allowed to send mail for the domain | Section 6, "SPF"; key terms, "SPF" |
| DKIM: the sending system signs each message, and the receiver checks the signature against a public key in DNS | Section 6, "DKIM" |
| DMARC: asks for an SPF or DKIM pass that matches the visible From domain, tells receivers what to do with failures, and sends the domain owner reports | Section 6, "DMARC" |
| The usual failure is a new tool such as a webinar platform that sends as the company's domain; nobody adds it to SPF or sets up its DKIM signing, so its mail fails the checks; setting the records is IT's job, and yours is to tell them about every tool before it sends | Section 6, last paragraph; knowledge check 4 |
| Authentication shows who sent a message, not that it was wanted; reputation measures that | Section 6, the figure's caption |
| Mailbox providers build a reputation for your domain from how recipients treat your mail | Section 7, first paragraph |
| Hard bounce: the address does not exist; suppress at once | Section 7, the table, first row |
| Soft bounce: a temporary failure (on screen: such as a full mailbox); retry a few times, then suppress | Section 7, the table, second row |
| Spam complaint: the strongest negative signal; suppress, then review who was targeted and why | Section 7, the table, third row |
| Spam trap: an address no real person uses; usually arrives in a bought, scraped or very old list; fix the source | Section 7, the table, fourth row |
| A list decays on its own as people change jobs, so hygiene is routine work, not a clean-up project | Section 7, first paragraph |
| Permission rests on the source, the applicable rule and any request to stop (recap) | Key terms, "Permission"; section 1, "Definition" |
| "Audit one live sequence": trace ten contacts, read the first message as a regulator would, test the stop, check authentication, take the gaps to counsel; with revenue operations (on screen) | Section 8, the five steps and its first paragraph |
| The knowledge check counts toward the course certificate (on screen) | The lesson page, under the knowledge check |
| Next lesson: "Measuring the funnel" | The course outline (`course.json`), lesson 8 |
