# Video script: Provisioning and the central console

**Script, for approval.** Platform Administration: Control Panel, lesson 2 of 3. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `02-provisioning-and-environments.scenes.json`.

| | |
|---|---|
| Lesson | `content/platform/control-panel/provisioning-and-environments.html` |
| Target length | 6½ to 7 minutes (silent timing 6.67) |
| Spoken words | about 955 |
| Chapters | What provisioning is · What an environment is · The central console · Why born-ready matters · Provisioning carries weight |
| Bridge | None. The lesson is about the product |

**Pronunciation.** AiVRIC: "Ayvrick" (set in `_course.json`; the name is not said in this lesson). Enterprise Vision and Provider Console are read as written. The view names Environments, Provisioning, Admins and Audit are capitalized where AiVA names a view. "Born-ready" is hyphenated before a noun, as in the lesson's heading. Numbers are written as words: three surfaces, four views, one action, thirty-five minutes, four questions; on screen they are digits. The scenes file adds no `say` entry. No acronym is said.

**Left to the written lesson.** The lesson has four teaching sections and the video has five beats, so the lesson's "Watch out" (section 4), together with the sentence in section 2 on why environments are not created or destroyed casually, is its own closing beat. Not in the video: that the lesson is a short one, because for most learners the point is not to operate the platform themselves; the two mentions of the Client Vision course (each provider on its own deployment and database; a workspace born live); that creating or changing an environment is the kind of high-consequence action the operator surfaces exist to contain; that provisioning and deprovisioning are deliberate, audited actions rather than routine toggles (the video says creating and removing environments, as the "Watch out" does); that the people who build the apps and the people who operate them share one foundation, and that this is "a neat piece of design"; that every hour of provisioning automation is an hour a provider does not spend standing up a client; "the whole economic case for building a practice on a platform rather than assembling one by hand"; two of the five "In practice" steps (trace born-ready, respect the weight), which the handoff does not list; and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "A client, onboarded in seconds" with "A customer, working the same day" beneath it, then "It can look like magic", then "A deliberate operator action" with "With a record attached". They clear for the title card: "Provisioning and the central console".

**AiVA.**
A provider onboards a new client in seconds. A customer signs up, and is working the same day.

From the outside, that can look like magic.

It isn't a mystery. It's a known, deliberate operator action, with a record attached.

This lesson shows where a workspace comes from.

## 2. Introduction (0:22)

**On screen.** Label "Lesson 2 of 3" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: what provisioning is, and what it spares the user; an environment as a real boundary; the central console's views; why a born-ready workspace matters.

**AiVA.**
Welcome back to Platform Administration: Control Panel. The last lesson covered the three operator surfaces and the levels they serve. This one is about provisioning and the central console.

You'll see what provisioning is, and what it spares the person who receives the workspace. Then why an environment is a real boundary, what the central console's views are for, and why a born-ready workspace matters.

## 3. Beat one: what provisioning is (0:48)

**On screen.** Title: "What provisioning is". Three steps in a row, each appearing as AiVA reaches it: the space (created for the workspace to live in), its defaults (set for the workspace), first sign-in (ready: they sign in, and it works). The lesson's definition lands beneath.

**AiVA.**
Start with what provisioning is. Provisioning is the act of bringing a new workspace, or a whole new provider, into existence, complete and ready to use.

When a customer signs up for Enterprise Vision, or a provider onboards a client, something has to create the space that workspace will live in, set its defaults, and make it ready for its first sign-in.

That something is provisioning. From the operator surfaces, it is a deliberate, recorded action, rather than a server someone builds by hand.

The goal of good provisioning is that the person who receives the workspace never has to think about the machinery behind it. They sign in, and it works.

All the setup that would otherwise be a project has already happened, triggered by one operator action: the space, its configuration, and its connection to the rest of the platform.

Here's the definition to keep. Provisioning is the operator action that creates a workspace or provider, configured and ready, so its users can simply sign in and work.

## 4. Beat two: what an environment is (2:05)

**On screen.** Title: "An environment is a real boundary". Three columns, each appearing as AiVA reaches it: per provider (its own deployment and database, separate from every other provider), a real boundary (not just a setting: its own data, its own secrets, its own isolation), what it explains (isolation proven, not promised: the boundary is physical, not just a filter). A box beneath lands the mental model: a sealed room, with its own lock and its own contents.

**AiVA.**
Next, what an environment is. Behind every workspace is an environment: the configured space it actually runs in.

For a single company, this is straightforward. For a provider it is more pointed, because each provider runs on its own deployment and its own database, separate from every other provider.

So an environment is not just a setting. It is a real boundary. Provisioning a provider means standing up that separate space, with its own data, its own secrets and its own isolation.

That explains a lot of how the platform behaves. It is why one provider's world cannot touch another's: they are in different environments.

It is why isolation can be proven rather than promised: the boundary is physical, not just a filter.

And it is why provisioning is an operator action with weight. Creating or changing an environment is creating or changing one of those boundaries.

So think of an environment as a sealed room, with its own lock and its own contents. That is the right mental model for everything that follows.

## 5. Beat three: the central console (3:20)

**On screen.** Title: "The central console". Four cards, each appearing as AiVA names the view: Environments, Provisioning, Admins and Audit, each with what it is for. One line lands beneath: the console runs from the same codebase as the apps, in an operator mode.

**AiVA.**
Now the central console. Platform operators do this work from the central console, the platform-level surface that gathers the operator functions into one place. It has four views.

Environments shows the spaces workspaces run in. Here an operator can see and manage the boundaries the platform is divided into.

Provisioning is where new workspaces and providers are created.

Admins shows the platform operators themselves: who holds the highest-level access, and can act at this level.

And Audit is the record of operator actions, so provisioning and environment changes are accountable, like everything else.

The central console runs from the same codebase as the apps, in an operator mode. So the operator surface stays consistent with the product, rather than drifting into a separate, neglected tool.

The central console is where the platform-level answers live: how many environments exist, who the operators are, and what was provisioned and when.

## 6. Beat four: why born-ready matters (4:30)

**On screen.** Title: "Why born-ready matters". Two panels. "Manual setup", waiting for infrastructure, on the left fills as AiVA speaks: days for infrastructure to be built; slow and error-prone; up and running next month. "Born ready", provisioned in one action, on the right fills with: immediately usable; even born live, with data already connected; fast, repeatable, audited; up and running this week. One line lands beneath: more clients, without a proportional increase in setup work.

**AiVA.**
Next, why born-ready matters. The payoff of all this machinery is the experience it produces: a workspace that is born ready.

A provider onboarding a client does not wait days for infrastructure to be built. The client's workspace is provisioned in one action, and is immediately usable.

It can even be born live, with its data already connected.

The operator work is front-loaded and automated, so that the customer-facing moment is instant.

This is the quiet value an operator provides. A client who is live the same day is a client who forms a good first impression.

The operator surfaces turn slow, error-prone manual setup into a fast, repeatable, audited action. That reliability lets a provider promise a new client they will be up and running this week, rather than next month.

And a provider who can onboard quickly and consistently can take on more clients, without a proportional increase in setup work.

## 7. Beat five: provisioning carries weight (5:35)

**On screen.** Title: "Provisioning carries weight". Four ticked lines, each appearing as AiVA reaches it: provisioning creates a real environment; undoing it is not as simple as deleting a row; creating and removing environments are consequential operator actions; lean on the audit record: what was provisioned, and by whom.

**AiVA.**
Last, a caution. Because provisioning creates a real environment, undoing it is not as simple as deleting a row.

A sealed room full of a client's data is not something you knock down on a whim. That is why environments are not created or destroyed casually.

So treat creating and removing environments as the consequential operator actions they are.

And lean on the audit record, so there is always a clear account of what was provisioned, and by whom.

## 8. Recap (6:05)

**On screen.** "Three things to take with you", then three short lines: "Provisioning is one recorded operator action" · "An environment is a real boundary" · "The central console is where the work is done".

**AiVA.**
Three things to take with you.

Provisioning is one deliberate, recorded operator action. The person who receives the workspace signs in, and it works.

An environment is a real boundary. Each provider runs on its own deployment and its own database.

And the central console is where platform operators do this work, with provisioning and environment changes on the audit record.

## 9. Handoff (6:30)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (understand provisioning), the knowledge check (four questions). Final card: "Next lesson: Running the Provider Console".

**AiVA.**
Now it's your turn. Work through the lesson below, then spend about thirty-five minutes in a demo, or an operator surface you can reach: define provisioning, picture the boundary, and tour the console.

Then take the knowledge check: four questions on this lesson. The next lesson is Running the Provider Console. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| A provider onboards a client in seconds, or a customer signs up and is working the same day; the magic behind it is no longer a mystery but a known, deliberate operator action with a record attached | Section 1, second paragraph |
| The point is to understand where a workspace comes from | Section 1, second paragraph |
| The last lesson is "The operator surfaces behind the apps" (the three operator surfaces and the three levels they serve); this one is "Provisioning and the central console", the second of three | The course outline (`course.json`), lessons 1 and 2, and lesson 1's summary there |
| The four things the lesson covers | The lesson's objectives (`provisioning-and-environments.json`) |
| Provisioning is the act of bringing a new workspace, or a whole new provider, into existence, complete and ready to use | Section 1, first paragraph |
| When a customer signs up for Enterprise Vision, or a provider onboards a client, something has to create the space that workspace will live in, set its defaults, and make it ready for its first sign-in; that something is provisioning | Section 1, first paragraph |
| From the operator surfaces it is a deliberate, recorded action rather than a server someone builds by hand | Section 1, first paragraph |
| The goal of good provisioning is that the person who receives the workspace never has to think about the machinery behind it; they sign in and it works | Section 1, second paragraph; knowledge check 1 |
| All the setup that would otherwise be a project (the space, its configuration, its connection to the rest of the platform) has already happened, triggered by **one** operator action | Section 1, second paragraph |
| The definition of provisioning, word for word | Section 1, "Definition" |
| Behind every workspace is an environment: the configured space it actually runs in | Section 2, first paragraph |
| For a single company this is straightforward; for a provider it is more pointed, because each provider runs on its own deployment and its own database, separate from every other provider | Section 2, first paragraph; knowledge check 2 |
| An environment is not just a setting; it is a real boundary; provisioning a provider means standing up that separate space with its own data, its own secrets and its own isolation | Section 2, first paragraph |
| It explains a lot of how the platform behaves: why one provider's world cannot touch another's (they are in different environments); why isolation can be proven rather than promised (the boundary is physical, not just a filter); why provisioning is an operator action with weight (creating or changing an environment is creating or changing one of those boundaries) | Section 2, second paragraph |
| An environment as a sealed room, with its own lock and its own contents: the right mental model for everything that follows | Section 2, second paragraph |
| Platform operators do this work from the central console, the platform-level surface that gathers the operator functions into one place | Section 3, first paragraph |
| **Four** views (counted from the lesson's four tiles): Environments, Provisioning, Admins, Audit | Section 3, the four tiles; "In practice", step 3 |
| Environments: the spaces workspaces run in, where an operator can see and manage the boundaries the platform is divided into | Section 3, "Environments" |
| Provisioning: where new workspaces and providers are created | Section 3, "Provisioning"; knowledge check 3 |
| Admins: the platform operators themselves, who holds the highest-level access and can act at this level | Section 3, "Admins" |
| Audit: the record of operator actions, so provisioning and environment changes are accountable like everything else | Section 3, "Audit" |
| The central console runs from the same codebase as the apps, in an operator mode, so the operator surface stays consistent with the product rather than drifting into a separate, neglected tool | Section 3, last paragraph |
| The practical point: the central console is where the platform-level answers live, how many environments exist, who the operators are, what was provisioned and when | Section 3, last paragraph |
| The payoff of all this machinery is the experience it produces: a workspace that is born ready | Section 4, first paragraph |
| A provider onboarding a client does not wait days for infrastructure to be built; the client's workspace is provisioned in **one** action and is immediately usable; it can even be born live with its data already connected | Section 4, first paragraph |
| The operator work is front-loaded and automated so that the customer-facing moment is instant | Section 4, first paragraph |
| The quiet value an operator provides; a client who is live the same day is a client who forms a good first impression | Section 4, second paragraph; knowledge check 4 |
| The operator surfaces turn slow, error-prone manual setup into a fast, repeatable, audited action; that reliability lets a provider promise a new client they will be up and running this week rather than next month | Section 4, second paragraph |
| A provider who can onboard quickly and consistently can take on more clients without a proportional increase in setup work | Section 4, second paragraph |
| Because provisioning creates a real environment, undoing it is not as simple as deleting a row | Section 4, "Watch out" |
| A sealed room full of a client's data is not something you knock down on a whim; environments are not created or destroyed casually | Section 2, second paragraph |
| Treat creating and removing environments as the consequential operator actions they are, and lean on the audit record so there is always a clear account of what was provisioned and by whom | Section 4, "Watch out" |
| "In practice": about **thirty-five** minutes, in a demo or an operator surface you can reach; define it, picture the boundary, tour the console | Section 5, first line and steps 1 to 3 |
| The knowledge check has **four** questions | `provisioning-and-environments.json`, `checks` |
| Next lesson: "Running the Provider Console" | The course outline (`course.json`) |

No standard, law, date, price or company is said. The only products named are AiVRIC's own, each as the lesson names it: Enterprise Vision, the central console, and the Provider Console (in the next lesson's title).
