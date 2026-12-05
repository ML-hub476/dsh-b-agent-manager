# B-dsh Agent Manager

An **Agents** entry in the DeepSeek Harness sidebar — next to Plugins, Skills, and Automations — that opens one page for every agent (agent preset) the app can run.

> **Status: draft, v0.1.0.** This first version shows the same facts as *Settings → Agent presets*, moved to the sidebar, plus each agent's plugin list. More management features come next.

## Why

The built-in agent preset page sits inside Settings, as a small dialog section. Custom agents such as Denobee sit beside the shipped modes with no room for detail. This plugin gives agents their own full page, the same way the Skills Browser does for skills.

## What the page shows

- **Every declared agent**, in two groups: *Custom* (your own, such as Denobee) first, then *Built-in* (Standard, PTC, Minimal, Creator).
- **Name, id, and description** of each agent. Shipped modes use the same wording as the Settings page, in English or Chinese.
- **Which agent new tasks start with** — the *New task default* badge — and a **Set as new task default** button on the others. It writes the same setting the Settings page writes.
- **New task with this agent** — opens a new task that uses that agent, without changing the default.
- **Plugins (N)** — the plugin rows the agent is made of, with rows that are switched off or decided by a rule marked as such.
- **View configuration** — the agent's declared YAML, read-only, exactly as the Settings viewer shows it.
- **Failed to load** — a broken agent stays on the page with its error message, so you can see why.
- **A search field** over names, ids, and descriptions, plus **Refresh**.

## How it reads agents

Everything comes from the running Harness's `agentPresets` service; there is no second copy.

| Route | Purpose |
| --- | --- |
| `GET /agent-manager/list` | The roster (`remoteExportList`), the default flag, and each agent's plugin rows (`compositionInventory`) |
| `GET /agent-manager/read?id=…` | One agent's declared YAML (`readDocument`) |
| `POST /agent-manager/default` | Make one agent the new-task default (settings namespace `agent-preset-registry`, field `selectedDefault`) |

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
| `index.js` | Host half: the three `/agent-manager/*` routes |
| `client.js` | Browser half: the sidebar entry, the page, and its copy |
| `cordis.patch.yml` | Bundle patch inserting the row |
| `locale/*.json` | Display metadata for the Plugins page |
| `icon.svg` | Bundle artwork |

## Uninstall

Remove the bundle from the profile (Plugins page → Remove). Nothing outside the profile is written, except the new-task default if you changed it.

## License

MIT © 2026 Bing Dai
