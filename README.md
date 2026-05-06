This repository is organized around a single CLI harness built on top of the pi.dev tooling.

**Key points**

- **Single CLI harness:** Operate the system via the `pi.dev` CLI. The CLI is the canonical entrypoint for starting agents, orchestration, and lifecycle management — not the Next.js app.
- **Frontend agent autonomy:** The frontend agent (launched from the CLI) autonomously clones and prepares target repositories and local workspaces. Cloning and workspace orchestration are performed by the agent process, not by the Next.js UI.
- **Next.js role:** The Next.js app in this repo provides a developer-facing UI and debugging surface only. It is optional for agent operation and does not handle repository cloning or agent orchestration.

## Quick start (CLI-first)

- Install or expose the `pi.dev` CLI according to your local setup.
- Start the CLI harness to run the frontend agent and orchestrator (see your local `pi.dev` docs or toolkit for exact subcommands).

If you want to launch only the UI for local inspection, run the usual Next.js dev server:

```bash
npm run dev
# or pnpm/yarn equivalent
```

But remember: the single source of truth for runtime behavior and autonomous cloning is the `pi.dev` CLI and the agents it starts.

## How it works (short)

- `pi.dev` CLI starts the harness and spawns the frontend agent.
- The frontend agent autonomously clones repositories, sets up local workspaces, and executes tasks.
- The Next.js UI connects to the running agent(s) to display status, logs, and controls.

For more details on `pi.dev` usage, see the pi.dev documentation or your project's `docs/` folder.
