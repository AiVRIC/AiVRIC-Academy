# Video script: Branding and tenant isolation

**Script, for approval.** Client Vision for Providers, lesson 5 of 6. Follows `content/video/aiva-trainer-guide.md` and the models in `deal-cycle/` (`02-discovery.md`, `05-buying-process.md`) and `selling-aivric/04-discovery-demo.md`. What is on screen, and when, is in `05-branding-and-isolation.scenes.json`.

| | |
|---|---|
| Lesson | `content/platform/client-vision/branding-and-isolation.html` |
| Target length | 6½ to 7 minutes (silent timing 6.59) |
| Spoken words | about 945 |
| Chapters | Three layers of branding · Why isolation is the whole game · Row-level security · Per-deployment separation · Keys and the audit trail |
| Bridge | None. The lesson is about the product |

**Pronunciation.** AiVRIC: "AY-vrick" (set in `_course.json`). Client Vision, CloudSignals and Keystone Security are read as written. "Row-level security" is always said in full; the lesson's abbreviation RLS is not said. "Hash-chained" and "append-only" are written with their hyphens, as the lesson writes them. Numbers are written as words (three layers, two more controls, forty minutes, five questions); on screen they are digits. This lesson adds no `say` entries. Not said: RLS, MSP, MSSP, vCISO, any framework name.

**Left to the written lesson.** The lesson has four teaching sections and the video has five beats: section 4 is split in two (per-deployment separation, then keys and the audit trail). Left to the lesson: the paragraph on why branding is worth doing with care (the right logo on the sign-in page, the provider's colors in the chrome, the provider's name on the report a client takes into their board, "a serious, established practice rather than a reseller of someone else's tool", and that an hour on the brand at setup pays back); the phrase "rebadged tool"; the "Watch out" sentence that a workspace can look completely like the provider's own product and still be rigorously sealed; the five exercise steps in full; and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Two large lines, one per paragraph: "How do you know my data is sealed?" with "A client asks its provider" beneath it, then "One client's data never reaches another" with "The promise a provider cannot break". On the third paragraph they clear for the title card, "Branding and tenant isolation".

**AiVA.**
A client asks Keystone Security, the provider this course follows: how do you know my data is not visible to the company you serve down the hall?

A provider's business depends on a promise it cannot afford to break: that one client's data never reaches another.

This lesson covers branding briefly. Then it spends most of its time on what makes multi-client work safe: isolation.

## 2. Introduction (0:27)

**On screen.** Label "Lesson 5 of 6" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: three layers of branding, and the neutral default; why isolation is the foundation; row-level security; separation, key encryption and the audit trail.

**AiVA.**
Welcome back to Client Vision for Providers. The last lesson covered delivery and the trust center. This one is about branding and tenant isolation.

You'll see the three layers of branding and the neutral default, and why isolation is the foundation. Then how row-level security keeps a query within one tenant, and what per-deployment separation, key encryption and the audit trail add.

## 3. Beat one: three layers of branding (0:55)

**On screen.** Title: "Three layers of branding". Three columns, each appearing as AiVA reaches it: Provider brand (set in the branding studio: logo, wordmark, colors, the "Prepared by" name, the CloudSignals address); Workspace accent (a per-client accent color); Theme (light or dark). One line lands beneath: the default is a neutral AiVRIC look, which the provider replaces deliberately.

**AiVA.**
Start with branding. White-labeling is more than dropping in a logo. Client Vision models it as three layers that stack.

The provider brand is set in the branding studio: the logo, the wordmark, light and dark colors, the "Prepared by" name on report covers, and the provider's own CloudSignals address. Every client inherits this identity.

The workspace accent is a per-client accent color. So an individual client's workspace can carry a touch of its own identity, within the provider's frame.

And the theme is light or dark: the display preference that sits on top of the brand.

Before a provider sets anything, the default is a neutral AiVRIC look. So a new deployment is presentable immediately, and the provider replaces it deliberately.

The studio makes the brand a configuration rather than a project. A provider can get it right once, and have it apply everywhere a client looks.

## 4. Beat two: why isolation is the whole game (1:55)

**On screen.** Title: "Why isolation is the whole game". The lesson's own figure, without its caption: client data at the centre, inside row-level security, inside per-deployment separation, with the audit trail beneath. Four notes arrive beside it as AiVA makes each point: several layers at once; no single mistake exposes a client; a failure in one is caught by the next; specific enough to answer a client.

**AiVA.**
Now isolation, and why it is the whole game. A single leak across clients is not a bug to patch. It is the kind of event that ends a provider's reputation and, often, its business.

So in Client Vision, isolation is not one feature among many. It is the foundation the whole product is built to protect.

It is enforced at several layers at once, so that no single mistake can expose one client to another.

The layers are a separate deployment, row-level security, encrypted keys, and an audit trail over all of it.

Think of it as defense in depth. Any one control could, in principle, be misconfigured. The point of stacking several independent controls is that a failure in one is caught by the next.

And you do not have to take the platform's word that clients are sealed. The mechanisms are specific, and you should understand them well enough to answer a client who asks.

## 5. Beat three: row-level security (2:57)

**On screen.** Title: "Row-level security". Five ticked lines, each appearing as AiVA reaches it: a policy on every tenant table ties each row to its tenant; the application's role cannot bypass those policies; each request sets the tenant context inside a transaction; it lives in the database, below the application; an automated isolation suite runs as part of the build.

**AiVA.**
Next, row-level security. This is the core control, and it lives in the database.

Every table that holds tenant data carries a policy that ties each row to its tenant. And the application connects as a role that cannot bypass those policies.

Each request sets the tenant context inside a transaction. So a query can only ever return the current tenant's rows, even if the application code above it had a bug.

The protection lives in the database, below the application. That is the right place for it: it holds even when the layer above makes a mistake.

And this is not taken on faith. Client Vision carries an automated isolation suite: a large and growing set of checks that prove the boundaries hold.

It runs as part of the build, so a change that would weaken isolation is caught before it ships. A provider can point to that as evidence rather than assurance.

## 6. Beat four: per-deployment separation (3:58)

**On screen.** Title: "Per-deployment separation". Two panels. "Between deployments" fills on the left: each provider on its own deployment and database; its own logins and scoped secrets; isolates one provider from all others. "Within a deployment" fills on the right: row-level security; isolates clients of the same provider; a query returns only the current tenant's rows. One line lands beneath: the layers matter most on the day something goes wrong elsewhere.

**AiVA.**
Now per-deployment separation. Above row-level security sits a coarser, stronger boundary.

Each provider runs on its own deployment and database, with its own logins and scoped secrets. One provider's entire world is physically separate from another's.

So the two boundaries do different jobs. Row-level security, within a deployment, is isolating clients of the same provider. The deployment boundary isolates one provider from all others entirely.

These layers matter most on the day something goes wrong elsewhere. That is when a single boundary would have been the thing standing between a mistake and a disaster.

## 7. Beat five: keys and the audit trail (4:36)

**On screen.** Title: "Keys and the audit trail". Four rows, built top to bottom as AiVA reaches each: connection keys (encrypted before they are stored, shown only as their last few characters); the audit trail (every consequential action, append-only and hash-chained); verifiable (entries cannot be edited or deleted, and the chain can be verified); and a caution (the brand is what the client sees; the isolation is what protects them).

**AiVA.**
Last, two more controls complete the picture: key encryption and the audit trail.

Connection keys are encrypted before they are stored, with strong encryption. And they are only ever shown as their last few characters.

So even an operator with database access does not see a client's raw credential.

Every consequential action is written to an append-only, hash-chained audit trail. Entries cannot be edited or deleted, and the chain can be verified.

So a client can trust that the record of who did what has not been tampered with.

Access by a provider administrator, which you met in the onboarding lesson, lands here too, on the client's own trail.

One caution. Branding and isolation are not related, and should never be confused. The brand is what the client sees. The isolation is what protects them.

## 8. Recap (5:38)

**On screen.** "Three things to take with you", then three short lines: "Branding is three layers" · "Isolation is the foundation" · "Know the mechanisms".

**AiVA.**
Three things to take with you.

Branding is three layers that stack: the provider brand, the workspace accent and the theme.

Isolation is the foundation, enforced at several layers at once. A failure in one control is caught by the next.

And know the mechanisms: row-level security, per-deployment separation, encrypted keys and a hash-chained audit trail. Know them well enough to answer a client who asks.

## 9. Handoff (6:07)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (brand and seal), the knowledge check (5 questions). Final card: "Next lesson: Running the book from the Provider Console".

**AiVA.**
Now it's your turn. Work through the lesson below, then spend about forty minutes in a provider demo or test workspace.

Set the brand, add an accent, explain row-level security, find the boundary, and answer a client.

Then take the knowledge check: five questions on this lesson. The next lesson is Running the book from the Provider Console. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| Keystone Security is the provider this course follows | Lesson 1 (`what-client-vision-is.html`), section 1: "This course follows Keystone Security, a fictional managed security provider" |
| A client asks, "how do you know my data is not visible to the company you serve down the hall" | Section 2, second paragraph (the lesson has a client ask a provider; the script has the client ask Keystone Security) |
| A provider's business depends on a promise it cannot afford to break: that one client's data never reaches another | Section 2, first paragraph |
| The lesson covers branding briefly and then spends most of its time on the thing that makes multi-client work safe: isolation | Section 1, the paragraph after the three tiles |
| The last lesson is "Delivery and the trust center"; this one is "Branding and tenant isolation"; the next is "Running the book from the Provider Console" | The course outline (`course.json`), lessons 4, 5 and 6 |
| The four things the lesson covers | The lesson's objectives (`branding-and-isolation.json`) |
| White-labeling is more than dropping in a logo; Client Vision models it as three layers that stack | Section 1, first paragraph |
| Provider brand: set in the branding studio; the logo, wordmark, light and dark colors, the "Prepared by" name on report covers, and the provider's own CloudSignals address; the identity every client inherits | Section 1, first tile |
| Workspace accent: a per-client accent color, so an individual client's workspace can carry a touch of its own identity within the provider's frame | Section 1, second tile |
| Theme: light or dark, the display preference that sits on top of the brand | Section 1, third tile |
| The default, before a provider sets anything, is a neutral AiVRIC look, so a new deployment is presentable immediately and the provider replaces it deliberately | Section 1, the paragraph after the tiles |
| The studio makes the brand a configuration rather than a project, so a provider can get it right once and have it apply everywhere a client looks | Section 1, last paragraph |
| A single leak across clients is not a bug to patch; it is the kind of event that ends a provider's reputation and, often, its business | Section 2, first paragraph; knowledge check 1 |
| Isolation is not one feature among many; it is the foundation the whole product is built to protect, enforced at several layers at once, so that no single mistake can expose one client to another | Section 2, first paragraph |
| Defense in depth: any one control could, in principle, be misconfigured; stacking several independent controls means a failure in one is caught by the next | Section 2, second paragraph |
| The layers: a separate deployment, row-level security, encrypted keys, and an audit trail over all of it | Section 2, the figure's caption (the lesson's only `<svg>`, index 0) |
| A provider does not have to take the platform's word that clients are sealed; the mechanisms are specific, and a provider should understand them well enough to answer a client who asks | Section 2, second paragraph |
| The core control is row-level security in the database | Section 3, first paragraph |
| Every table that holds tenant data carries a policy that ties each row to its tenant; the application connects as a role that cannot bypass those policies | Section 3, first paragraph |
| Each request sets the tenant context inside a transaction, so a query can only ever return the current tenant's rows, even if the application code above it had a bug | Section 3, first paragraph; knowledge check 2 |
| The protection lives in the database, below the application, the right place for it: it holds even when the layer above makes a mistake | Section 3, first paragraph |
| Not taken on faith: an automated isolation suite, a large and growing set of checks that prove the boundaries hold, run as part of the build so a change that would weaken isolation is caught before it ships; evidence rather than assurance | Section 3, second paragraph |
| Above row-level security sits a coarser, stronger boundary: each provider runs on its own deployment and database, with its own logins and scoped secrets; one provider's entire world is physically separate from another's | Section 4, first paragraph |
| Row-level security within a deployment is isolating clients of the same provider; the deployment boundary isolates one provider from all others entirely | Section 4, first paragraph; knowledge check 3 |
| These layers matter most on the day something goes wrong elsewhere, when a single boundary would have been the thing standing between a mistake and a disaster | Section 4, second paragraph |
| Two more controls complete the picture | Section 4, second paragraph |
| Connection keys are encrypted before they are stored, with strong encryption, and are only ever shown as their last few characters, so even an operator with database access does not see a client's raw credential | Section 4, second paragraph; knowledge check 4 |
| Every consequential action is written to an append-only, hash-chained audit trail; entries cannot be edited or deleted, and the chain can be verified, so a client can trust that the record of who did what has not been tampered with | Section 4, second paragraph; knowledge check 5 |
| Access by a provider administrator, which you met in the onboarding lesson, lands here too, on the client's own trail | Section 4, second paragraph |
| Branding and isolation are not related, and should never be confused; the brand is what the client sees; the isolation is what protects them | Section 4, "Watch out" |
| About forty minutes in a provider demo or test workspace: set the brand, add an accent, explain row-level security, find the boundary, answer a client | Section 5, first line and the five steps (the lesson's step is titled "Explain RLS") |
| The knowledge check has five questions (on screen: answers count toward the course certificate) | `branding-and-isolation.json` (five checks) |
