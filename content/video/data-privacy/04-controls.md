# Video script: Technical data security controls

**Script, for approval.** Data Security and Privacy Fundamentals, lesson 4 of 6. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `04-controls.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/data-privacy/controls.html` |
| Target length | 6 to 7 minutes |
| Spoken words | about 940 |
| Chapters | Match the control to the threat · Encryption at rest and in transit · Key management · Access control · Tokenization, logging and disposal |
| Bridge | None. This course names no product |

**Pronunciation.** NIST: "Nist" (set in `_course.json`). DLP, TLS and ID are left as written; the voice reads them as letters. "AI" and "API" are left as written. Crypto-shredding, pseudonymization, pseudonyms and ciphertext are read as written. Numbers and dates are written as words: thousands of records, one point two, one point three, twenty twenty-four, three levels; on screen they are "TLS 1.2", "1.3" and "2024". The acronym HSM appears on screen only; AiVA says "hardware security module". Not said: NIST SP 800-88, which is named on screen only (AiVA says "NIST guidance"). This script needs no `say` entries of its own.

**Left to the written lesson.** Sections 5 and 6 share beat five, as the lesson's fourth objective joins them. Also left to the page: two rows of the threat table, over-broad internal access and retired hardware and media (their controls are taught later in the video); mutual TLS between services; AES with 256-bit keys in an authenticated mode such as GCM; turning off older protocol versions and weak cipher suites; the expectation that organizations inventory their public-key cryptography and migrate over the coming decade; why data with a long confidentiality life, such as health records, is most exposed to adversaries who collect encrypted traffic now to decrypt it later; rotation immediately after a suspected compromise, and reviewing key-use logs for bursts of decrypt requests; that service accounts never leave the company; dynamic masking, the "Reversible?" and "Typical use" columns of the techniques table, and hashing for integrity checks; logging reads as well as changes, protecting logs from tampering and alerting on bulk exports or access at unusual hours; what clear, purge and destroy each mean, and records for devices returned to leasing companies or vendors; the five steps of "In practice", which AiVA names but does not explain; and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "A phished password" with "Thousands of records exported" beneath it; then "Encrypted at rest" with "It made no difference"; then "A valid login" with "Reads the data in plain form". They clear for the title card: "Technical data security controls".

**AiVA.**
An attacker phishes a support agent's password, logs in to the customer portal, and exports thousands of records.

The database was encrypted at rest. It made no difference.

The system decrypts the data for any authorized session. A stolen password opens one.

This lesson is about matching each control to the threat it actually stops.

## 2. Introduction (0:24)

**On screen.** Label "Lesson 4 of 6" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: matching controls to threats; the right layer of encryption, with keys held apart; least privilege, for people and services; tokenization, masking, logging and sanitization.

**AiVA.**
Welcome back. The last lesson covered data classification and governance. This one is about the controls that protect the data.

You'll match controls to threats, choose the right layer of encryption, and keep keys apart from the data. Then you'll apply least privilege, and use tokenization, masking, logging and sanitization where each fits.

The full lesson is on this page. Think of this video as the map.

## 3. Beat one: match the control to the threat (0:52)

**On screen.** Title: "Match the control to the threat". A three-column table from the lesson, Threat, Helps most and Doesn't help much. Four of its six rows appear as AiVA reaches each one: stolen disk, snapshot or backup; interception on the network; attacker using valid credentials; data copied to test or analytics. One line lands beneath: controls work in layers, and each covers a gap the others leave.

**AiVA.**
Technical controls are often bought as a checklist. Encryption, tick. DLP, tick. The better question is which threat each control actually stops.

A stolen disk, snapshot or backup? Encryption at rest, with separately managed keys, helps most. Application access control does little.

Interception on the network needs encryption in transit. Encryption at rest doesn't help much there.

An attacker using valid credentials, like the one at the start, is different. Disk encryption does little. Strong authentication, least privilege and monitoring help most, with field-level encryption or tokenization.

And data copied to test or analytics needs masking, tokenization or pseudonymization. Perimeter firewalls don't help much.

So controls work in layers. Each layer covers a gap the others leave.

## 4. Beat two: encryption at rest and in transit (1:41)

**On screen.** Title: "Encryption at rest and in transit". Four rows, each appearing as AiVA reaches it: Storage or disk, tagged "Cheap; on everywhere" (lost devices, stolen drives, copied snapshots; transparent to anyone who logs in), Database, tagged "Files and backups" (protected from someone with access to the storage but not the database), Field-level, tagged "Before the database" (fields such as national ID numbers; a database login sees only ciphertext), In transit, tagged "Over the network" (TLS 1.2 at minimum, prefer TLS 1.3; internal traffic too). Two labels land beneath as AiVA reaches them: "NIST post-quantum standards, 2024" and "Crypto agility".

**AiVA.**
Next, encryption. At rest, it comes in layers. The higher the layer, the more threats it covers, and the more it costs to build.

Storage or disk encryption protects against lost devices, stolen drives and copied snapshots. It's cheap and should be on everywhere. But it's transparent to anyone who can log in.

Database encryption protects database files and backups from someone with access to the storage, but not the database.

Field-level encryption encrypts specific fields, such as national ID numbers, before they reach the database. A database administrator, or an attacker with a database login, sees only ciphertext.

In transit, use TLS one point two at minimum, and prefer one point three. Encrypt internal traffic too, not only traffic from the internet.

And plan for change. NIST published its first post-quantum cryptography standards in twenty twenty-four. The practical goal is crypto agility: the ability to swap algorithms without rebuilding systems.

## 5. Beat three: key management (2:44)

**On screen.** Title: "Key management: envelope encryption". The lesson's own figure, shown as AiVA names envelope encryption: the encrypted data and the encrypted data key, stored together; the key service or HSM, held apart, which checks who is asking and logs every use. Four short notes appear beside it as AiVA reaches them: "Held apart: a key service or HSM", "Checks who is asking; logs every use", "Separation of duties, rotation, recovery", "Crypto-shredding: destroy the key". The figure's caption: the data key protects the data; the key service protects the data key.

**AiVA.**
Now key management. Encryption is only as strong as the protection of its keys. A key stored next to the data, in a configuration file or source repository, turns encryption into decoration.

Most modern systems use envelope encryption. The data is encrypted with a data key. The data key is encrypted with a key-encryption key that never leaves a key service or hardware security module.

The encrypted data and data key are stored together. To read the data, a system asks the key service, which checks who's asking and logs every use.

Keep the people who administer keys apart from those who administer the data stores. Rotate keys on a schedule, and back them up securely. A lost key means lost data.

Envelope encryption also enables crypto-shredding. Destroy the key, and every copy of the data becomes unreadable, including copies in backups that can't be edited.

It's a practical way to honor erasure across backups, when each customer's data is encrypted under its own key.

## 6. Beat four: access control (3:52)

**On screen.** Title: "Access control: least privilege". Six cards in a grid, each appearing as AiVA names it: Least privilege (the principle), then the lesson's four tiles, Strong authentication, Roles and attributes, Privileged access and Access reviews, then an amber card, Service accounts and agents, with a few of the lesson's words under each. Nothing but the title shows while AiVA says why access control carries the most weight.

**AiVA.**
Next, access control. Most data breaches involve someone logging in, so access control carries more weight than any other data control.

The principle is least privilege. Each person and service gets the minimum access their task needs, for no longer than they need it.

Start with strong authentication. Multi-factor everywhere, and phishing-resistant methods, such as passkeys or security keys, for administrators and anyone with access to restricted data.

Role-based access groups permissions by job. Attribute-based access adds conditions, such as support staff seeing only customers in their region.

Grant administrative access just in time: approved, time-limited and recorded. And have owners review access on a cycle, quarterly for restricted data, and revoke what isn't needed.

Service accounts, API keys, and the identities used by automation and AI agents need the same discipline. They often hold broad access, and they're rarely reviewed.

## 7. Beat five: tokenization, logging and disposal (4:51)

**On screen.** Title: "Tokenization, logging and disposal". Six cards in a grid, each appearing as AiVA names it: Tokenization, Pseudonymization, Static masking, then a red card for the lesson's warning, "Hashing is not anonymizing", then Access logs and Sanitization, with a few of the lesson's words under each; the sanitization card names NIST SP 800-88. Nothing but the title shows while AiVA says the safest data is data you don't hold in usable form.

**AiVA.**
Last, tokenization, logging and disposal. The safest data is data you don't hold in usable form.

Tokenization replaces a value with a random token. The real value sits in a secured vault. Pseudonymization replaces identifiers with consistent pseudonyms, and keeps the key separate.

For test and development, use static masking. It permanently replaces real values with realistic fakes in a copy.

And watch out for hashing. Hashing an email address doesn't anonymize it. Anyone with a list of candidate values can hash them and match. Treat hashed identifiers as pseudonymized personal data.

Then log access to restricted data. Logs answer what was accessed, and by whom. Without them, you often have to assume the worst and notify everyone.

At the end of life, sanitize retired media. NIST guidance describes three levels: clear, purge and destroy. Keep a record of each item, its method, and who verified it.

## 8. Recap (5:52)

**On screen.** "Three things to take with you", then three short lines: "Match the control to the threat" · "Keys apart from the data" · "Least privilege for every identity", each with a few words beneath.

**AiVA.**
Three things to take with you.

Ask which threat each control actually stops. Encryption at rest won't stop a valid login.

Hold keys apart from the data they protect, in a key service that checks and logs every use.

And give every person and service least privilege, behind strong authentication.

## 9. Handoff (6:14)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (test one restricted store), the knowledge check. Final card: "Next lesson: Privacy program operations".

**AiVA.**
Now it's your turn. Work through the lesson below, then test one restricted store. Trace the keys, count the people, check the copies, run the question, and look at disposal.

Then take the knowledge check. The next lesson is Privacy program operations. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| An attacker phishes a support agent's password, logs in to the customer portal and exports thousands of records; the database was encrypted at rest | Knowledge check 1 (`controls.json`) |
| Encryption at rest made no difference; the system decrypts the data for any authorized session; a valid login reads the data in plain form (on screen) | Section 1, first paragraph; knowledge check 1 ("a valid login reads plaintext") |
| The last lesson covered data classification and governance | The course outline (`course.json`), lesson 3; it is only the "welcome back" line |
| The four things the lesson covers | The lesson's objectives (`controls.json`) |
| Technical data controls are often bought as a checklist: encryption, tick; DLP, tick; the better question is which threat each control actually stops | Section 1, first paragraph |
| Stolen disk, snapshot or backup: encryption at rest with separately managed keys helps most, application access control does not help much | Section 1, the table, row 1 |
| Interception on the network: encryption in transit helps most, encryption at rest does not help much | Section 1, the table, row 2 |
| Attacker using valid credentials: strong authentication, least privilege, monitoring, field-level encryption or tokenization help most; disk or storage encryption does not help much | Section 1, the table, row 3 |
| Data copied to test or analytics: masking, tokenization, pseudonymization help most; perimeter firewalls do not help much | Section 1, the table, row 5 |
| Controls work in layers, and each layer covers a gap the others leave | Section 1, first paragraph |
| Encryption at rest comes in layers; the higher the layer, the more threats it covers and the more it costs to build | Section 2, first paragraph |
| Storage or disk encryption protects against lost devices, stolen drives and copied snapshots; it is cheap and should be on everywhere, but it is transparent to anyone who can log in | Section 2, the list, first item |
| Database encryption protects database files and backups from someone with access to the storage but not the database | Section 2, the list, second item |
| Field-level encryption encrypts specific fields, such as national ID numbers, before they reach the database; a database administrator or an attacker with a database login sees only ciphertext | Section 2, the list, third item |
| In transit: TLS 1.2 at minimum, prefer TLS 1.3; encrypt internal traffic too, not only traffic from the internet | Section 2, second paragraph |
| NIST published its first post-quantum cryptography standards in 2024; crypto agility, the ability to swap algorithms without rebuilding systems, is the practical goal | Section 2, last paragraph |
| Encryption is only as strong as the protection of its keys; a key stored next to the data it protects, in a configuration file or source repository, turns encryption into decoration | Section 3, first paragraph; knowledge check 2 |
| Most modern systems use envelope encryption: data encrypted with a data key, the data key encrypted with a key-encryption key that never leaves a key management service or hardware security module | Section 3, first paragraph, and the figure's description |
| The encrypted data and the encrypted data key are stored together; decrypting requires asking the key service, which checks access and logs every use | Section 3, the figure ("checks who is asking", "logs every use") and its description |
| The data key protects the data; the key service protects the data key (on screen, the caption) | Section 3, the figure's caption |
| Keys held apart from data in a managed key service or HSM; separation of duties between those who administer keys and those who administer the data stores; rotation on a schedule; keys backed up securely, because a lost key means lost data | Section 3, the checklist |
| Envelope encryption enables crypto-shredding: deleting the key makes every copy of the data unreadable, including copies in backups that cannot be edited; a practical way to honor erasure across backups when each customer's data is encrypted under its own key | Section 3, last paragraph; knowledge check 3 |
| Most data breaches involve someone logging in, so access control carries more weight than any other data control | Section 4, first paragraph |
| Least privilege: each person and service gets the minimum access their task needs, for no longer than they need it | Section 4, first paragraph |
| Strong authentication: multi-factor authentication everywhere, with phishing-resistant methods such as passkeys or security keys for administrators and anyone with access to restricted data | Section 4, "Strong authentication" |
| Role-based access groups permissions by job; attribute-based access adds conditions, such as support staff seeing only records for customers in their region | Section 4, "Roles and attributes" |
| Administrative access granted just in time, approved, time-limited and recorded | Section 4, "Privileged access" |
| Owners confirm on a cycle, quarterly for restricted data, that each person still needs their access, and revoke what is not needed | Section 4, "Access reviews" |
| Service accounts, API keys and the identities used by automation and AI agents need the same discipline; they often hold broad access and are rarely reviewed | Section 4, last paragraph |
| The safest data is data you do not hold in usable form | Section 5, first paragraph |
| Tokenization replaces a value with a random token, the real value in a secured vault; pseudonymization replaces identifiers with consistent pseudonyms, keeping the key separate | Section 5, the table, rows 1 and 2 |
| Static masking permanently replaces real values with realistic fakes in a copy; typical use, test and development environments | Section 5, the table, row 3; knowledge check 4 |
| Hashing an email address does not anonymize it; anyone with a list of candidate values can hash them and match; treat hashed identifiers as pseudonymized personal data | Section 5, "Watch out"; knowledge check 5 |
| Logging access to restricted data answers what was accessed, and by whom; without those logs, an organization often has to assume the worst and notify everyone | Section 6, first paragraph |
| Data on retired media must be sanitized; NIST SP 800-88 describes three levels, clear, purge and destroy; keep a record of each item sanitized, its method and who verified it | Section 6, second paragraph |
| "Test one restricted store", about an hour with the custodian team: trace the keys, count the people, check the copies, run the question, look at disposal | Section 7 |
| The knowledge check counts toward the course certificate (on screen) | The lesson page, under the knowledge check |
| Next lesson: "Privacy program operations" | The course outline (`course.json`) |
