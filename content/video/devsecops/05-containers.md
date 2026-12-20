# Video script: Container and Kubernetes security

**Script, for approval.** DevSecOps Fundamentals, lesson 5 of 6. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `05-containers.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/devsecops/containers.html` |
| Target length | About 6½ minutes (6.69 in the silent timing check) |
| Spoken words | about 950 |
| Chapters | Where container risk lives · Hardening images · Securing the cluster · Workloads and admission control · Network and runtime |
| Bridge | None. This course names no product |

**Pronunciation.** NIST: "Nist", RBAC: "R-back", CI/CD: "C I C D", PodSecurityPolicy: "Pod Security Policy" and NetworkPolicy: "Network Policy" (all set in `_course.json`). One entry is set in this lesson's scenes file: distroless as "distro-less", so the voice does not split it as "dis-troless". API and CIS are left as written; the voice reads them as letters. Kubernetes, Java and Big Venture are read as written. Numbers and dates are written as words: five areas, hundreds of services, six habits, several hundred, four groups, base sixty-four, three profiles, twenty twenty-two, lesson two; on screen they are digits ("2022"). Not said: the identifier "SP 800-190" (AiVA says "NIST's Application Container Security Guide"; the identifier is on screen beside the figure) and the Kubernetes version "1.25" in which PodSecurityPolicy was removed (AiVA gives the year instead).

**Left to the written lesson.** NIST SP 800-190's publication in 2017; the risks and controls of each area beyond the two AiVA names (they are on screen in the lesson's figure); that the provider often runs the node operating system too, and the provider's shared responsibility statement; the CIS Benchmark's versions and managed-service variants; the API server allow list, and audit logs shipped to central storage; turning off automatic token mounting; an external secrets manager as the alternative to encryption at rest, and that each minor version gets patches for only about a year; the Baseline profile's list of blocked settings; the restricted profile's seccomp and read-only root file system settings, and CPU and memory limits; owner labels and Kubernetes' built-in validating admission policies; encrypting service traffic with mutual TLS; what runtime sensors observe, and three of the four example alerts. The Big Venture example is said but its image-size detail is not. Section 6 (runtime detection) is two paragraphs, and objective four joins it to network policy, so it shares beat five with section 5 rather than taking a beat of its own. The key terms (section 8) are not read out; the video uses them as the lesson defines them.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "Credentials copied in, then deleted" with "Two steps of one build" beneath it, then "The final image looks clean" with "The earlier layer still holds the file", then "Anyone who can pull can read it" with "The credential is exposed". They clear for the title card: "Container and Kubernetes security".

**AiVA.**
One step of your build copies a cloud credentials file into an image. A later step deletes it.

The final image looks clean. But each step created a layer, and the earlier layer still holds the file.

Anyone who can pull that image can read your credentials.

This lesson is about container and Kubernetes security.

## 2. Introduction (0:24)

**On screen.** Label "Lesson 5 of 6" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: the five areas of container risk; hardened images and a secured cluster; Pod Security Standards and admission policy; network policy and runtime alerts.

**AiVA.**
Welcome back. The last lesson covered CI/CD pipeline security. This one moves to containers and the clusters that run them.

You'll place container risks in five areas, harden images and secure a cluster, enforce workload restrictions, and restrict traffic and respond to runtime alerts.

The full lesson is on this page. Think of this video as the map.

## 3. Beat one: where container risk lives (0:50)

**On screen.** Title: "Where container risk lives". The lesson's own figure appears as AiVA describes how an image is built, stored and pulled: five stacked layers (Images, Registries, Orchestrator, Containers, Host OS), each with its risks and its main controls. Beside it, four short notes as AiVA reaches them: "Not a small VM: a process on a shared kernel", "NIST SP 800-190: five risk areas", "Managed service: you still own the workloads", and "Controls at one layer don't cover another".

**AiVA.**
First, where container risk lives. A container is not a small virtual machine. It's a process on a shared host kernel, isolated by kernel features.

It starts from an image that someone built, stored and pulled. Each of those steps carries its own risks.

NIST's Application Container Security Guide sorts them into five areas: images, registries, the orchestrator, the running containers, and the host operating system.

The risks range from embedded secrets in an image to broad admin access in the orchestrator.

With a managed Kubernetes service, the provider runs the control plane. You still own workload configuration, access control, network policy, and everything in your images.

And controls at one layer don't cover another. A perfectly hardened image can still run as privileged if the orchestrator allows it.

## 4. Beat two: hardening images (1:44)

**On screen.** Title: "Hardening images: six habits". Six cards in a grid, in the lesson's order, each appearing as AiVA names it: Start small, Multi-stage builds, Pin by digest, Run as non-root, Keep secrets out, Scan and rebuild, with a few of the lesson's words under each. The first card carries the lesson's example ("Big Venture's findings fell to a handful"). One line lands beneath: "Containers are replaced, not patched in place".

**AiVA.**
Next, images. Most container vulnerabilities arrive through the image: an old base layer, packages nobody needed, or a secret copied in during the build.

Hardening is cheap to do once, in a shared base image, and expensive to retrofit across hundreds of services. Six habits do most of the work.

Start small, with a minimal or distroless base. Big Venture, our fictional company, did this for its Java services. Open findings dropped from several hundred to a handful.

Use multi-stage builds, so compilers and build tools never ship. Pin base images by digest, not a floating tag such as latest. And run as a non-root user, so the default is safe.

Keep secrets out. Remember that credentials file? Never copy credentials into an image, or pass them as build arguments.

And scan and rebuild. Block on new critical findings, and rebuild on a schedule. Containers are replaced, not patched in place.

## 5. Beat three: securing the cluster (2:46)

**On screen.** Title: "Securing the cluster: CIS Kubernetes Benchmark". Four cards in two columns, the lesson's four tiles, each appearing as AiVA names it: The API server, RBAC, Service accounts, Secrets and versions, with a few of the lesson's words under each. One line lands beneath for the lesson's warning: "Can create pods = can use every Secret in the namespace".

**AiVA.**
Now the cluster. The CIS Kubernetes Benchmark is the standard configuration baseline for clusters, and open-source tools can check against it.

The controls that matter most fall into four groups. The API server: not reachable from the internet, anonymous access off, and audit logging on.

RBAC: roles scoped to namespaces, no wildcard permissions, and the cluster administrator role kept for break-glass use.

Service accounts: one per workload, with only the permissions it needs. And secrets and versions: Secrets are only base sixty-four encoded by default, so enable encryption at rest, and stay on a supported version.

Permission to create pods in a namespace is effectively permission to use every Secret and service account in it, because a new pod can mount them.

So review who can create pods as carefully as who holds administrator rights.

## 6. Beat four: workloads and admission control (3:43)

**On screen.** Title: "Pod Security Standards: three profiles". Three rows built from the lesson's table, one per profile, each appearing as AiVA names it: Privileged ("Anything"), Baseline ("The minimum"), Restricted ("The target"), with what each allows and is for. Beneath them, three labels as AiVA reaches them: "PodSecurityPolicy: removed in 2022" (from the first paragraph), "Enforce, warn or audit per namespace" and "Unsigned images never start".

**AiVA.**
Next, what workloads are allowed to do. Kubernetes once had PodSecurityPolicy for that. It was removed in twenty twenty-two.

Its replacement is the Pod Security Standards, enforced by the Pod Security Admission controller, with a label on each namespace. There are three profiles.

Privileged allows anything, so keep it for trusted system components.

Baseline blocks known privilege escalations. It's the minimum for all application namespaces.

Restricted adds hardening: run as non-root, no privilege escalation, all capabilities dropped. That's the target for application workloads.

Each namespace can enforce, warn or audit, so teams see what would break before enforcement is switched on.

For anything else, clusters use a policy engine as an admission controller. Allow images only from the company registry, and require signatures from your build pipeline.

That's where last lesson's signing is enforced. An unsigned image, or one signed by the wrong identity, never starts.

## 7. Beat five: network and runtime (4:45)

**On screen.** Title: "Network policy and runtime detection". Two panels, each item appearing as AiVA reaches it. Left, "Network policy: declare every flow": Default deny, per namespace; Allow by label; Control egress, block metadata; Flows from your data flow diagram. Right, "Runtime detection: watch for drift": A shell in a production container; Drift from the image; Capture, isolate, replace; Fix the cause.

**AiVA.**
Last, network and runtime. By default, every pod in a cluster can talk to every other pod, in every namespace.

An attacker in one web pod can reach the database, the internal admin tool and the metadata service. NetworkPolicy objects change that, but only if the cluster's network plugin enforces them.

Start with default deny in each application namespace. Then allow by label, only the flows the application needs. And control egress, blocking the metadata endpoint where it isn't needed.

Your data flow diagram from lesson two helps: its allowed flows are the cluster's allowed flows.

Prevention will sometimes fail, so watch running workloads too. Alert on behavior that should never happen, like a shell starting in a production container.

Because containers are meant to be immutable, drift from the image is itself a strong signal.

To respond, capture what you need and isolate the container with a network policy. Then delete it, and let the orchestrator replace it from a known-good image.

Finally, fix the cause, so the replacement isn't compromised the same way.

## 8. Recap (5:58)

**On screen.** "Three things to take with you", then three short lines, each with a few words beneath: "One layer doesn't cover another" · "Restricted, and signed" · "Declare flows, replace on drift".

**AiVA.**
Three things to take with you.

Controls at one layer don't cover another. A hardened image still needs a cluster that limits it.

Enforce the restricted profile for application workloads, and let admission policy stop unsigned images.

And declare every network flow, then watch for drift. A compromised container is replaced, not cleaned.

## 9. Handoff (6:21)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise ("Assess one cluster: five steps; allow an hour"), the knowledge check. Final card: "Next lesson: Program maturity and governance".

**AiVA.**
Now it's your turn. Work through the lesson below, then assess one cluster. Run the benchmark, label the namespaces, review RBAC, test the network, and trigger an alert.

Then take the knowledge check. The next lesson is program maturity and governance. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| A Dockerfile copies a cloud credentials file in an early step and deletes it in a later one; each step creates a layer; deleting the file later does not remove it from the earlier layer; anyone who can pull the image can read it | Knowledge check 5 and its explanation (`containers.json`); section 2, "Keep secrets out" ("every layer can be read by anyone who can pull the image") |
| The last lesson covered CI/CD pipeline security; the next is Program maturity and governance | The course outline (`course.json`), lessons 4 and 6 |
| The four things the lesson covers | The lesson's objectives (`containers.json`) |
| A container is not a small virtual machine; it is a process on a shared host kernel, isolated by kernel features, started from an image that someone built, stored and pulled; each step carries its own risks | Section 1, first paragraph |
| NIST SP 800-190, the Application Container Security Guide, sorts the risks into five areas (on screen: "NIST SP 800-190") | Section 1, second paragraph; section 8, "NIST SP 800-190" |
| The five areas: images, registries, the orchestrator, the running containers and the host operating system; the risks range from embedded secrets in an image to broad admin access in the orchestrator | Section 1, the figure; section 8, "NIST SP 800-190" |
| With a managed Kubernetes service, the provider runs the control plane; the customer still owns workload configuration, access control, network policy and everything in the images | Section 1, last paragraph |
| Controls at one layer do not cover another; a perfectly hardened image can still run as privileged if the orchestrator allows it | Section 1, the figure's caption |
| Most container vulnerabilities arrive through the image: an old base layer, packages nobody needed, or a secret copied in during the build; cheap to do once in a shared base image, expensive to retrofit across hundreds of services | Section 2, first paragraph |
| Six habits: start small (minimal or distroless base), multi-stage builds (compilers and build tools never ship), pin by digest (not a floating tag such as "latest"), run as a non-root user (so the default is safe), keep secrets out (never copy credentials into an image or pass them as build arguments), scan and rebuild (block on new critical findings, rebuild on a schedule; containers are replaced, not patched in place) | Section 2, the checklist (six items) |
| Big Venture is the course's fictional company | The course's first lesson (`fundamentals.html`), "Big Venture Incorporated, a fictional freight-software company" |
| Big Venture moved its Java services to a distroless base; open findings dropped from several hundred to a handful (on screen: "Big Venture's findings fell to a handful") | Section 2, "Example" |
| The CIS Kubernetes Benchmark is the standard configuration baseline for clusters; open-source tools can check a cluster against it | Section 3, first paragraph |
| Four groups of controls (the lesson: "a few groups", shown as four tiles): the API server (not reachable from the internet, anonymous access off, audit logging on); RBAC (roles scoped to namespaces, no wildcard permissions, cluster administrator kept for break-glass use); service accounts (one per workload, only the permissions it needs); secrets and versions (Secrets only base64-encoded by default, so enable encryption at rest; stay on a supported version) | Section 3, the four tiles |
| Permission to create pods in a namespace is effectively permission to use every Secret and service account in it, because a new pod can mount them; review who holds it as carefully as who holds administrator rights | Section 3, "Watch out"; knowledge check 3 |
| Kubernetes once had PodSecurityPolicy to restrict what pods could do; it was removed in 2022 (the lesson: deprecated and then removed in Kubernetes 1.25, in 2022; AiVA gives only the year) | Section 4, first paragraph; knowledge check 1 |
| Its replacement is the Pod Security Standards, enforced by the built-in Pod Security Admission controller with a label on each namespace; three profiles | Section 4, first paragraph |
| Privileged: anything, for trusted system components (the lesson: "only trusted system and infrastructure components that genuinely need host access"). Baseline: blocks known privilege escalations; a minimum for all application namespaces. Restricted: baseline plus hardening, must run as non-root, no privilege escalation, all capabilities dropped; the target for application workloads | Section 4, the table |
| Each namespace can be set to enforce, warn or audit against a profile, so teams can see what would break before enforcement is switched on | Section 4, second paragraph |
| For anything else, clusters use a policy engine as an admission controller, such as allowing images only from the company registry or requiring signatures from the company's build pipeline; this is where the verification described in lesson 4 is enforced; an unsigned image, or one signed by the wrong identity, never starts | Section 4, last paragraph |
| By default, every pod can talk to every other pod, in every namespace; an attacker who compromises one web pod can reach the database, the internal admin tool and the metadata service; NetworkPolicy changes that only if the cluster's network plugin enforces them | Section 5, first paragraph |
| Default deny in each application namespace; allow by label only the flows the application needs; control egress, blocking the cloud metadata endpoint for pods that have no reason to use it | Section 5, the list (three of its four items) |
| The data flow diagram from lesson 2 is a good starting point: the allowed flows in the diagram are the allowed flows in the cluster | Section 5, last paragraph |
| Prevention will sometimes fail, so watch running workloads too; alert on behavior that should never happen in an immutable workload, such as a shell starting in a production container | Section 6, first paragraph (one of its four examples) |
| Because containers are meant to be immutable, drift from the image is itself a strong signal | Section 6, second paragraph |
| Response: capture what you need for investigation, isolate the container with a network policy, then delete it and let the orchestrator replace it from a known-good image; then fix the cause so the replacement is not compromised the same way | Section 6, second paragraph; knowledge check 4 |
| Recap: controls at one layer do not cover another; the restricted profile is the target for application workloads, and admission policy stops unsigned images; declare every allowed flow, watch for drift; a compromised container is replaced, not cleaned | Section 1, the figure's caption; section 4; section 5; section 6; knowledge check 4, its explanation ("a compromised one is replaced, not cleaned") |
| Assess one cluster: run the benchmark, label the namespaces, review RBAC, test the network, trigger an alert; five steps and "allow an hour" (on screen) | Section 7, its five steps and first line ("Take an hour") |
| The knowledge check counts toward the course certificate (on screen) | The lesson page, under the knowledge check |
