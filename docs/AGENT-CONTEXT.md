# Agent context

`AGENTS.md` is the instruction file for this repo. Claude, Grok, and Gemini do not all open that name on their own. The other files at the repo root are shims: one line that imports `AGENTS.md`, nothing else, except the hub's `CLAUDE.md`, which keeps longer operating notes after the import.

`AGENTS.md` is the [agents.md](https://agents.md/) filename. It is a shared place to write instructions. It is not a loader. Each tool still decides what it reads. Checked 2026-12-11.

## What each tool reads by default

**Claude Code** (2.1.277 and later). Setting `claude-md-or-agents-md`, which is the default. Claude reads `AGENTS.md` only when the working directory and its parents have none of `CLAUDE.md`, `.claude/CLAUDE.md`, or `CLAUDE.local.md`. If one of those exists, Claude skips `AGENTS.md` unless that file imports it with `@AGENTS.md`. `~/.claude/CLAUDE.md` does not block `AGENTS.md`. Some sessions still cannot read `AGENTS.md` (the built-in plugin disabled, or a version before 2.1.281 on Bedrock or with telemetry off). The import covers those. Source: [How Claude remembers your project](https://code.claude.com/docs/en/memory), and the [2.1.277 changelog](https://claude.com/changelog/claude-code-reads-agents-md) (18 September 2026).

**Grok, including Cursor Grok.** The terminal and the Agents window both read a root `AGENTS.md`. The terminal also reads, in the same directory, `CLAUDE.md`, `CLAUDE.local.md`, `Agents.md`, `AGENT.md`, and `Claude.md`, and it loads every match, not the first one. A nested `AGENTS.md` wins on a conflict with a parent. The Agents window also reads `.cursor/rules/*.mdc`. The terminal does not read `.mdc` files. Sources: [AGENTS.md (terminal)](https://docs.grok.com/build/features/project-rules) (8 December 2026), [Rules (Agents window)](https://docs.grok.com/build/agents-window/rules) (9 December 2026).

**Gemini CLI.** The default context filename is `GEMINI.md` only. `AGENTS.md` is not in that default. Two pulls to add it were closed without merging. A repo can name more files with `context.fileName` in settings; this repo does not, because that setting lives with the user. `GEMINI.md` can import another file. `@./AGENTS.md` on its own line is the same-directory form, and the import processor inlines it. Sources: [GEMINI.md](https://geminicli.com/docs/cli/gemini-md/) (18 June 2026), [Memory Import Processor](https://geminicli.com/docs/reference/memport/), and `DEFAULT_CONTEXT_FILENAME` in [memoryTool.ts](https://github.com/google-gemini/gemini-cli/blob/main/packages/core/src/tools/memoryTool.ts).

**Antigravity** (app, CLI, IDE). Reads `AGENTS.md` and `GEMINI.md` from the workspace and from parents up to the repo root, both always on, and combines them. `@./AGENTS.md` is a path reference, not an inline copy. The inline form is `@[label](path)`. A `GEMINI.md` that repeated `AGENTS.md` would be sent twice. Source: [Rules](https://antigravity.google/docs/rules/).

**Gemini Code Assist.** Agent mode in VS Code uses the Gemini CLI, so it loads `GEMINI.md` and the CLI import. IntelliJ reads a root `GEMINI.md` or `AGENT.md` as the file body. Its `@FILENAME` include is a manual chat gesture, not a startup import. The shim stays one line anyway. Do not paste a second copy to cover IntelliJ. Source: [Use the Gemini Code Assist agent mode](https://docs.cloud.google.com/gemini/docs/codeassist/use-agentic-chat-pair-programmer) (10 December 2026).

## The files

| File | What it holds |
| --- | --- |
| `AGENTS.md` | The shared instructions. An agent that sees only this file still knows the machine rule (`/Users/key/Code/StudyHub` only; no other Mater Dev repo without Key's permission), where a new experiment is stored, the viewing rules, where `docs/LESSON-STANDARD.md` is, and that What Is Love is not started until Key agrees. |
| `CLAUDE.md` | First line is `@AGENTS.md`. In this hub, operating notes that are not copied into `AGENTS.md` follow that line. In an experiment folder inside study-hub_projects, and in `immersive-experience-craft`, the file is only that line. |
| `GEMINI.md` | Only `@./AGENTS.md`. |

Do not add a copy of `AGENTS.md` under `.cursor/rules/`, `.grok/rules/`, or `.agents/rules/`. Grok and Antigravity already read `AGENTS.md`. A second copy is a second copy.

## When the hub changes

Edit `AGENTS.md` when the change is a rule every agent has to follow: the machine rule, how work is viewed, the lesson standard, a project that is not started, or where the craft repo lives.

Edit `CLAUDE.md` when the change is one of its operating notes. Leave `@AGENTS.md` as the first line. Do not move those notes into `AGENTS.md`.

A new experiment is a folder in `/Users/key/Code/StudyHub/projects`, the one repo https://github.com/MaterDev/study-hub_projects. It does not get its own GitHub repo, and it is not stored inside the digital-mandir folder. A Digital Mandir's own code is `projects/digital-mandir`. When that folder has instruction files, they are an `AGENTS.md`, a `CLAUDE.md` of `@AGENTS.md`, and a `GEMINI.md` of `@./AGENTS.md`. It does not receive a copy of this hub's operating notes. The craft repo is not a Study Hub skills repo. It keeps the same two shims, and its own copy of this rule in `agent/HOW-IT-IS-PICKED-UP.md`.

## When a tool changes its loader

Re-read the docs above, then update this file, the shims in this repo, the same shims in `immersive-experience-craft`, and the same shims in study-hub_projects, in the same change. Drop a shim the tool no longer reads. Add a shim only when a tool will not see `AGENTS.md` without it, and keep that shim to an import. Do not delete `CLAUDE.md` so that Claude will "just read `AGENTS.md`". A session that cannot read `AGENTS.md` still needs the import, and a `CLAUDE.md` with no import hides `AGENTS.md` from Claude. Do not add a `CLAUDE.local.md` in a project that has no import: that file counts as the blocker.
