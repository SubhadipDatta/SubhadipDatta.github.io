---
title: "Research Studio Skills (v0.4.0-beta.1): Evidence-Tracked AI Workflows, Cross-Host Compatibility, and NVIDIA NIM Integration in OpenCode Desktop"
description: "A technical and methodological guide to Research Studio Skills v0.4.0-beta.1—covering its 25-skill scientific taxonomy, installation, Plan/Build workflows, empirical beta benchmarks, host compatibility, and step-by-step NVIDIA NIM API configuration for OpenCode Desktop."
pubDate: 2026-12-17
author: "Subhadip Datta"
categories: ["Geospatial AI & ML", "Tutorials & Guides", "Research & Reviews"]
tags: ["Research Studio Skills", "OpenCode", "NVIDIA NIM", "Scientific Writing", "Reproducible Research", "AI Agents", "MIT Open Source"]
readTime: "8 min read"
baseViews: 0
draft: false
---

## Abstract

General-purpose AI coding and research assistants frequently lose evidentiary traceability across multi-step scientific work: citations merge with unverified leads, statistical figures lose units and sample bounds between analysis and visualization, and exploratory runs fail to document inclusion/exclusion criteria. [**Research Studio Skills**](https://github.com/SubhadipDatta/research-studio-skills) (**current release: `v0.4.0-beta.1`**, MIT License) addresses this methodological gap with **25 portable, domain-scoped skill workflows** paired with optional local verification utilities and ethics checkpoints. This technical note outlines the architectural rationale behind the suite, summarizes its empirical beta evaluation (`52/52` offline verification checks; `30/30` collection-wide skill selections in OpenCode `2.6.1`), details installation and **Plan/Build** execution, explains cross-host portability alongside why **OpenCode** is the primary recommended environment, and documents how to generate an **NVIDIA NIM** API key (`nvapi-...`) and configure it inside **OpenCode Desktop**.

---

## 1. Epistemic Motivation: What Problem Research Studio Solves

In computational science, geospatial analysis, and systematic literature synthesis, errors rarely arise from syntax alone; they accumulate at **workflow boundaries**:

1. **Unverified Literature Retrieval:** A query requesting *"five recent peer-reviewed WRF studies indexed in Scopus"* commonly yields author pages, duplicate preprints, and unindexed abstracts alongside eligible papers. Presenting provisional links as verified citations corrupts downstream synthesis. Research Studio enforces an explicit screening ledger where eligible studies are separated from *pending* or *excluded* records with documented reasons (e.g., missing full text, incomplete date, or unconfirmed indexing).
2. **Unit, Coordinate, and Scale Drift:** Satellite-derived Land Surface Temperature (LST) gets conflated with near-surface street-level air temperature, raster sample sizes lose cloud-masking context, or figures detach from the script that generated them. Separating analysis (`data-analysis`, `geospatial-intelligence`) from narrative drafting (`research-writing`) and independent verification (`scientific-review`, `code-review`) keeps assumptions auditable at every handoff.
3. **Ethics and Governance Silos:** Research ethics, attribution, and human-rights safeguards are often treated as post-hoc checklists. In `v0.4.0-beta.1`, the **`ethics-human-rights`** workflow connects all 25 modules—guiding choices such as holding identifiable interview material from public release or masking household-level coordinates before spatial mapping—while respecting that AI tooling cannot replace institutional ethics approval or legal counsel.

> **Core design principle:** Skills guide model behavior and organize evidence; they do not grant database/paywall credentials, access Google Scholar or Scopus APIs directly, or certify scientific truth. Expert verification of primary sources remains mandatory.

---

## 2. System Architecture and the 25-Skill Taxonomy

Research Studio groups capabilities that share the same domain inputs and epistemic checks, while keeping generation separate from independent audit:

| Failure Mode | Paired Skills | Auditable Artifact / Safeguard |
|---|---|---|
| Broad prompt yields an unrepeatable literature search | `research-planning`, `research-discovery` | Defined research question, inclusion criteria, dated search log |
| Unread tables or duplicate records skew synthesis | `document-intelligence`, `literature-review` | Page/table coverage ledger, PRISMA counts, deduplicated evidence set |
| Draft overstates causal or statistical support | `scientific-review`, `research-writing` | Counterevidence audit, bounded claims, source locators & DOI checks |
| Maps/datasets omit units, CRS, or uncertainty | `data-analysis`, `geospatial-intelligence` | Explicit spatial filters, uncertainty notes, cloud/sensor checks |
| Research code runs once but breaks in a new environment | `software-engineering`, `code-review`, `iot-engineering`, `ai-ml-engineering` | Reproduction steps, regression tests, sensor/model evaluation checks |
| Decision brief relies on untested financial assumptions | `market-research`, `decision-analysis` | Competitor evidence, cost basis, sensitivity/breakeven thresholds |
| Visuals or short films detach from underlying measurements | `design-visualization`, `documentary-production`, `animation-motion` | Source-labeled cuts, shot/consent logs, editable graphics |
| Equations/simulations mix reference frames, forces, or bases | `mathematical-methods`, `physics-modeling`, `astronomy-dynamics`, `classical-engineering`, `quantum-computing` | Unit/epoch invariants, independent recalculation, basis conventions |
| Biological/observational studies ignore confounding | `bioinformatics-genomics`, `humanities-research` | Batch/donor controls, chronology, edition and source-dependence checks |
| Harm, attribution, or release risks at any handoff | `ethics-human-rights` | Affected actors, required evidence, safer alternative, remedy path |

In addition to plain Markdown `SKILL.md` instructions (each bundled with `LICENSE` and `references/credits.md` across a **70-file upstream source register**), the repository provides optional Python validation/rendering helpers and a local OpenCode v2 plugin (`integrations/opencode/research-studio.js`) for skill suggestion and permission-checked HTML lookup (`literature_scan`).

---

## 3. Beta Verification Record (`v0.4.0-beta.1`) and Measured Limits

Empirical claims in `v0.4.0-beta.1` are documented in the repository's [test record](https://github.com/SubhadipDatta/research-studio-skills/blob/main/docs/BENCHMARKS.md) rather than asserted qualitatively:

- **Offline Packaging & Logic Suite:** `52/52` automated Python, Node routing, and HTML fixture checks passed; all `25` exported standalone ZIPs (`99` managed files) verified by hash and attribution checks.
- **OpenCode v2.6.1 Selection Probes (Windows, NVIDIA Qwen `qwen4-35b-a3b`):**
  - **Initial 8 scenarios (Plan & Build):** `16/16` expected skill selections (median `6.58 s`).
  - **Revised 10 scenarios (added attribution/adapted-figure cases):** `20/20` selections (median `5.55 s`).
  - **Collection-wide alternating Plan/Build diagnostic:** `30/30` matches covering all `25` skills plus `2` negative controls that stayed inactive (median `5.10 s`, slowest `48.89 s`).
- **Observed Limitations (Important for Scientific Rigor):**
  - Selection counts measure **whether the model loaded the right workflow**, not legal or scientific perfection.
  - Even with skills loaded, smaller or fast hosted models can occasionally generalize regulatory scope or omit missing screening criteria unless explicitly audited via `scientific-review` and local helper checks.
  - `literature_scan` queries permitted public HTML pages and **cannot** bypass paywalls or provide authenticated Scopus/Web of Science/Google Scholar indexing coverage.

---

## 4. Platform Compatibility: Supported Hosts and Why OpenCode Is Encouraged

Every workflow directory follows the open **Agent Skills** (`SKILL.md`) specification, making the Markdown instructions portable across modern desktop, IDE, CLI, and web assistants:

| Platform / Host | Installation Method | Live Status in `v0.4.0-beta.1` |
|---|---|---|
| **OpenCode Desktop & CLI** *(Recommended)* | Grouped install (`Research Studio/...`) + optional `AGENTS.md` & `research-studio.js` | **Actively tested** on Windows (`v2.6.1`, Plan & Build, NVIDIA Qwen); macOS/Linux paths documented |
| **Claude Code** | Individual folders in `.claude/skills` or `~/.claude/skills` | Portable interface documented |
| **Claude.ai / Claude Desktop** | Per-skill ZIP upload (`python tools/install.py export --out dist`) | ZIP packaging verified locally |
| **ChatGPT** | Skills upload in eligible Business/Enterprise/Edu/Healthcare workspaces | Portable upload format documented |
| **Qwen Code** | Individual folders in `.qwen/skills` or `~/.qwen/skills` | Destination documented (`/skills`) |
| **Codex (CLI / IDE / Desktop)** & **Antigravity** | Individual folders in `.agents/skills` or `~/.agents/skills` | Destination documented |
| **VS Code (Copilot)**, **Gemini CLI**, **Cursor** | `.github/skills`, `.gemini/skills` (`~/.gemini/skills`), `.cursor/skills` | Destinations documented |

### Why OpenCode Is Encouraged Over Other Clients
While the 25 Markdown skills work cleanly across all hosts above, **OpenCode** receives first-class architectural support for three practical reasons:
1. **Strict Separation of `Plan` and `Build` Modes:** You can design methodology, screening rules, and risk boundaries in **Plan** mode (read-only) before authorizing file writes, code execution, or background web retrieval in **Build** mode.
2. **Grouped Discovery Without Pollution:** OpenCode discovers all 25 workflows neatly under a single `Research Studio/` group (`%USERPROFILE%\.config\opencode\skills\Research Studio` on Windows; `~/.config/opencode/skills/Research Studio` on macOS/Linux) while keeping unrelated custom skills untouched.
3. **Optional Routing Hook & `literature_scan`:** Only OpenCode v2 runs `integrations/opencode/research-studio.js`, which maps natural-language prompts cleanly in Plan/Build, filters generic websearch overrides on recognized literature queries when `webfetch` is available, and exposes verified skill-activation traces (`opencode api GET /api/skill`).

---

## 5. Installation & Reproducible Usage

### Step 1: Clone and Validate the Repository
Requires **Python 3.11+** only for validation, installation, exports, and optional local scripts (the core `SKILL.md` prompts require zero runtime dependencies):

```sh
git clone --branch main https://github.com/SubhadipDatta/research-studio-skills.git
cd research-studio-skills
python tools/install.py validate
```

*(On Windows, substitute `py -3` if `python` is not aliased.)*

### Step 2: Install into OpenCode (Global or Project-Scoped)
```sh
# Install all 25 skills into your OpenCode config directory and verify file hashes
python tools/install.py install
python tools/install.py check

# Optional (recommended on a fresh OpenCode v2 setup): enable automatic Plan/Build routing
python tools/install.py routing
python tools/install.py check-routing
```

- **Project-only installation:** Pass `--parent .opencode/skills` to `install`/`check` from your workspace directory instead of installing globally.
- **Other folder-based hosts (Claude Code, Codex, Antigravity, Gemini CLI, Qwen Code, Cursor, VS Code):** Copy the **individual** skill folders (e.g., `skills/research-discovery`) directly into that host's skills directory without an outer `Research Studio` wrapper folder.
- **Claude.ai / ChatGPT ZIP upload:** Run `python tools/install.py export --out dist` to generate 25 verified, self-contained ZIP archives (each retaining `SKILL.md`, `LICENSE`, and `references/credits.md`).

Reload OpenCode (`opencode reload` or restart Desktop) and confirm skill discovery in PowerShell if desired:

```powershell
(opencode api GET /api/skill | Out-String | ConvertFrom-Json).data.id
```

### Step 3: Everyday Usage in Plan and Build
- **In `Plan` Mode (Design & Protocol):**
  > *"Plan a literature search for cooling from urban ponds in India since 2020. I need peer-reviewed evidence, a separate Scopus check, conflicting studies, and a repeatable update process."*
- **In `Build` Mode (Execution & Verification):**
  > *"Run the permitted searches in the background. Track each query and accessible result page. Keep abstract-only findings separate. Show missing evidence and verify every DOI used in the synthesis."*

If a model skips a skill on a narrow task, invoke the skill ID explicitly (e.g., *"Use `scientific-review` and `data-analysis` to audit this raster script"*).

---

## 6. Generating an NVIDIA NIM API Key and Adding It to OpenCode Desktop

Because Research Studio v0.4.0-beta.1 was benchmarked against **NVIDIA-hosted Qwen** (`qwen4-35b-a3b`) through NVIDIA's OpenAI-compatible NIM endpoint, OpenCode pairs well with a free **NVIDIA Developer** API key.

### A. Generate Your `nvapi-...` Key on NVIDIA Build
1. Visit **[build.nvidia.com](https://build.nvidia.com/)** and sign in (or create a free NVIDIA Developer account).
2. Open any model page in the catalog (or open your profile menu in the top-right corner → **Settings → API Keys**).
3. Click **Get API Key** / **Generate API Key**.
4. Copy the generated token immediately (it begins with **`nvapi-`** and is shown only once). Never commit this key to any repository or paste it inside skill files.

### B. Option 1 — Configure via OpenCode Desktop UI
1. Launch **OpenCode Desktop** and open **Settings → Providers**.
2. Click **Add Provider** (or **Show More Providers**) and choose **NVIDIA NIM** (or **OpenAI-compatible**).
3. Set the Base URL to **`https://integrate.api.nvidia.com/v1`** (if prompted) and paste your **`nvapi-...`** key into the API key credential field.
4. Save, then open **Manage Models** to enable the specific NVIDIA NIM model ID you want available in Plan and Build sessions.

### C. Option 2 — Configure via `opencode.json` (Shared CLI + Desktop Config)
OpenCode Desktop and OpenCode CLI share the same user configuration file (`%USERPROFILE%\.config\opencode\opencode.json` on Windows, or `~/.config/opencode/opencode.json` on macOS/Linux). Storing the key in an environment variable (`NVIDIA_API_KEY`) keeps secrets out of plain config files:

```powershell
# Windows PowerShell (persist for current user, then restart OpenCode Desktop)
[Environment]::SetEnvironmentVariable("NVIDIA_API_KEY", "nvapi-YOUR_KEY_HERE", "User")
```

```json
{
  "$schema": "https://opencode.ai/config.json",
  "provider": {
    "nvidia": {
      "npm": "@ai-sdk/openai-compatible",
      "name": "NVIDIA NIM",
      "options": {
        "baseURL": "https://integrate.api.nvidia.com/v1",
        "apiKey": "{env:NVIDIA_API_KEY}"
      },
      "models": {
        "qwen/qwen4-35b-a3b": {
          "name": "NVIDIA Qwen (OpenCode benchmarked model)"
        }
      }
    }
  }
}
```

*(Replace the key under `"models"` with the exact model identifier shown on `build.nvidia.com` for the model you want to run, such as `qwen/qwen4-35b-a3b` or `meta/llama-3.1-70b-instruct`.)*

---

## 7. Version Status & Where to Report Issues

- **Current Beta Version:** **`v0.4.0-beta.1`** (`MIT` License)
- **Repository:** [github.com/SubhadipDatta/research-studio-skills](https://github.com/SubhadipDatta/research-studio-skills)
- **Report Bugs, Routing Misses, or Compatibility Feedback:** Open an issue at [**github.com/SubhadipDatta/research-studio-skills/issues**](https://github.com/SubhadipDatta/research-studio-skills/issues).

Per [CONTRIBUTING.md](https://github.com/SubhadipDatta/research-studio-skills/blob/main/CONTRIBUTING.md), please include:
1. Your **host and version** (e.g., OpenCode Desktop `2.6.1`, Claude Code, Codex) and OS.
2. Whether you ran in **Plan** or **Build** mode.
3. A **minimal synthetic example** showing the expected skill and observed output.
4. *(Important)* Strip all personal paths, `nvapi-...` credentials, raw model traces, and unpublished/private research data before posting publicly; report security issues privately to the repository maintainer.
