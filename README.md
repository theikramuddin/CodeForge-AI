<<<<<<< HEAD
# CodeForge AI — Click repository implementation scaffold

This is the first runnable engineering scaffold for Innodata AI Hackathon Track 1.
It is designed for the approved `pallets/click` repository and Harbor 0.25.x.

## Requirements
- Python 3.10+
- Git
- Docker running
- Harbor 0.25.x available as `harbor`
- Network access to clone Click and install its dependencies

## Install
```bash
python -m venv .venv
# Windows: .venv\\Scripts\\activate
# macOS/Linux: source .venv/bin/activate
python -m pip install -e .
```

## 1. Pin a stable Click release
Inspect published tags:
```bash
git ls-remote --tags --refs https://github.com/pallets/click.git
```
Choose a published stable release, then:
```bash
codeforge init --tag <VERIFIED_RELEASE_TAG>
```
This records the actual full 40-character SHA in `config/project.toml`.
Do not use a moving `main` branch or invent the SHA.

## 2. Verify baseline
```bash
codeforge baseline
```
Runs `python -m pip install -e .` and `python -m pytest -q`.
The pipeline stops if the original tests fail.

## 3. Analyse source
```bash
codeforge analyze
```
Writes an AST inventory of Click source modules, classes, functions and test files.
This is not proof of novelty.

## 4. Draft five task concepts
```bash
codeforge draft-tasks
```
The five JSON briefs are candidate ideas only. Audit the pinned source, docs,
changelog and tests before accepting them. Tasks must be new feature work, not bug fixes.

## 5. Complete five Harbor task folders
Create `tasks/task-01` through `tasks/task-05` with:
```text
instruction.md
solution/solution.patch
tests/fail_to_pass.json
tests/pass_to_pass.json
tests/run-tests.sh
tests/test_feature.py
environment/Dockerfile
task.toml
```
Feature tests must fail on untouched baseline and pass with the reference patch.
Regression tests must pass both before and after the patch.
Use Click's Python/pytest environment.

The exact `task.toml` schema and test runner conventions must be checked against
the installed Harbor 0.25.x documentation/examples. Harbor is the final validator;
do not assume an unverified TOML schema.

## 6. Package and validate
```bash
codeforge package
codeforge validate
```
The validation command runs the event-specified `nop` and `oracle` Harbor commands
for each task. Inspect rewards and logs; do not claim success without evidence.

## Current status
Implemented: clone/pin, clean checkout check, baseline install + pytest, AST inventory,
five draft task briefs, task-folder completeness check, Harbor command orchestration.

Not yet implemented: automated novelty proof, LLM feature/task generation, reference
patch generation, independent feature test generation, confirmed Harbor schema mapping,
and successful five-task nop/oracle results.

Run untrusted code only in Docker; do not place API keys in task packages.
=======
# CodeForge AI — React prototype

A component based React application for the CodeForge AI coding task factory prototype.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`.

## Project structure

```text
src/
  components/
    ChallengeCard.jsx
    Sidebar.jsx
    Topbar.jsx
    Pages.jsx
  data/
    challenges.js
  App.jsx
  main.jsx
  styles.css
index.html
package.json
vite.config.js
```

The repository analysis, challenge generation and validation flows are prototype simulations. They do not clone repositories, call an LLM, or execute code.
>>>>>>> 5091563d36f2174b480ac79814a224b6bdae2316
