# B-dsh Agent Manager

An **Agents** entry in the DeepSeek Harness sidebar — next to Plugins, Skills, and Automations — that opens one page for every agent (agent preset) the app can run. The same list also opens as an **Agents** tab in the conversation's top View bar and as an **Agents** page in the right sidebar, so you can choose where to look at it.

> **Status: draft, v0.3.0.** Shows the same facts as *Settings → Agent presets*, moved to the sidebar, plus each agent's plugin list and the **MCP servers** — the app-wide ones with live status, and the ones an agent brings itself. More management features come next.

## Why

The built-in agent preset page sits inside Settings, as a small dialog section. Custom agents such as Denobee sit beside the shipped modes with no room for detail. This plugin gives agents their own full page, the same way the Skills Browser does for skills.

## Where the list opens

| Where | How to get there |
| --- | --- |
| Left sidebar | **Agents** opens the full page in the main column. |
| Top View bar | Inside a conversation, pick the **Agents** tab in the View bar (beside Chat, Trajectory, Context, and Fleet). On a narrow window it may sit in the **More conversation views** menu. |
| Right sidebar | Open the right sidebar and pick **Agents** on its guide page. |

The same list appears in all three places. The conversation tab has a **Show in right sidebar** button, and the right-sidebar page has an **Open full page** button. Search text and expanded cards are separate in each open copy. A brand-new blank conversation hides the View tabs until its first message, and the main Agents page cannot open the right sidebar because that column needs an open conversation.

## What the page shows

- **Every declared agent**, in two groups: *Custom* (your own, such as Denobee) first, then *Built-in* (Standard, Chat, PTC, Minimal, Creator).
- **Name, id, and description** of each agent. Shipped modes use the same wording as the Settings page, in English or Chinese.
- **Which agent new tasks start with** — the *New task default* badge — and a **Set as new task default** button on the others. It writes the same setting the Settings page writes.
- **New task with this agent** — opens a new task that uses that agent, without changing the default.
- **Plugins (N)** — the plugin rows the agent is made of, with rows that are switched off or decided by a rule marked as such.
- **View configuration** — the agent's declared YAML, read-only, exactly as the Settings viewer shows it.
- **Failed to load** — a broken agent stays on the page with its error message, so you can see why.
- **A search field** over names, ids, and descriptions, plus **Refresh**.
- **Shared MCP servers (app-wide)** — every app-wide MCP server (added in Settings or registered by a plugin) with its live state: connected and how many tools, connecting, reconnecting, waiting for a credential, stopped, or turned off, with the last error when there is one. A stopped server has a **Restart** button.
- **MCP servers bound to an agent** — the recommended setup: an agent that composes its own MCP client rows gets an *MCP (N)* badge and a list of those servers on its card; in its plugin list those rows are tagged *MCP*.

## How it reads agents

Everything comes from the running Harness's `agentPresets` and `mcpManager` services; there is no second copy.

| Route | Purpose |
| --- | --- |
| `GET /agent-manager/list` | The roster (`remoteExportList`), the default flag, each agent's plugin rows (`compositionInventory`), and its own MCP client rows with their server names (read from its declared YAML) |
| `GET /agent-manager/read?id=…` | One agent's declared YAML (`readDocument`) |
| `POST /agent-manager/default` | Make one agent the new-task default (settings namespace `agent-preset-registry`, field `selectedDefault`) |
| `GET /agent-manager/mcp` | App-wide MCP servers and their live status (`mcpManager.list`) |
| `POST /agent-manager/mcp/restart` | Restart one app-wide server (`mcpManager.restart`) — replaces its instance and resets its reconnect budget |

The page lists MCP servers; it does not add or edit them. Adding a server stays in Settings (or a plugin), so a web page can never define a command to run.

All of them require the custom header `x-dsh-agent-manager: 1`; ordinary web pages cannot send it without a CORS preflight.

## Install

The package is a DSH bundle: its `cordis.patch.yml` inserts one row, and that row carries both halves (the `dsh.client` declaration loads `client.js` in the browser).

```bash
git clone https://github.com/ML-hub476/dsh-b-agent-manager.git ~/dsh-b-agent-manager
dsh plugin --profile desktop add link:$HOME/dsh-b-agent-manager
```

(Use your own profile name if it is not `desktop`.) Or: Settings → Plugins → Add plugin → local directory → this folder. Reload the Web page once so the browser picks up the new client bundle.

## Files

| File | Role |
| --- | --- |
| `index.js` | Host half: the five `/agent-manager/*` routes |
| `client.js` | Browser half: the sidebar entry, the page, and its copy |
| `smoke-client.mjs` | Smoke test for the browser half's registrations (not shipped) |
| `cordis.patch.yml` | Bundle patch inserting the row |
| `locale/*.json` | Display metadata for the Plugins page |
| `icon.svg` | Bundle artwork |

## Uninstall

Remove the bundle from the profile (Plugins page → Remove). Nothing outside the profile is written, except the new-task default if you changed it.

## License

MIT © 2026 Bing Dai
