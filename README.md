# ATA Claude Skills

One shared place for ATA Engineering's Claude skills. The team edits the skills here, and every Claude account that installs this marketplace gets the updates.

The skills are grouped by department. Each department is its own plugin, so each person installs only the ones they need.

| Plugin | Department | Skills |
|---|---|---|
| `ata-str` | 01 Structural | coming soon |
| `ata-arch` | 02 Architecture | coming soon |
| `ata-bim` | 03 BIM Unit | coming soon |
| `ata-rd` | 04 R&D and AI | coming soon |
| `ata-general` | 05 General (everyone) | `ata-reports` (branded reports + PDF), `ata-slides` (animated decks) |

---

## 1. Install on a Claude account (one time, about 1 minute)

You need a paid Claude plan (Pro, Max, Team or Enterprise). You don't need a GitHub account.

1. Open Claude (web or desktop) and go to **Customize > Plugins**.
2. Under **Personal plugins**, click **+** and choose **Add marketplace**.
3. Paste this repo: `OWNER/ata-claude-skills` (replace OWNER with the GitHub username that holds this repo).
4. Open the marketplace and **Install** `ata-general` plus your department's plugin (`ata-str`, `ata-arch`, `ata-bim` or `ata-rd`).

That's it. The skills now work in chat, Cowork and Claude Code on that account.
Type `/` in a chat to see them, or just ask for "an ATA report" or "an ATA deck".

**Getting updates:** they sync automatically. If a change doesn't show up yet, open the plugin in Customize > Plugins and update it, or remove it and install it again.

---

## 2. Edit a skill (in the browser, no software needed)

You need a free GitHub account that the repo owner has added as a collaborator.

1. Open this repo on github.com.
2. Go to `skills/<NN-department>/skills/<skill-name>/SKILL.md` (for example `skills/05-general/skills/ata-reports/SKILL.md`) (or a file inside its `references/` folder).
3. Click the **pencil icon (Edit)**.
4. Make your change.
5. Click **Commit changes** and write a short note on what you changed, for example "ata-reports: new cover layout".

GitHub then checks the skill automatically. A **green tick** next to your commit means it's fine. A **red cross** means something is broken: open it to see the error, then fix it.

### Rules for editing
- **Don't break the header.** Every `SKILL.md` starts with this block:
  ```
  ---
  name: ata-reports
  description: ...
  ---
  ```
  `name` must stay the same as the folder name. `description` decides **when Claude uses the skill**, so be careful when you change it.
- **To replace a logo or background**, upload the new file with the **same file name** into `assets/brand/` using **Add file > Upload files**.
- **One change per commit**, with a clear message, so it's easy to undo.
- **Something broke?** Open the file, click **History**, find the last good version, and restore it.

---

## 3. Add a new skill

1. Go to your department's folder, for example `skills/01-str/skills/`, and click **Add file > Create new file**.
2. Name it `my-new-skill/SKILL.md`. Typing the `/` creates the folder.
3. Start the file with the header:
   ```
   ---
   name: my-new-skill
   description: What it does and when Claude should use it (one or two sentences).
   ---

   # My new skill
   Instructions for Claude...
   ```
4. Commit. Everyone who installed that department's plugin gets it on their next sync.

---

## 4. Repo layout

```
ata-claude-skills/
├── .claude-plugin/marketplace.json     ← list of departments (Claude reads this)
├── skills/
│   ├── 01-str/                         ← Structural
│   ├── 02-arch/                        ← Architecture
│   ├── 03-bim/                         ← BIM Unit
│   ├── 04-rd/                          ← R&D and AI
│   └── 05-general/                     ← company-wide
│       ├── .claude-plugin/plugin.json
│       └── skills/
│           ├── ata-reports/            ← SKILL.md + references/ scripts/ assets/
│           └── ata-slides/
├── scripts/check_skills.py             ← automatic check for broken edits
└── .github/workflows/check-skills.yml  ← runs the check on every change
```

There's no `version` in the `plugin.json` files on purpose. Every commit counts as a new update, so editors never need to bump a number.

Maintained by the Digital Transformation Department, ATA Engineering.

### Why each department folder has its own `skills/` folder inside
Claude reads each department as one installable package. The package's skills must sit in a folder named `skills/`. The other files in the department folder (`.claude-plugin/`) describe the package. To add a new department, copy an existing numbered folder, give it the next number (06-...), and add it to `.claude-plugin/marketplace.json`.
