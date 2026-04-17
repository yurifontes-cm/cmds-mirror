# CMDS MCP Server

An [MCP (Model Context Protocol)](https://modelcontextprotocol.io) server that gives AI agents a live, queryable interface to the **Campaign Monitor Design System (CMDS)**.

Agents can use it to look up available components, read their TypeScript prop interfaces, fetch canonical usage examples, map Figma layer descriptions to the right components, and generate ready-to-paste JSX — all sourced directly from the design-system packages so it is always in sync with the repo.

---

## Prerequisites

- **Node.js 18+** (the server uses the built-in `node:test` runner and ES modules)
- The `cmds` repository cloned locally

---

## Setup

### 1. Install dependencies

```bash
cd mcp-server
npm install
```

### 2. Register with your MCP host

The server communicates over **stdio**, so you point your MCP host at the entry-point script with `node`.

#### Claude Code (`settings.json` or `.claude/settings.json`)

```json
{
  "mcpServers": {
    "cmds": {
      "command": "node",
      "args": ["/path/to/cmds/mcp-server/index.js"]
    }
  }
}
```

Replace `/path/to/cmds` with the absolute path to your local clone, e.g. `/Users/you/src/cmds`.

#### Claude Desktop (`claude_desktop_config.json`)

```json
{
  "mcpServers": {
    "cmds": {
      "command": "node",
      "args": ["/path/to/cmds/mcp-server/index.js"]
    }
  }
}
```

#### Other MCP hosts

Any host that supports the stdio transport can run the server. Consult your host's documentation for the equivalent config format; the command is always `node /path/to/cmds/mcp-server/index.js`.

### 3. Verify the server starts

```bash
echo '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}' | node index.js
```

You should see a JSON response listing all five tools (`list_components`, `get_component_api`, `get_component_example`, `suggest_components`, `generate_component_code`).

---

## Running the tests

```bash
cd mcp-server
npm test
```

The suite uses Node's built-in test runner — no extra dependencies. 65 tests across 10 suites covering all business-logic functions in `lib.js`.

---

## Tools

### `list_components`

Returns the full catalogue of every `@cmds/*` package and its named exports. Call this first so an agent understands what building blocks exist before starting any implementation.

**Output example:**
```json
[
  { "package": "@cmds/button", "components": ["Button", "IconButton", "FilterButton"] },
  { "package": "@cmds/input",  "components": ["Input", "SearchInput"] }
]
```

---

### `get_component_api`

Returns the TypeScript props interface for a component — each prop's name, type, required/optional flag, and JSDoc description — parsed live from the source file.

**Input:** `component_name` — PascalCase, e.g. `"Button"`

**Output example:**
```
# Button — Props
Import: `import { Button } from '@cmds/button'`

## Required props
- **id**: `string`  A unique identifier for the component.
- **appearance**: `'secondary' | 'link' | 'outline' | …`  Adds base styling.

## Optional props
- **disabled?**: `boolean`  Signals if the component is disabled.
- **isLoading?**: `boolean`  Applies a loading state.
- **size?**: `'small' | 'large' | 'full'`
…
```

---

### `get_component_example`

Returns the canonical JSX snippet from the design-system documentation, with the import statement prepended. Falls back to a generated skeleton from required props when no documented example exists.

**Input:** `component_name`

**Output example:**
```jsx
import { Input } from '@cmds/input';

<Input
    value={inputValue}
    id="full-name"
    label="Full name"
    placeholder="Philip J. Fry"
    description="Supplying all given names is optional"
    onChange={(event) => { … }}
/>
```

---

### `suggest_components`

Maps a natural-language Figma element description to the most relevant CMDS components, ranked by specificity. Returns import paths and usage notes for each suggestion.

**Input:** `description` — e.g. `"searchable multi-select dropdown"`, `"error banner with dismiss"`, `"loading skeleton"`

**Output example:**
```
# Component suggestions for: "searchable multi-select dropdown"

## Typeahead
- Import: `import { Typeahead } from '@cmds/typeahead'`
**Usage notes:** Powered by react-select. Supports multi, async, and creatable modes.

## Select
- Import: `import { Select } from '@cmds/select'`
**Usage notes:** Native <select> wrapper. For multi-select use Typeahead.
```

---

### `generate_component_code`

Produces a ready-to-paste JSX block with deduplicated imports from one or more component specs.

**Input:**
```json
{
  "components": [
    {
      "name": "Button",
      "props": {
        "id": "submit-btn",
        "appearance": "flat-primary",
        "onClick": "() => handleSubmit()"
      },
      "children": "Save changes"
    }
  ]
}
```

**Output:**
```jsx
import { Button } from '@cmds/button';

<Button
    id="submit-btn"
    appearance="flat-primary"
    onClick={() => handleSubmit()}
>
    Save changes
</Button>
```

String prop values that look like JS expressions (arrow functions, arrays, `true`/`false`, numbers) are automatically wrapped in `{}`.

---

## Recommended agent workflow

When converting a Figma design into a CMDS-compatible frontend:

1. **`list_components`** — establish what's available in the design system
2. **`suggest_components`** — for each Figma layer or frame, get ranked component candidates
3. **`get_component_api`** — read the props interface for the chosen component
4. **`get_component_example`** — confirm the intended usage pattern from the docs
5. **`generate_component_code`** — emit final JSX for the screen or section

See [`skills/cmds-frontend/SKILL.md`](./skills/cmds-frontend/SKILL.md) for a ready-to-use agent skill that encodes this workflow.

---

## Installing the skill globally

Rather than copying the skill file or adding it per-project, symlink the skill directory into `~/.claude/skills/`. Claude Code picks up all skills in that directory automatically, so the skill will be present in every project on your machine — and because it is a symlink, it always reflects the latest version from the `cmds` repo without any manual syncing.

```bash
# Create the global skills directory if it doesn't exist yet
mkdir -p ~/.claude/skills

# Symlink the skill directory (run from the root of the cmds repo)
ln -s "$(pwd)/mcp-server/skills/cmds-frontend" ~/.claude/skills/cmds-frontend
```

Verify it is wired up:
```bash
ls -la ~/.claude/skills/
# cmds-frontend -> /your/path/to/cmds/mcp-server/skills/cmds-frontend
```

To remove it:
```bash
rm ~/.claude/skills/cmds-frontend
```

---

## Component coverage

| Figma pattern | CMDS components |
|---|---|
| Buttons / CTAs | `Button`, `IconButton`, `FilterButton` |
| Text inputs | `Input`, `SearchInput`, `Textarea` |
| Selects | `Select`, `Typeahead` |
| Toggles / checks | `Toggle`, `Checkbox`, `Radio`, `Choice` |
| Cards | `Card` |
| Dialogs / modals | `Dialog`, `AlertDialog`, `CreateDialog`, `ChoiceDialog` |
| Feedback | `Toast`, `Banner`, `Snackbar` |
| Overlays | `Tooltip`, `InlineDialog` |
| Navigation | `Tabs`, `SubNavigation`, `CmHeader` |
| Data display | `Table`, `Progress`, `Lozenge`, `Tag`, `Avatar` |
| Loading states | `Spinner`, `SkeletonLoader` |
| Icons | All named exports from `@cmds/icon` |
| Layout | `Box`, `Divider`, `Spacing` |
| Forms | `FormLabel`, `FormHint`, `ColorPicker`, `DatePicker`, `FileInput` |

---

## Architecture

```
mcp-server/
├── index.js          # MCP server entry-point (stdio transport + tool handlers)
├── lib.js            # All business logic (importable, fully tested)
├── index.test.js     # Test suite — node --test index.test.js
├── skills/
│   └── cmds-frontend/
│       └── SKILL.md       # Agent skill file for frontend work
└── package.json
```

`lib.js` is intentionally decoupled from the MCP transport so all core functions can be unit-tested without spawning a server process. `index.js` only wires `lib.js` up to the MCP SDK.
