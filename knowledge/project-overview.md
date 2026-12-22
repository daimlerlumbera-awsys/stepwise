# STEPWISE: Project Overview

## What it is
AI-assisted development coach: takes a requirement and an existing
repository, guides implementation one verified step at a time, and
adapts the plan. Not just a prompt library or code generator.

Users: developers, especially juniors, students and new hires.

## Core workflow
1. Set up project (repository, requirement, constraints)
2. Analyse the repository
3. Plan ordered tasks with dependencies and acceptance criteria
4. Generate a copyable prompt per task
5. Verify with Git changes and tests/checks
6. Replan: continue, retry, revise or add tasks

## MVP (must have)
Project setup, requirement input, repository scanner, planning engine,
prompt generator, verification engine, persistent state, adaptive
planning, progress dashboard.

## Not in MVP (stretch)
AI provider integrations, automatic execution, team collaboration,
usage analytics.

## Proposed technical choices (TO CONFIRM)
- Local web app: Next.js, TypeScript, Tailwind CSS
- Git CLI and Node.js filesystem APIs
- Local JSON/Markdown storage in .stepwise/
- Copy-paste prompts; AI provider undecided

<!-- ## Judging
Real-world impact 40%, aha factor 30%, ease of setup 20%,
audience impact 10%. -->

## Current status (Update as development goes)
- Successfully created the next.js framework
- Created the empty page.tsx files for the frontend