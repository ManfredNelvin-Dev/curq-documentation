# CURQ Documentation

Comprehensive technical and operational documentation for the CURQ business suite. Built with [Sphinx](https://www.sphinx-doc.org/), [MyST Parser](https://myst-parser.readthedocs.io/) (Markdown), [Diátaxis Framework](https://diataxis.fr/), and [`sphinx-multiversion`](https://holzhaus.github.io/sphinx-multiversion/master/).

---

## Table of Contents

1. [Prerequisites](#1-prerequisites)
2. [Quick Start & Environment Setup](#2-quick-start--environment-setup)
3. [Documentation Architecture (Diátaxis Framework)](#3-documentation-architecture-diátaxis-framework)
4. [Adding a New Module](#4-adding-a-new-module)
5. [Authoring & Quality Guidelines](#5-authoring--quality-guidelines)
   * [5.1 Prerequisites Formatting](#51-prerequisites-formatting)
   * [5.2 Settings and Fields Standard](#52-settings-and-fields-standard)
   * [5.3 Cross-Referencing](#53-cross-referencing)
   * [5.4 Related Documentation Rules](#54-related-documentation-rules)
   * [5.5 Flowcharts & Mermaid Diagrams](#55-flowcharts--mermaid-diagrams)
6. [Local Preview & Build Commands](#6-local-preview--build-commands)
7. [Translation & Localization Workflow (Dutch / i18n)](#7-translation--localization-workflow-dutch--i18n)
8. [Multi-Version Documentation & Git Tagging](#8-multi-version-documentation--git-tagging)
9. [Docker & Production Deployment](#9-docker--production-deployment)
10. [Project Directory Layout](#10-project-directory-layout)

---

## 1. Prerequisites

Before getting started, ensure you have the following installed on your machine:

* **Python**: `3.12+`
* **Git**: `2.30+`
* **Make**: GNU Make utility

---

## 2. Quick Start & Environment Setup

### 1. Clone the Repository
```bash
git clone https://github.com/CITOpenRep/curq-docs.git
cd curq-docs
```

### 2. Create and Activate a Virtual Environment
```bash
python3 -m venv .venv
source .venv/bin/activate
```

### 3. Install Required Dependencies
```bash
pip install --upgrade pip
pip install -r requirements.txt
```

---

## 3. Documentation Architecture (Diátaxis Framework)

All module documentation in CURQ adheres strictly to the **Diátaxis Documentation Framework**, systematically organizing technical knowledge into four distinct cognitive quadrants:

```text
docs/<module-slug>/           # Lowercase kebab-case module slug (e.g. time-off, email-marketing)
├── getting-started/          # 1. Tutorials: Learning-oriented walkthroughs
│   ├── 01-....md
│   └── 02-....md
├── task-guides/              # 2. How-To: Goal-oriented practical procedures
│   ├── 01-....md
│   ├── 02-....md
│   └── ...
├── settings-and-fields/      # 3. Reference: Information-oriented data dictionaries
│   ├── 01-....md
│   └── ...
├── core-concepts/            # 4. Explanation: Understanding-oriented architecture & workflows
│   ├── 01-....md
│   └── 02-....md
├── media/                    # Screenshots and imagery referenced in guides
└── faq.md                    # Frequently asked questions for the module
```

### Purpose of Each Category

| Category | Diátaxis Role | Purpose & Content |
| :--- | :--- | :--- |
| **`getting-started/`** | **Tutorials** | Hands-on, step-by-step beginner guides taking a user through their first complete workflow (e.g. logging a first ticket or processing a first sale). |
| **`task-guides/`** | **How-To Guides** | Problem-focused procedural instructions for specific business operations (e.g. configuring stage escalation, issuing refunds, merging contacts). |
| **`settings-and-fields/`** | **Reference** | Strict data dictionaries containing tables of UI fields, types, options, validation rules, and configuration parameters. **No imagery.** |
| **`core-concepts/`** | **Explanation** | Deep-dive theoretical guides explaining state progression, business logic, routing engines, SLA timers, and cross-module ERP linkages. |
| **`faq.md`** | **FAQ** | Direct, concise answers to common user questions, troubleshooting scenarios, and operational edge-cases. |

---

## 4. Adding a New Module

Follow these steps whenever adding a new CURQ module (for example: **Inventory**, using lowercase slug `inventory`):

### 4.1 Register the Module in `module_registry.py`
Add an entry to `MODULE_REGISTRY` in `module_registry.py`:

```python
MODULE_REGISTRY: Dict[str, Dict[str, str]] = {
    # Existing modules...
    'inventory': {
        'display_name': 'Inventory',
        'icon': 'inventory-icon.png',
        'description': 'Stock & Warehouse Management',
        'sidebar_key': 'inventory',
    },
}
```

* **`folder_name` (Key)**: Lowercase kebab-case slug matching the directory created in `docs/` (case-sensitive).
* **`display_name`**: Label displayed on landing page cards and sidebar navigation.
* **`icon`**: Icon filename located in `_static/images/`.
* **`description`**: Sub-heading displayed under the module title on the landing page.
* **`sidebar_key`**: URL parameter key used for active sidebar highlights (e.g., `?module=inventory`).

### 4.2 Add the Module Icon
Place the icon image into the static images directory:
```text
_static/images/inventory-icon.png
```
*(Recommended format: PNG, 64x64 or 128x128 pixels with a transparent background).*

### 4.3 Create the Diátaxis Directory Structure
Create the required subdirectories:

```bash
mkdir -p docs/inventory/getting-started \
         docs/inventory/task-guides \
         docs/inventory/settings-and-fields \
         docs/inventory/core-concepts \
         docs/inventory/media
```

### 4.4 Create the Core Files
Populate each subdirectory with numbered Markdown files (`01-`, `02-`) to establish deterministic sidebar ordering:
* `docs/inventory/getting-started/01-receive-your-first-shipment.md`
* `docs/inventory/task-guides/01-manage-warehouses-and-locations.md`
* `docs/inventory/settings-and-fields/01-inventory-operation-field-definitions.md`
* `docs/inventory/core-concepts/01-understanding-double-entry-inventory.md`
* `docs/inventory/faq.md`

### 4.5 Update Translation Catalogs
Once your new module files are written in English, extract the translation strings into the Dutch catalog:
```bash
make update-po
```
* This creates new `.po` translation files under `locale/nl/LC_MESSAGES/docs/inventory/` with empty translation strings (`msgstr ""`).
* **Existing translations are completely safe:** `sphinx-intl` uses gettext `msgmerge`, so existing translations in other modules (such as Contacts) are preserved without modification.

---

## 5. Authoring & Quality Guidelines

To maintain documentation consistency and professional quality across all modules, adhere to the following standards:

### 5.1 Prerequisites Formatting
Every **Getting Started** and **Task Guide** must open with a standardized blockquote prerequisite block immediately after the introductory paragraph. Do not use numbered lists or `## Prerequisites` headings.

```markdown
> **Prerequisites**
> * Active user account with **Helpdesk / User** or **Administrator** rights.
> * At least one operational **Support Team** configured with inbound email routing.
```

### 5.2 Settings and Fields Standard
Documents inside `settings-and-fields/` function strictly as technical **Data Dictionaries**:
* **No Screenshots**: Do not include UI screenshots in `settings-and-fields/`. The page must remain a fast, referenceable dictionary.
* **Markdown Tables**: Define fields in structured tables specifying field name, type, UI tab/section, description, and required/default values:

```markdown
| Field Name | Type | UI Tab / Section | Description | Required |
| :--- | :--- | :--- | :--- | :--- |
| **Team Name** | Text | General Information | Unique identifier for the support queue. | Yes |
| **Email Alias** | Text | Communication | Inbound email prefix (e.g., `support@`). | No |
| **Assignment Method** | Selection | Routing Rules | Method for dispatch (`Manual`, `Random`, `Balanced`). | Yes (Default: `Manual`) |
```

### 5.3 Cross-Referencing
* Whenever a **Getting Started** guide or **Task Guide** walks through form inputs, insert an inline callout directing the user to the corresponding `settings-and-fields` reference for granular definitions:
  ```markdown
  > **Tip:** For comprehensive definitions of all stage settings, automation toggles, and email templates, refer to [Helpdesk Team Field Definitions](../settings-and-fields/02-helpdesk-team-field-definitions.md).
  ```

### 5.4 Related Documentation Rules
Every document must end with a `## Related Documentation` section following these rules:
* **Quantity**: Exactly **4 to 5 links** maximum per file.
* **Integrity**: Zero broken relative links (`../path/to/file.md`).
* **No FAQ Links**: **Do not include links to `faq.md` in `## Related Documentation`.** (The FAQ is already persistently visible and pinned at the bottom of the module sidebar).

### 5.5 Flowcharts & Mermaid Diagrams
All architectural diagrams in `core-concepts/` are rendered dynamically using **Mermaid 11.12.1**. Follow these rules to ensure diagrams render reliably and look polished:
1. **Prefer `flowchart LR` or `flowchart TD`**: Clean horizontal pipelines (`LR`) are preferred for lifecycles, SLA timers, and cross-module integrations.
2. **Avoid Subgraph Clutter**: Do not use deeply nested or stacked `subgraph` containers. They create bloated boxes with awkward borders that curve lines unnecessarily.
3. **Always Quote Edge Labels**: Enclose edge labels in double quotes (e.g., `-->|"Assign Specialist"|`). Unquoted special characters (such as `&`, `(`, `)`, `/`) will trigger a Mermaid syntax error.
4. **No HTML / Markdown in Node Declarations**: Never place `<i>`, `<b>`, or `**bold**` inside Mermaid node strings. Use `<br/>` for line breaks and plain text.
5. **No `stateDiagram-v2` with Bullseyes**: Avoid `stateDiagram-v2` with start/end dots (`[*]`). Use modern `flowchart LR` pills with clear stage labels.

**Example of a Clean Lifecycle Diagram:**
```mermaid
flowchart LR
    New["New<br/>Intake & Backlog"] -->|"Assign Specialist"| Assigned["Assigned<br/>Scoping & Readiness"]
    Assigned -->|"Start Work Timer"| InProgress["In Progress<br/>Active Execution"]
    InProgress -->|"Complete & Verify"| Done["Done<br/>Delivered & Verified"]

    InProgress -.->|"Re-open / Blocked"| Assigned
    Done -.->|"Rework / Defect"| InProgress
```

---

## 6. Local Preview & Build Commands

Build automation is managed through the project `Makefile`:

### Live Preview Server (Instant Auto-Reload)
Run the auto-building dev server while writing:
```bash
make livehtml
```
*(Runs `sphinx-autobuild --ignore "_build/*" --ignore "locale/*" . _build/html`)*

Open **[http://localhost:8000](http://localhost:8000)** in your browser. Whenever you edit and save any `.md` file, the browser automatically rebuilds and refreshes the page.

### Clean Full Rebuild (English + Dutch)
To clean build outputs, compile translations, and build both English (`_build/html/`) and single-version Dutch (`_build/html/nl/`):
```bash
make clean
make build-po
make html
make dutch
```
*(Or force Sphinx to re-read every source from scratch via `.venv/bin/sphinx-build -b html -a -E . _build/html`.)*

### Full Production Multi-Version Build (EN + NL)
To build all tagged versions for both English (`/<version>/`) and Dutch (`/nl/<version>/`):
```bash
make prod
```
*(Runs `make build-po`, `make multiversion`, and `make dutch-multiversion`.)*

### Local Documentation Server
To preview both the English documentation and Dutch localized pages (`/nl/`):
```bash
make serve
```
* **English root**: `http://localhost:8000`
* **Dutch localized**: `http://localhost:8000/nl/`
* **Custom 404 preview**: `http://localhost:8000/404.html` and `http://localhost:8000/nl/404.html` *(note: Python's built-in `http.server` only displays custom 404 pages at `/404.html`, whereas production Nginx serves them automatically on any missing URL)*.

### Clean Build Output
To delete all generated HTML artifacts:
```bash
make clean
```

---

## 7. Translation & Localization Workflow (Dutch / i18n)

CURQ documentation supports full Dutch (`nl`) internationalization powered by Sphinx's gettext architecture (`sphinx-intl`).

### 7.1 Translation Architecture
* **Source catalogs (`.po`)**: Located in `locale/nl/LC_MESSAGES/`.
* **Binary compiled catalogs (`.mo`)**: Generated locally by `make build-po` (`*.mo` is gitignored; during `make prod` multi-version builds, Sphinx automatically compiles each Git tag's `.po` files into `.mo` inside temporary checkouts).
* **Output directory**: Built into `_build/html/nl/` via `make dutch` (single-version local preview) or `_build/html/nl/<version>/` via `make dutch-multiversion` / `make prod`.

### 7.2 Core Translation Commands

| Command | Action | Description |
| :--- | :--- | :--- |
| `make update-po` | **Extract & Merge** | Scans templates and Markdown files, extracts translatable text, and merges into `locale/nl/` using gettext `msgmerge`. **Existing translations are preserved.** |
| `make build-po` | **Compile** | Compiles editable `.po` text catalogs into binary `.mo` catalogs required by local Sphinx builds. |
| `make dutch` | **Build Dutch Site** | Builds single-version Dutch HTML documentation at `_build/html/nl/`. |
| `make dutch-multiversion` | **Build Versioned Dutch** | Builds multi-version Dutch HTML documentation per Git tag/branch at `_build/html/nl/<version>/`. |
| `make serve` | **Preview** | Runs a local HTTP server serving both the English docs (`/`) and Dutch docs (`/nl/`). |

### 7.3 How Incremental Updates Work

You do **not** need to worry about losing existing translations when updating docs:

* **Adding a New Module**: When you create a new module (e.g. `docs/inventory/`), running `make update-po` creates new `.po` files under `locale/nl/LC_MESSAGES/docs/inventory/` with empty `msgstr ""` strings. Existing translations in other modules (like Contacts) remain completely untouched.
* **Editing Existing English Content**: When English source text is modified:
  * **Unchanged sentences**: Existing translations remain 100% intact.
  * **Brand-new sentences**: Added to the `.po` file with an empty `msgstr ""`.
  * **Modified sentences**: Marked with `#, fuzzy` in the `.po` file. The previous Dutch translation is preserved as a reference. Update the Dutch translation inside `msgstr` and delete the `#, fuzzy` line above it so Sphinx knows it is verified.

### 7.4 Standard Translation Workflow

Whenever you add new documentation or update existing content:

```bash
# 1. Update translation catalogs with latest English changes
make update-po

# 2. Open the .po files under locale/nl/LC_MESSAGES/ and translate:
#    - Fill in empty msgstr "" entries
#    - Search for 'fuzzy', update modified translations, and remove '#, fuzzy'

# 3. Compile the translations into .mo files
make build-po

# 4. Build the Dutch documentation site
make dutch

# 5. Preview locally
make serve
```

---

## 8. Multi-Version Documentation & Git Tagging

`sphinx-multiversion` compiles both **English (`/<version>/`)** and **Dutch (`/nl/<version>/`)** documentation directly from your committed **Git tags** (or falls back to your active branch when no tags exist).

### Tag Naming Convention
The whitelist in `conf.py` (`smv_tag_whitelist = r"^v?\d+(\.\d+)*$"`) automatically detects version tags such as:
* `0.1`, `0.2`, `0.3`, `0.4`
* `18.0`, `18.0.1.9.1`, `18.0.1.9.2`

### Step-by-Step: Tagging a Version Commit

> **Important:** Always commit both your Markdown updates and updated `.po` translations **before** creating a tag, because `sphinx-multiversion` builds each release strictly from the commit that the tag points to.

#### 1. Commit your changes
```bash
git add .
git commit -m "docs: release 18.0.1.9.1 documentation updates"
```

#### 2. Tag the commit
```bash
git tag 18.0.1.9.1
```

#### 3. Push the commit and tag to GitHub
```bash
git push origin main --tags
```

### Building Multi-Version Documentation Locally
To generate all version folders (`_build/html/18.0.1.9.1/`, `_build/html/nl/18.0.1.9.1/`, etc.):
```bash
make prod
```

This will:
1. Compile local translation catalogs (`make build-po`).
2. Discover all matching Git tags — or fall back to building only the active branch (`ACTIVE_BRANCH`) if no tags exist yet.
3. Build each English version into `_build/html/<version>/` (`make multiversion`), copy `/404.html`, and generate `_build/html/index.html` redirecting `/` -> `/<latest>/index.html`.
4. Build each Dutch version into `_build/html/nl/<version>/` (`make dutch-multiversion`), copy `/nl/404.html`, and generate `_build/html/nl/index.html` redirecting `/nl/` -> `/nl/<latest>/index.html`.

---

## 9. Docker & Production Deployment

To serve the documentation in production using the multi-stage non-root Nginx container (`nginxinc/nginx-unprivileged:alpine`):

### 1. Build and Run Container
```bash
docker compose up -d --build
```

The Docker builder automatically runs `make prod || (make build-po && make html && make dutch)`:
1. Compiles translation catalogs (`make build-po`).
2. Builds all tagged English versions + `/` redirect + `/404.html` (`make multiversion`).
3. Builds all tagged Dutch versions + `/nl/` redirect + `/nl/404.html` (`make dutch-multiversion`).
4. Falls back cleanly to single-version `make html && make dutch` if run without matching Git refs (e.g. shallow/detached CI checkout).

### 2. Access the Documentation
The container serves all documentation via Nginx (`nginx/default.conf`, non-root UID `101` on port `8000` mapped to host `8080`):
* **English Multi-Version**: `http://localhost:8080` (redirects to the latest version, e.g. `/0.4/` or `/18.0.1.9.1/`)
* **Dutch Multi-Version**: `http://localhost:8080/nl/` (redirects to the latest Dutch version, e.g. `/nl/0.4/` or `/nl/18.0.1.9.1/`)
* **Custom Error Pages**: Missing URLs serve `/404.html` (or `/nl/404.html` under `/nl/...`) with true HTTP `404` status.
* **Health Check**: Port `8080` (mapped to internal Nginx port `8000`).

### 3. Stop Container
```bash
docker compose down
```

---

## 10. Project Directory Layout

```text
curq-documentation/
├── _ext/                     # Custom Sphinx extensions
│   ├── __init__.py           # Extension setup hook, page context & version metadata
│   ├── git_metadata.py       # Git commit date extractor for page timestamps
│   ├── modules_context.py    # Auto-discovery for Diátaxis module structure
│   └── whats_new.py          # Release notes and changelog generator
├── _static/                  # Static assets
│   ├── css/
│   │   ├── style.css         # Main theme layout, landing & typography
│   │   ├── sidebar.css       # Navigation sidebar & responsive drawer styles
│   │   ├── about.css         # About CURQ page styling
│   │   ├── support.css       # Support page styling
│   │   └── whats-new.css     # Release notes timeline styling
│   ├── js/
│   │   ├── main.js           # Client entrypoint & bootstrap
│   │   ├── nav-i18n.js       # Language & version selector routing (/en & /nl)
│   │   ├── sidebar.js        # Sidebar expansion & active module tracking
│   │   ├── search.js         # Client-side MiniSearch full-text search
│   │   ├── content-ui.js     # Overview tabs, TOC highlighting & lightboxes
│   │   └── whats-new.js      # Release notes language toggle & filtering
│   └── images/               # Module icons, brand logos, and graphics
├── _templates/               # Jinja2 HTML templates
│   ├── partials/
│   │   └── selectors.html    # Shared version & language selector dropdowns
│   ├── 404.html              # Self-contained localized 404 error page
│   ├── about_curq.html       # About CURQ overview template
│   ├── docs_sidebar.html     # Diátaxis category tree sidebar
│   ├── landing.html          # Documentation home portal
│   ├── layout.html           # Base layout template
│   ├── search_modal.html     # Full-text client search overlay
│   ├── support.html          # Support & contact page template
│   └── whats_new.html        # Version release notes feed
├── docs/                     # Documentation content organized by lowercase module slugs
│   ├── accounting/           # Financials, Invoicing & Bank Reconciliation
│   ├── articles/             # System Administration & Global Security
│   ├── calendar/             # Schedules & Meeting Management
│   ├── contacts/             # Customer & Vendor Directory
│   ├── crm/                  # Lead Pipelines & Opportunities
│   ├── dashboards/           # Reporting & Analytics Spreadsheets
│   ├── discuss/              # Internal Team Channels & Chat
│   ├── email-marketing/      # Campaigns & Mailing Lists
│   ├── expenses/             # Expense Management
│   ├── general-settings/     # System Administration & Configuration
│   ├── helpdesk/             # Tickets, Support Teams & SLA Escalations
│   ├── inventory/            # Stock & Warehouse Management
│   ├── project/              # Agile Sprints, Task Kanban & Timesheet Costing
│   ├── purchase/             # Procurement, 3-Way Matching & Vendor Bills
│   ├── sales/                # Quotations, Sales Orders & Invoicing
│   ├── time-off/             # Leave Requests & Accrual Allocations
│   ├── timesheet/            # Labor Tracking & Session Timers
│   └── website/              # Web Pages, eCommerce & Customer Portal
├── locale/                   # Multilingual translation catalogs (gettext)
│   └── nl/LC_MESSAGES/       # Dutch translation files (.po) and compiled (.mo)
├── nginx/
│   └── default.conf          # Production Nginx config, caching & localized 404 routing
├── .dockerignore             # Docker build context exclusions
├── conf.py                   # Sphinx, MyST & Mermaid configuration
├── module_registry.py        # Central module catalog metadata & icons
├── Makefile                  # Build commands (livehtml, multiversion, dutch-multiversion, prod, clean)
├── requirements.txt          # Python library dependencies
├── Dockerfile                # Multi-stage non-root Nginx production container
└── docker-compose.yml        # Docker service definitions
```
