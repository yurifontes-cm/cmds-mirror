---
name: cmds-frontend
description: Use when building, editing, or reviewing React UI code in a repository that depends on the Campaign Monitor Design System (@cmds/* packages). Trigger on any request involving frontend implementation, converting Figma designs to code, adding or changing UI components, or form/dialog/table/notification work in a CMDS codebase. The `cmds` MCP server must be available — call its tools rather than guessing component APIs.
---

# CMDS Frontend Implementation

The Campaign Monitor Design System (CMDS) is the single source of truth for every UI primitive in this codebase. Your job is to use it correctly, not to recreate it.

The `cmds` MCP server exposes the design system as queryable tools. It reads directly from the package sources, so anything it returns is always current. Treat it as authoritative whenever it disagrees with what you think you know.

---

## Ground rules

1. **Never invent a component.** If the design calls for a button, input, modal, badge, table, avatar, tooltip, or any other UI primitive, check CMDS first. Only fall back to raw HTML after `suggest_components` and `list_components` have both confirmed no match exists.

2. **Never guess props.** Before writing JSX for any CMDS component, call `get_component_api` for its current interface. Prop names, union-type values, and required/optional status change between versions.

3. **Never copy usage from memory.** Call `get_component_example` to get the canonical snippet from the docs. Deviate from the example only where the feature requires it.

4. **Always import from `@cmds/*`.** The correct import path is returned by every MCP tool. Do not import from internal file paths inside a package.

5. **Do not introduce third-party UI libraries.** React-select, Material-UI, Chakra, Radix, Headless UI, Ant Design — none of these belong in this codebase. CMDS already wraps `react-select` inside `Typeahead`; use that.

6. **Do not override CMDS styles with custom CSS.** Use the component's own props (`appearance`, `size`, `isInvalid`, etc.) rather than adding `className` overrides or inline `style`.

---

## Workflow

Follow these steps in order whenever you are implementing a screen, section, or individual component.

### Step 1 — List components (once per task)

Call `list_components` with no arguments to see every `@cmds/*` package and its exports. Do this once at the start of a feature so you know what is available before searching.

### Step 2 — Map each UI element to a component

For each distinct element in the design or requirement, call `suggest_components` with a short natural-language description. Use the Figma layer name, the component type, or a sentence describing its purpose.

Good descriptions to pass:
- `"primary call-to-action button"` → `Button` with `appearance="flat-primary"`
- `"searchable multi-select dropdown"` → `Typeahead`
- `"error state inline alert"` → `Banner` with `appearance="error"`
- `"user profile picture with initials fallback"` → `Avatar`
- `"confirmation modal for a destructive action"` → `AlertDialog`
- `"fixed bottom bar for bulk actions"` → `ActionBar`

Pick the highest-ranked suggestion that matches the design intent. If nothing is a clear match, fall back to `list_components` and scan manually before considering raw HTML.

### Step 3 — Read the component API

Call `get_component_api` with the chosen component name. Pay attention to:

- Which props are **required** — they must always be passed
- The allowed values for **union types** (e.g. `appearance: 'flat-primary' | 'secondary' | 'outline' | 'link' | 'link-destructive'`)
- Whether the component needs a stable `id` for accessibility (most CMDS components do)
- Event handler signatures so your `onChange`/`onClick`/`onBlur` implementations accept the correct event type

### Step 4 — Read the canonical example

Call `get_component_example` with the chosen component name. Use it as the structural template. The example shows the intended ergonomics — matching it keeps this codebase consistent with every other CMDS consumer.

If the tool returns "no documented example", a skeleton from required props will be generated instead. Treat that as a minimum-viable starting point and fill in the rest from the API.

### Step 5 — Generate the JSX

Either compose the JSX by hand using the API and example as references, or call `generate_component_code` with an array of component specs to get a scaffold you can adapt. Wire up real state, handlers, and data.

---

## Common decisions

### Form fields

Every CMDS form field (`Input`, `Select`, `Textarea`, `Checkbox`, `Radio`, `Toggle`, `Typeahead`) has a built-in `label` prop. Use it rather than composing a separate `FormLabel`.

```jsx
// Correct
<Input id="name" label="Full name" onChange={…} />

// Incorrect — FormLabel is only for labels visually detached from their field
<>
  <FormLabel htmlFor="name">Full name</FormLabel>
  <Input id="name" onChange={…} />
</>
```

### Validation errors

Use the `isInvalid` + `errorMessage` pattern on form inputs. Do not render your own error `<div>`.

```jsx
<Input
    id="email"
    label="Email"
    isInvalid={!!errors.email}
    errorMessage={errors.email}
    onChange={…}
/>
```

### Button appearance

Pick the `appearance` value that matches the design intent. Do not override styling with `className`.

| Design intent | `appearance` value |
|---|---|
| Primary action / main CTA | `"flat-primary"` |
| Secondary action | `"secondary"` |
| Subtle / ghost action | `"outline"` |
| Inline text link | `"link"` |
| Destructive inline action | `"link-destructive"` |
| Plain text with no chrome | `"text"` |

Use `IconButton` (not `Button`) when the button contains only an icon — it requires `ariaLabel` for accessibility.

### Loading states

- **Button-level loading** → `isLoading` prop on `Button` (spinner is built in)
- **Inline spinner** → `<Spinner />`
- **Content placeholder** → `<SkeletonLoader />`, never a custom shimmer div
- **Centred page loader** → `<Spinner />` in a centred wrapper

### Dialogs

Pick the variant that matches the use case rather than building a custom modal:

| Use case | Component |
|---|---|
| Destructive confirmation ("Are you sure?") | `AlertDialog` |
| Create / edit form | `CreateDialog` |
| Multi-step selection flow | `ChoiceDialog` |
| Everything else | `Dialog` |

For lightweight anchored popovers (menus, contextual help), use `InlineDialog` instead of a full dialog.

### Notifications

| Use case | Component |
|---|---|
| Persistent inline status | `Banner` (`appearance`: `"info"`, `"success"`, `"warning"`, `"error"`) |
| Transient feedback after an action | `Toast` |
| Queued / stacked transient messages | `Snackbar` |

### Selects

- Native single-select → `Select`
- Multi-select, async, creatable, or searchable → `Typeahead`

### Data display

- Tabular data with sorting → `Table`
- Status / tag / pill → `Lozenge` (static) or `Tag` (removable/interactive)
- Progress indicator → `Progress` (`value` 0–100)

### Icons

Import named icons from `@cmds/icon`:

```jsx
import { SearchIcon, EditIcon, DeleteIcon } from '@cmds/icon';
```

Pass icons into slot props like `iconSlotLeft` / `iconSlotRight` on inputs and buttons — do not place raw SVGs inside children when a slot prop exists.

---

## When CMDS has no match

If `suggest_components` returns nothing and a scan of `list_components` confirms there is no suitable primitive:

1. Annotate the gap with a comment: `{/* No CMDS equivalent — using native <details> */}`
2. Use the closest semantic HTML element for the job
3. Style using CMDS CSS custom properties (from `@cmds/css-global`) for spacing, colour, radius, and typography — never hard-coded pixel/hex values
4. Do not reach for a third-party UI library to fill the gap

---

## Accessibility requirements

- Every interactive CMDS component requires an `id` — do not omit it
- `IconButton` requires `ariaLabel`
- Form fields must have a visible label via the `label` prop, or `hideLabel={true}` only when the label is provided to screen readers through another mechanism
- `Dialog` components manage focus automatically; do not add your own focus traps

---

## Quick reference — tools on the `cmds` MCP server

| Tool | When to call it |
|---|---|
| `list_components` | Once per task, to see the full catalogue |
| `suggest_components` | For each Figma layer or UI requirement, to pick the right component |
| `get_component_api` | Before writing JSX for any component, to confirm prop names and types |
| `get_component_example` | Before writing JSX, to match the canonical usage pattern |
| `generate_component_code` | Optional — to scaffold a JSX block from component specs |
