# Video script: The operator surfaces behind the apps

**Script, for approval.** Platform Administration: Control Panel, lesson 1 of 3, the first video of the course. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `01-what-control-panel-is.scenes.json`.

| | |
|---|---|
| Lesson | `content/platform/control-panel/what-control-panel-is.html` |
| Target length | 6½ to 7 minutes (silent timing 6.63) |
| Spoken words | about 950 |
| Chapters | Three operator surfaces · Three surfaces, three levels · Why they are kept apart · Operator actions are audited · Operating is not owning |
| Bridge | None. The lesson is about the product |

**Pronunciation.** AiVA: "Ayva" and AiVRIC: "Ayvrick" (set in `_course.json`). Provider Console, Enterprise Vision, Client Vision and CloudSignals are read as written. "Licence" is spelled as the lesson spells it. Numbers are written as words: three surfaces, three levels, three things, thirty minutes, four questions; on screen they are digits. The scenes file adds no `say` entry. No acronym is said.

**Left to the written lesson.** The lesson has four teaching sections and the video has five beats, so section 4 (operator actions are audited) is split in two: the audit itself, and its "Watch out" (operating the platform is not owning a workspace's data). Not in the video: that understanding the surfaces separates someone who can use a workspace from someone who can stand one up, keep it running and run many at once; that the central console and the control plane matter more to platform operators at AiVRIC and to anyone who needs to understand where a workspace comes from; that the three-level hierarchy was introduced in the Client Vision course, and that the Client Vision course made the point about a provider's entry being recorded; that the apps are separated by stage for the same reason; that the platform level runs the environments, the provisioning and the platform-wide operator audit, in full; the examples of folding operator functions into the apps (a super-admin button inside Enterprise Vision, a provisioning page inside CloudSignals); that an operator benefits from the separation too; that the apps stay uncluttered by controls that would mean nothing to a normal user and would be dangerous in the wrong hands; that the electrical room is locked not because the people in the offices are untrusted; that the operator surfaces run the environment the client lives in; two of the five "In practice" steps (justify the split, separate the powers), which the handoff does not list; and the key terms, apart from "blast radius", which is on screen.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "A new client workspace, ready to use" with "Nobody built a server by hand" beneath it, then "So where did it come from?", then "The back of the apps" with "Surfaces most people never see". They clear for the title card: "The operator surfaces behind the apps".

**AiVA.**
A new client workspace appears, ready to use. Nobody had to build an empty server by hand.

So where did it come from? And who runs it?

Every app has a front that users work in, and a back that operators run. Most people who use the platform never see the back.

That's what this lesson is about.

## 2. Introduction (0:22)

**On screen.** AiVA's portrait and name, with the label "AI presenter". Then three things the lesson covers, one line each, as AiVA names them, and a line saying the full lesson is on this page.

**AiVA.**
I'm AiVA, AiVRIC's AI guide, and I'll be your trainer for Platform Administration: Control Panel.

In this lesson you'll name the three operator surfaces and what each does, map each one to its level, and see why they're kept apart from the user apps, and how operator actions are audited.

The full lesson is on this page, with an exercise and a knowledge check. Think of this video as the map.

## 3. Beat one: three operator surfaces (0:50)

**On screen.** Title: "The surfaces behind the apps". Three columns, each appearing as AiVA names it: the central console (environments, provisioning and operator audit, for the whole platform), the control plane (the machinery that provisions and runs the infrastructure), the Provider Console (where a service provider runs its book of clients). The lesson's definition lands in a box beneath.

**AiVA.**
Start with the surfaces behind the apps. Every app in this school, Enterprise Vision, Client Vision, CloudSignals, has a front and a back. The back is a set of operator surfaces, and this course is about them.

There are three worth knowing by name. The central console is where platform operators, at AiVRIC itself, run the environments, provisioning and operator audit for the whole platform.

The control plane is the machinery underneath, which actually provisions and runs the infrastructure.

And the Provider Console is the surface a service provider works in, to run its own book of clients. Together, they are the control panel of the platform.

For most learners, the one that matters in daily work is the Provider Console. That is where a service provider actually runs its business.

But even a provider administrator benefits from knowing the other two exist. They explain why a new client workspace appears ready to use.

Here's the definition to keep. The operator surfaces are the consoles and control plane that run the apps, as distinct from the apps users work in.

## 4. Beat two: three surfaces, three levels (2:00)

**On screen.** Title: "Three surfaces, three levels". Three rows, each appearing as AiVA names the level: Platform level (the central console and the control plane; AiVRIC's platform operators), Provider level (the Provider Console; a service provider's administrators), Client level (no operator surface of its own). A fourth row lands the reason: each level has a different job and a different blast radius.

**AiVA.**
Next, the levels. The operator surfaces map onto a three-level hierarchy. Holding that map in mind is the fastest way to keep them straight.

The platform level is the central console and the control plane, operated by AiVRIC's platform operators, the super administrators. This level runs the ground everything else stands on.

The provider level is the Provider Console, operated by a service provider's administrators. It runs a book of client workspaces, under the provider's brand and entitlements.

The client level has no operator surface of its own. A client works in its own workspace. The operator surfaces exist above the client.

Why separate them this way? Each level has a different job and a different blast radius. Keeping them apart means an action at one level cannot accidentally reach beyond it.

A provider administrator has real power over their own clients, and none at all over another provider's. The surfaces enforce that, rather than relying on good behavior.

## 5. Beat three: why they are kept apart (3:05)

**On screen.** Title: "Why operator surfaces are kept apart". Two panels. "Folded into the apps" on the left fills as AiVA speaks: higher-consequence actions in the everyday interface; a routine click becomes an accident with reach. "Kept separate" on the right fills with the three things: fewer people ever see the dangerous controls; operator actions are easy to audit, in a known place; the apps stay simple for the people who use them. One line lands beneath: the controls deserve their own door, their own access list and their own record of who went in.

**AiVA.**
Now, why the operator surfaces are kept apart from the apps. It would be simpler, in one sense, to fold the operator functions into the apps. The platform deliberately does not.

Operator actions are higher-consequence than anything a normal user does: creating an environment, provisioning a workspace, changing what a client is entitled to.

Mixing them into the everyday interface is how a routine click becomes an accident with reach.

Keeping the operator surfaces separate does three things. It narrows who ever sees the dangerous controls, to the small number of people who operate the platform or a provider.

It makes operator actions easy to audit, because they happen in a known place, rather than scattered through the apps.

And it lets the apps stay simple for the people who use them.

Think of a building's electrical room, locked and separate from its offices. Those controls deserve their own door, their own access list, and their own record of who went in.

## 6. Beat four: operator actions are audited (4:15)

**On screen.** Title: "Operator actions are audited too". A table built one row at a time, with the columns "Operator action" and "Where it is recorded": a platform operator provisions an environment (the operator audit); a provider administrator changes a client's entitlement (the operator audit); a provider administrator enters a client's workspace (the client's own trail). One line lands beneath: the provider's power over a client is real but never invisible.

**AiVA.**
Next, the audit. Because operator actions carry weight, they are recorded on their own audit surface, just as actions inside a workspace are.

When a platform operator provisions an environment, that is written to an operator audit, the same way a workspace action is written to its trail.

The same is true when a provider administrator changes a client's entitlement.

And when a provider administrator enters a client's workspace to do work, that entry is recorded on the client's own trail.

So the provider's power over a client is real, but never invisible. The operator surfaces enforce that.

## 7. Beat five: operating is not owning (5:00)

**On screen.** The label "Watch out" and one sentence, large: "Operating the platform is not the same as owning a workspace's data." A line lands beneath it when AiVA reaches the provider case: provisioning a client's workspace does not hand the provider a key to read everything in it.

**AiVA.**
Last, a caution. Operating the platform is not the same as owning a workspace's data.

A platform operator can provision and run environments, without that being a license to read what is inside every workspace.

The operator surfaces and the audit trails keep the two kinds of power distinct.

This matters most in the provider case. A provider has to be able to assure its clients that provisioning their workspace did not quietly hand the provider a key to read everything in it.

So keep the two kinds of power apart in your own mind. Operating the platform is one. Owning a workspace's data is the other.

## 8. Recap (5:45)

**On screen.** "Three things to take with you", then three short lines: "Three operator surfaces, three levels" · "Kept apart from the user apps" · "Operating is not owning".

**AiVA.**
Three things to take with you.

There are three operator surfaces: the central console, the control plane and the Provider Console. They map to three levels.

They're kept apart from the user apps, because operator actions are higher-consequence.

And operator actions are audited. Operating the platform is not the same as owning a workspace's data.

## 9. Handoff (6:10)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (place the surfaces), the knowledge check (four questions). Final card: "Next lesson: Provisioning and the central console".

**AiVA.**
Now it's your turn. Work through the lesson below, then spend about thirty minutes in a demo, or an operator surface you can reach: name the three surfaces, map the levels, and find the audit.

Then take the knowledge check: four questions on this lesson. The next lesson is Provisioning and the central console. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| A new client workspace appears ready to use, rather than as an empty server someone had to build by hand | Section 1, second paragraph |
| Every app has a front that users work in and a back that operators run; most people who use the platform never see the operator surfaces | Section 1, first paragraph |
| The four things the lesson covers | The lesson's objectives (`what-control-panel-is.json`) |
| Every app in this school, Enterprise Vision, Client Vision, CloudSignals, has a front and a back; the back is a set of operator surfaces, and this course is about them | Section 1, first paragraph |
| **Three** operator surfaces worth knowing by name; the central console is where platform operators, at AiVRIC itself, run the environments, provisioning and operator audit for the whole platform | Section 1, second paragraph |
| The control plane is the machinery underneath that actually provisions and runs the infrastructure | Section 1, second paragraph; key terms |
| The Provider Console is the surface a service provider works in to run its own book of clients; together they are the control panel of the platform | Section 1, second paragraph |
| For most learners the one that matters in daily work is the Provider Console, because that is where a service provider actually runs its business | Section 1, second paragraph |
| Even a provider administrator benefits from knowing the other two exist, because they explain why a new client workspace appears ready to use | Section 1, second paragraph |
| The definition of the operator surfaces, word for word | Section 1, "Definition" |
| The operator surfaces map onto a **three**-level hierarchy; holding that map in mind is the fastest way to keep them straight | Section 2, first paragraph |
| Platform level: the central console and the control plane, operated by AiVRIC's platform operators, the super administrators; it runs the ground everything else stands on | Section 2, "Platform level" |
| Provider level: the Provider Console, operated by a service provider's administrators; it runs a book of client workspaces under the provider's brand and entitlements | Section 2, "Provider level" |
| Client level: no operator surface of its own; a client works in its own workspace; the operator surfaces exist above the client | Section 2, "Client level" |
| Each level has a different job and a different blast radius; keeping them apart means an action at one level cannot accidentally reach beyond it | Section 2, last paragraph; key terms, "Blast radius" |
| A provider administrator has real power over their clients and none at all over another provider's; the surfaces enforce that rather than relying on good behavior | Section 2, last paragraph |
| It would be simpler, in one sense, to fold the operator functions into the apps; the platform deliberately does not | Section 3, first paragraph |
| Operator actions (creating an environment, provisioning a workspace, changing what a client is entitled to) are higher-consequence than anything a normal user does; mixing them into the everyday interface is how a routine click becomes an accident with reach | Section 3, first paragraph |
| Keeping the surfaces separate does **three** things: narrows who ever sees the dangerous controls to the small number of people who operate the platform or a provider; makes operator actions easy to audit, because they happen in a known place rather than scattered through the apps; lets the apps stay simple for the people who use them | Section 3, second paragraph |
| A building's electrical room, locked and separate from its offices; the controls deserve their own door, their own access list and their own record of who went in | Section 3, second paragraph |
| Because operator actions carry weight, they are recorded on their own audit surface, just as actions inside a workspace are | Section 4, first paragraph |
| A platform operator provisioning an environment, or a provider administrator changing a client's entitlement, is written to an operator audit the same way a workspace action is written to its trail | Section 4, first paragraph; knowledge check 3 |
| A provider administrator's entry into a client's workspace to do work is recorded on the client's own trail, so the provider's power over a client is real but never invisible; the operator surfaces enforce it | Section 4, first paragraph |
| Operating the platform is not the same as owning a workspace's data; a platform operator can provision and run environments without that being a license to read what is inside every workspace; the operator surfaces and the audit trails keep the two kinds of power distinct | Section 4, "Watch out"; knowledge check 4 |
| This matters most in the provider case, where a provider has to be able to assure its clients that provisioning their workspace did not quietly hand the provider a key to read everything in it | Section 4, "Watch out" |
| "Keep the two kinds of power apart in your own mind" (a summary in the script's words) | Section 4, "Watch out": "keep the two kinds of power distinct" |
| "In practice": about **thirty** minutes, in a demo or an operator surface you can reach; name the three, map the levels, find the audit | Section 5, first line and steps 1, 2 and 4 |
| The knowledge check has **four** questions | `what-control-panel-is.json`, `checks` |
| Next lesson: "Provisioning and the central console" | The course outline (`course.json`) |

No standard, law, date, price or company is said. The only products named are AiVRIC's own, each as the lesson names it: Enterprise Vision, Client Vision, CloudSignals, and the Provider Console, central console and control plane.
