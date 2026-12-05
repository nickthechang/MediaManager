# MediaManager — Development and learning plan

This is the durable learning and engineering roadmap. Follow it by default and revise it deliberately with the owner when goals or priorities change. For current progress, blockers, and the exact next step, read [PROJECT_STATE.md](PROJECT_STATE.md). Do not use this plan as a daily status log.

## Purpose

Build a polished personal media tracker and a credible software engineering portfolio project. Use the real application as a practical curriculum for employability, especially Java backend and full-stack engineering. Understand the system and its tradeoffs independently, not merely finish AI-generated features. Optimize for useful software, demonstrable skills, and sustainable engineering rather than feature count.

## Working environment

| Tool | Role |
| --- | --- |
| Structurizr / C4 model | Primary navigable architecture map: context, containers, components and selective code-level views. |
| VS Code | Read, navigate, run, modify and debug Java and frontend code; use Java and Spring tooling where appropriate. No IDE migration required. |
| GitHub issues, Projects and pull requests | Backlog, dependency-aware roadmap, change history and review. |
| Swagger/OpenAPI | Explore and test HTTP contracts. |
| DBeaver (optional) | Explore the PostgreSQL schema and relationships with least-privilege access. |
| ChatGPT | Mentor, design discussion, explanations, independent review and learning assessment. |
| Devin | Separate MediaManager workspace; implementation, tests and draft PRs within approved scope. |
| Dell private hosting | First real deployment, isolated from other services. |
| AWS | Later public portfolio demonstration with synthetic data and explicit approval. |

Prefer free tools and existing infrastructure. Confirm tool availability, compatibility, and licensing before installation; do not buy subscriptions or add unnecessary services.

## Two living maps

1. **Application map:** use C4 context, container and component views, with source links and selective class or sequence diagrams. Show current and proposed architecture separately. Include relationships, data ownership, request flows, key decisions and evidence links. A directory tree alone is not a dependency graph. A diagram is a model, not proof of runtime behavior.
2. **Learning map:** record skill prerequisites, milestones, current level, dated evidence, misconceptions and next review. Keep this separate from delivery status.

Keep architecture definitions and documentation in Git, reviewed alongside code. Use a lightweight local documentation viewer first; avoid building a custom portal unless existing tools demonstrably fail the need. Make planned vs implemented vs tested vs deployed status explicit; inspect code and test evidence before changing status.

## Phase 0 — visual and engineering foundation

Establish these foundations before resuming feature or deployment implementation (track actual completion in PROJECT_STATE.md):
- Inspect current main and confirm the existing repository state and backlog.
- Confirm VS Code and Java development tooling; establish a separate local or remote MediaManager workspace.
- Establish a small version-controlled Structurizr/C4 model and local viewing instructions. Model verified existing components separately from planned frontend/deployment.
- Establish a GitHub project roadmap (or use existing issues if Projects is unavailable). Avoid duplicate issues.
- Establish the current-state record, architecture source links, and learning skill/evidence tracker.
- Establish branch/PR conventions, testing and formatting standards, and secure configuration rules.
- Introduce minimal GitHub Actions CI early: build with the verified Java toolchain, run meaningful credential-free tests, and report failures. If the baseline cannot yet pass, document the blocker and fix it in the first implementation slice before treating CI as a release gate. Do not hide failures or weaken tests to obtain a green check.
- Walk through the existing application with the owner: entry point, security filter, controller, service, repository, entity, database, and provider integrations. Start at the big picture and zoom in.
- Establish a baseline of the owner's understanding through short practical explanations; do not assume mastery from prior exposure.
- Review the map together and agree on the first bounded implementation task.

Issue #8 is the existing deployment baseline assignment, to resume after this foundation. Issues #1–#7 are existing feature/testing backlog; inspect their current state before work. Do not duplicate or automatically admit them to an autonomous paid pipeline.

## Product delivery roadmap

1. Phase 0: visual architecture and learning workspace.
2. Reproducible backend: compile, test, repair fresh database migrations/configuration, verify core user flows and security.
3. Private Dell deployment: isolated Docker stack, PostgreSQL, persistent storage, private HTTPS, health checks, verified restart and recovery. Keep deployment behind explicit owner approval.
4. Responsive frontend: discovery, library, media detail, diary, dashboard/statistics, settings.
5. Backend improvements: consistent API contracts, idempotent saves, validation, filtering, pagination, caching only where warranted.
6. Production engineering: broaden tests and CI/CD, dependency/security review, backups, recovery, observability and actual usage feedback. Essential security, tests and CI start at the foundation, not at the end.
7. Public portfolio demo on AWS: separate synthetic data, costs, security and architecture reviewed before approval; prepare interview-ready documentation.

## Engineering practices from the start

- **Version control and review:** focused branches, small PRs, clear acceptance criteria, independent review and owner-approved merge. Preserve reproducible test evidence.
- **Continuous integration (CI):** GitHub Actions builds and tests proposed changes; add practical formatting/linting, integration tests with isolated PostgreSQL, migration tests and dependency/security checks incrementally. Use least-privilege workflow permissions, no live provider secrets, and synthetic fixtures. Check hosted execution costs/limits and obtain approval for additional spending. Do not change branch protection or credentials without approval.
- **Continuous delivery (CD):** when packaging is ready, prepare a versioned, tested Docker image from the reviewed revision. Deployment remains a separately authorized action; no automatic production deployment. Verify image identity, health, restart behavior and rollback.
- **Secure configuration:** keep real secrets and personal data outside Git; commit safe examples only. Validate inputs, enforce authorization, keep dependencies current, and use Flyway for reproducible schema evolution.
- **Operational readiness:** add Docker and structured, redacted logging early; establish backup/restore and health checks before storing real data; add appropriate monitoring at deployment.
- **Learning:** explain the purpose and actual operation of each engineering practice as it is introduced. Prefer the smallest useful implementation over enterprise complexity.

## Feature-by-feature workflow

1. **Visualize:** locate affected components and request/data flow.
2. **Understand:** explain relevant concepts using actual repository code, starting from the owner's current knowledge.
3. **Design together:** define desired behavior and acceptance criteria; compare alternatives, tradeoffs, boundaries and impact on the architecture map. Owner participates in major decisions before implementation.
4. **Delegate:** Devin handles most implementation and repetitive work in small scoped PRs. Owner need not manually type every line.
5. **Explore:** walk through real diffs and code paths in VS Code; explain what changed and why, with source links.
6. **Verify:** run appropriate tests, debug a realistic failure, inspect actual results, and independently review the PR. Distinguish static inspection from runtime verification.
7. **Consolidate:** update architecture, project state and learning evidence; ask the owner to explain the flow in their own words. Offer a small independent coding/debugging task where it builds interview-relevant ability.

Do not confuse AI-generated code or passing tests with the owner's skill. Keep the owner involved without making them perform routine implementation. Progress in manageable slices; use practical examples, predictions, teach-back, active recall and periodic review. Do not turn each session into a long unrelated lecture.

## Career skill map

| Area | Core skills | Practical evidence |
| --- | --- | --- |
| Java foundations | OOP, interfaces, collections, generics, exceptions, streams, data structures and algorithms | Read/modify a small class, explain choices, solve independent coding exercises |
| Backend | Spring Boot, dependency injection, controllers/services/repositories, DTOs, validation, REST, HTTP/JSON, error handling | Trace and troubleshoot a real endpoint |
| Database | PostgreSQL, SQL, schema, joins, indexes, constraints, transactions, Hibernate/JPA, Flyway | Explain a schema and query; verify migrations and a transaction |
| Testing | JUnit, Mockito, integration tests, Testcontainers, test design | Write or explain a focused test; diagnose a failure |
| Security | Authentication vs authorization, JWT, BCrypt, sessions, OAuth concepts, OWASP, secrets, owner isolation | Explain trust boundaries and prove cross-user protection |
| Frontend | HTML/CSS, JavaScript/TypeScript, selected React or Angular framework, state, accessibility, HTTP | Trace a user action from UI to database and back |
| Engineering | Git, PRs, review, debugging, refactoring, architecture, design patterns, system design | Review a diff, explain a tradeoff and find a bug |
| Operations | Linux, networking, Docker, CI/CD, configuration, logging, metrics, backups, recovery | Run a service, interpret logs and verify restore |
| Cloud | AWS networking, IAM, compute/storage/database options, costs, secure deployment | Explain and demonstrate an approved isolated deployment |
| Advanced | Performance, caching, concurrency, distributed-system concepts | Apply only where useful; study separately when the project does not warrant a technology |

Do not add Kafka, Redis, Kubernetes or microservices merely for resume keywords. Use separate data-structure/algorithm and technical interview practice where MediaManager does not provide adequate coverage. Revisit relevant job requirements periodically rather than treating this list as a guarantee of employment.

### Learning levels

- 0 — Not assessed.
- 1 — Recognize: can identify the concept.
- 2 — Understand: can explain the concept and its role in MediaManager.
- 3 — Apply: can use it or troubleshoot a practical example.
- 4 — Independent: can implement or solve a relevant task and explain the result without AI assistance.

Record independent versus assisted answers and practical evidence. Do not mark a level based on feature completion alone. The target is interview-ready independent ability, not memorization of every source line.

## Session continuity

Read this plan and [PROJECT_STATE.md](PROJECT_STATE.md) at the start of every session. The plan answers where we are going and how we work; the state file answers where we are now and what comes next. Check current GitHub main and relevant PRs/issues against the state file. Update PROJECT_STATE.md after each meaningful session or change, with dated, verified results, exact code revisions, blockers, learning evidence and the next safe action. Do not rewrite this roadmap for routine progress. Keep the state concise; use Git history for prior snapshots. Introduce separate architecture, learning evidence and deployment documentation only when useful; link them from the state instead of duplicating information. Never infer mastery or runtime success from agent reports alone.

## Boundaries

MediaManager is a separate project. Do not modify other applications, development environments or autonomous pipelines. Reuse existing hosting only after read-only capacity and routing checks; isolate database, credentials, files, containers, networks, backups and ingress. Never publish secrets or private infrastructure details in this public repository. Require explicit owner approval for additional spending, production deployment, elevated permissions, credential changes, destructive operations and merges. Prefer small tested PRs, independently reviewed before merge. No automatic merge/deploy. No live infrastructure changes are authorized by this document.
