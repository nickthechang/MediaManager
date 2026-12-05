# MediaManager — Development and learning plan

Status: owner-selected working approach, 2026-12-04. The proposed tools and phase-zero setup are not yet installed or verified. This document is the durable project reference; update it deliberately when the owner changes direction.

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

## Phase 0 — visual and educational foundation (next)

Before resuming feature or deployment implementation:
- [ ] Inspect current main and confirm the existing repository state and backlog.
- [ ] Confirm VS Code and Java development tooling; establish a separate local or remote MediaManager workspace.
- [ ] Establish a small version-controlled Structurizr/C4 model and local viewing instructions. Model verified existing components separately from planned frontend/deployment.
- [ ] Establish a GitHub project roadmap (or use existing issues if Projects is unavailable). Avoid duplicate issues.
- [ ] Create a current-state record, architecture source links, and learning skill/evidence tracker.
- [ ] Walk through the existing application with the owner: entry point, security filter, controller, service, repository, entity, database, and provider integrations. Start at the big picture and zoom in.
- [ ] Establish a baseline of the owner's understanding through short practical explanations; do not assume mastery from prior exposure.
- [ ] Review the map together and agree on the first bounded implementation task.

Issue #8 is the existing deployment baseline assignment, to resume after this foundation. Issues #1–#7 are existing feature/testing backlog; inspect their current state before work. Do not duplicate or automatically admit them to an autonomous paid pipeline.

## Product delivery roadmap

1. Phase 0: visual architecture and learning workspace.
2. Reproducible backend: compile, test, repair fresh database migrations/configuration, verify core user flows and security.
3. Private Dell deployment: isolated Docker stack, PostgreSQL, persistent storage, private HTTPS, health checks, verified restart and recovery. Keep deployment behind explicit owner approval.
4. Responsive frontend: discovery, library, media detail, diary, dashboard/statistics, settings.
5. Backend improvements: consistent API contracts, idempotent saves, validation, filtering, pagination, caching only where warranted.
6. Production engineering: broader tests, secure CI/CD, dependency/security review, backups, recovery, observability and actual usage feedback. Essential security and tests start in phase 2, not at the end.
7. Public portfolio demo on AWS: separate synthetic data, costs, security and architecture reviewed before approval; prepare interview-ready documentation.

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

At the beginning of every session, read this plan and the latest project state, inspect current GitHub main, open PRs and issues when relevant, and confirm the next milestone. Do not assume prior agent reports are verified. At the end of a meaningful change, record exact commit/PR, test results, architecture impact, learning evidence, blockers, decisions and next action. Proposed files: docs/PROJECT_STATE.md, docs/ARCHITECTURE.md, docs/LEARNING_PROGRESS.md, docs/DEPLOYMENT.md. Create them as part of the relevant approved milestone; their existence is not implied here.

## Boundaries

MediaManager is a separate project. Do not modify other applications, development environments or autonomous pipelines. Reuse existing hosting only after read-only capacity and routing checks; isolate database, credentials, files, containers, networks, backups and ingress. Never publish secrets or private infrastructure details in this public repository. Require explicit owner approval for additional spending, production deployment, elevated permissions, credential changes, destructive operations and merges. Prefer small tested PRs, independently reviewed before merge. No automatic merge/deploy. No live infrastructure changes are authorized by this document.
