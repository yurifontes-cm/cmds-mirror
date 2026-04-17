/**
 * CMDS MCP Server — core library
 *
 * All business logic lives here so it can be imported by both
 * the MCP server entry-point (index.js) and the test suite.
 */

import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const PACKAGES_DIR = path.resolve(__dirname, '..', 'packages');

// ─────────────────────────────────────────────────────────────────────────────
// Registry
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Parse exported names from a TypeScript/JS index file.
 * Handles: export { Foo } from './Foo'; and export { Foo, Bar } from './Foo';
 */
export function parseIndexExports(indexPath) {
    if (!fs.existsSync(indexPath)) return [];
    const src = fs.readFileSync(indexPath, 'utf8');
    const names = [];
    const re = /export\s*\{([^}]+)\}/g;
    let m;
    while ((m = re.exec(src)) !== null) {
        m[1]
            .split(',')
            .map((s) => s.trim().split(/\s+as\s+/).pop().trim())
            .filter(Boolean)
            .forEach((n) => names.push(n));
    }
    return [...new Set(names)];
}

/**
 * For a given package dir, find the primary source file for a named export.
 * Tries: src/<Name>.tsx → .jsx → .ts → .js
 */
export function findSourceFile(pkgDir, componentName) {
    const srcDir = path.join(pkgDir, 'src');
    for (const ext of ['.tsx', '.jsx', '.ts', '.js']) {
        const candidate = path.join(srcDir, componentName + ext);
        if (fs.existsSync(candidate)) return candidate;
    }
    return null;
}

/**
 * Build the full component registry by scanning packages/.
 * Returns Map<componentName, { packageName, pkgDir, sourceFile, allExports }>
 */
export function buildRegistry(packagesDir = PACKAGES_DIR) {
    const registry = new Map();

    const pkgDirs = fs
        .readdirSync(packagesDir, {withFileTypes: true})
        .filter((d) => d.isDirectory() && d.name !== 'website' && d.name !== 'testcomponent')
        .map((d) => path.join(packagesDir, d.name));

    for (const pkgDir of pkgDirs) {
        const pkgJsonPath = path.join(pkgDir, 'package.json');
        if (!fs.existsSync(pkgJsonPath)) continue;

        const pkgJson = JSON.parse(fs.readFileSync(pkgJsonPath, 'utf8'));
        const packageName = pkgJson.name;

        let indexPath = path.join(pkgDir, 'src', 'index.ts');
        if (!fs.existsSync(indexPath)) indexPath = path.join(pkgDir, 'src', 'index.js');

        const exports = parseIndexExports(indexPath);

        for (const name of exports) {
            if (name.endsWith('Deprecated') || name.endsWith('Props') || name.endsWith('Type')) continue;
            const sourceFile = findSourceFile(pkgDir, name);
            registry.set(name, {packageName, pkgDir, sourceFile, allExports: exports});
        }
    }

    return registry;
}

/** Singleton registry built from the real packages directory at startup. */
export const REGISTRY = buildRegistry();

// ─────────────────────────────────────────────────────────────────────────────
// Props extraction
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Parse the interior of a TypeScript interface block into prop descriptors.
 * Each descriptor: { name, type, required, description }
 */
export function parseInterfaceBlock(block) {
    const props = [];
    const lines = block.replace(/\r\n/g, '\n').split('\n');
    let pendingDoc = '';
    let i = 0;

    while (i < lines.length) {
        const raw = lines[i].trim();

        // Collect JSDoc comment block
        if (raw === '/**') {
            const docLines = [];
            i++;
            while (i < lines.length && !lines[i].trim().startsWith('*/')) {
                docLines.push(lines[i].trim().replace(/^\*\s?/, ''));
                i++;
            }
            pendingDoc = docLines.join(' ').trim();
            i++; // skip closing */
            continue;
        }

        // Prop line: name?: Type; or name: Type;
        const propMatch = raw.match(/^(\w+)(\?)?:\s*/);
        if (propMatch) {
            const name = propMatch[1];
            const required = !propMatch[2];

            // Collect full type — may span multiple lines with nested brackets
            let typePart = raw.slice(propMatch[0].length);
            let depth = 0;
            for (const ch of typePart) {
                if (ch === '{' || ch === '<' || ch === '(') depth++;
                else if (ch === '}' || ch === '>' || ch === ')') depth--;
            }
            while (depth > 0 && i + 1 < lines.length) {
                i++;
                const next = lines[i].trim();
                typePart += ' ' + next;
                for (const ch of next) {
                    if (ch === '{' || ch === '<' || ch === '(') depth++;
                    else if (ch === '}' || ch === '>' || ch === ')') depth--;
                }
            }

            let type = typePart.replace(/[;,]\s*$/, '').trim();
            if (type.length > 120) type = type.slice(0, 117) + '...';

            props.push({name, type, required, description: pendingDoc});
            pendingDoc = '';
        } else if (raw && !raw.startsWith('//') && !raw.startsWith('*') && !raw.startsWith('/*')) {
            pendingDoc = '';
        }

        i++;
    }

    return props;
}

/**
 * Extract props from the first *Props interface found in a TypeScript source file.
 * Returns [] if no interface is found or the file doesn't exist.
 */
export function extractProps(sourceFile) {
    if (!sourceFile || !fs.existsSync(sourceFile)) return [];

    const src = fs.readFileSync(sourceFile, 'utf8');
    const ifaceRe = /(?:export\s+)?interface\s+\w*[Pp]rops\s*\{/g;
    const match = ifaceRe.exec(src);
    if (!match) return [];

    let depth = 0;
    let blockStart = -1;
    for (let i = match.index; i < src.length; i++) {
        if (src[i] === '{') {
            if (depth === 0) blockStart = i + 1;
            depth++;
        } else if (src[i] === '}') {
            depth--;
            if (depth === 0) {
                return parseInterfaceBlock(src.slice(blockStart, i));
            }
        }
    }

    return [];
}

// ─────────────────────────────────────────────────────────────────────────────
// Snippet examples
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Return the canonical JSX snippet for a component from its docs/snippetExample.js,
 * or null if none exists.
 */
export function loadSnippet(componentName, registry = REGISTRY) {
    for (const entry of registry.values()) {
        const snippetPath = path.join(entry.pkgDir, 'docs', 'snippetExample.js');
        if (!fs.existsSync(snippetPath)) continue;
        try {
            const src = fs.readFileSync(snippetPath, 'utf8');
            const nameMatch = src.match(/name:\s*['"]([^'"]+)['"]/);
            const snippetMatch = src.match(/snippet:\s*`([\s\S]*?)`/);
            if (nameMatch && snippetMatch && nameMatch[1] === componentName) {
                return snippetMatch[1].trim();
            }
        } catch {
            // ignore malformed files
        }
    }
    return null;
}

// ─────────────────────────────────────────────────────────────────────────────
// Figma → CMDS component mapping
// ─────────────────────────────────────────────────────────────────────────────

export const FIGMA_MAPPING = [
    {
        keywords: ['button', 'cta', 'call to action', 'submit', 'primary button', 'secondary button', 'action button'],
        components: ['Button'],
        notes: 'Use `appearance` prop to control style: "flat-primary" (primary CTA), "secondary", "outline", "link", "link-destructive". Add icons via `iconSlotLeft` / `iconSlotRight`.',
    },
    {
        keywords: ['icon button', 'icon only button', 'toolbar button'],
        components: ['IconButton'],
        notes: 'Use instead of Button when the button contains only an icon. Requires `ariaLabel` for accessibility.',
    },
    {
        keywords: ['filter button', 'filter chip', 'toggle filter'],
        components: ['FilterButton'],
        notes: 'Use for filter/tag-style toggle buttons. Supports `isSelected` state.',
    },
    {
        keywords: ['text input', 'text field', 'input field', 'input', 'form field', 'name field', 'email field'],
        components: ['Input'],
        notes: 'Use `label` (required) and `id` (required). Add `errorMessage` + `isInvalid` for validation. `iconSlotLeft`/`iconSlotRight` for decorative icons.',
    },
    {
        keywords: ['search', 'search bar', 'search field', 'search input'],
        components: ['SearchInput', 'Input'],
        notes: 'SearchInput is a pre-wired search variant. For more control use Input with a SearchIcon in iconSlotLeft.',
    },
    {
        keywords: ['textarea', 'multi-line input', 'multiline', 'text area', 'long text', 'message field'],
        components: ['Textarea'],
        notes: 'Supports `rows`, `maxLength`, `isCounterVisible`. Same label/validation pattern as Input.',
    },
    {
        keywords: ['select', 'dropdown', 'drop down', 'picker', 'option list'],
        components: ['Select'],
        notes: 'Native `<select>` wrapper. For multi-select or searchable dropdowns use Typeahead.',
    },
    {
        keywords: ['typeahead', 'combobox', 'autocomplete', 'multi select', 'searchable dropdown', 'multi-select'],
        components: ['Typeahead'],
        notes: 'Powered by react-select. Supports multi, async, and creatable modes.',
    },
    {
        keywords: ['checkbox', 'check box', 'multi choice'],
        components: ['Checkbox'],
        notes: 'Use `isChecked` + `onChange`. Group multiple Checkboxes under a fieldset with a FormLabel.',
    },
    {
        keywords: ['radio', 'radio button', 'single choice', 'radio group'],
        components: ['Radio'],
        notes: 'Group Radios with a shared `name` prop. Use Choice for a richer panel-style single-select.',
    },
    {
        keywords: ['toggle', 'switch', 'on off', 'on/off'],
        components: ['Toggle'],
        notes: 'Boolean on/off control. Use `isChecked` + `onChange`.',
    },
    {
        keywords: ['choice', 'choice panel', 'option card', 'selection card'],
        components: ['Choice'],
        notes: 'Panel-style radio/checkbox selection. Supports icon and description slots.',
    },
    {
        keywords: ['card', 'tile', 'content card', 'campaign card', 'item card'],
        components: ['Card'],
        notes: 'Supports `title`, `subtitle`, `thumbnailUrl`, `href`, `actions` (overflow menu), and `isSelectable`.',
    },
    {
        keywords: ['dialog', 'modal', 'popup', 'overlay', 'lightbox'],
        components: ['Dialog', 'AlertDialog', 'CreateDialog', 'ChoiceDialog'],
        notes: 'Dialog is the base; use AlertDialog for confirmations, CreateDialog for forms, ChoiceDialog for selection flows.',
    },
    {
        keywords: ['toast', 'snackbar', 'notification toast', 'transient notification'],
        components: ['Toast'],
        notes: 'Transient feedback. Pair with the Snackbar component for queued messages.',
    },
    {
        keywords: ['banner', 'alert', 'inline alert', 'info banner', 'warning banner', 'error banner', 'success banner'],
        components: ['Banner'],
        notes: 'Persistent inline messaging. Use `appearance` prop: "info", "success", "warning", "error".',
    },
    {
        keywords: ['tooltip', 'hint', 'popover hint'],
        components: ['Tooltip'],
        notes: 'Lightweight text hint on hover/focus. For richer content use InlineDialog.',
    },
    {
        keywords: ['inline dialog', 'popover', 'floating panel'],
        components: ['InlineDialog'],
        notes: 'Floating panel anchored to a trigger element. Use for contextual help or mini-forms.',
    },
    {
        keywords: ['overflow menu', 'context menu', 'kebab menu', 'three dot menu', 'action menu', 'more options'],
        components: ['OverflowMenu'],
        notes: 'Provides a trigger button + dropdown list of actions. Pass `items` array.',
    },
    {
        keywords: ['tab', 'tabs', 'tab bar', 'tab navigation', 'tabbed interface'],
        components: ['Tabs'],
        notes: 'Horizontal tab navigation. Children are TabPanel components.',
    },
    {
        keywords: ['sub navigation', 'sub nav', 'secondary navigation', 'sidebar nav'],
        components: ['SubNavigation'],
        notes: 'Vertical navigation list, typically in a sidebar.',
    },
    {
        keywords: ['table', 'data table', 'grid', 'list view', 'data grid'],
        components: ['Table'],
        notes: 'Full-featured sortable data table. Define columns with the `columns` prop.',
    },
    {
        keywords: ['avatar', 'user avatar', 'profile picture', 'initials'],
        components: ['Avatar'],
        notes: 'Renders an image or generated initials. Supports `size` ("small"|"medium"|"large").',
    },
    {
        keywords: ['badge', 'lozenge', 'tag', 'chip', 'label', 'pill', 'status badge'],
        components: ['Lozenge', 'Tag'],
        notes: 'Lozenge for status labels (appearance: "light"|"dark"|"outline"). Tag for removable/interactive labels.',
    },
    {
        keywords: ['spinner', 'loading', 'loading indicator'],
        components: ['Spinner'],
        notes: 'Inline loading spinner. For page-level loading use SkeletonLoader.',
    },
    {
        keywords: ['skeleton', 'skeleton loader', 'placeholder', 'content placeholder', 'loading placeholder'],
        components: ['SkeletonLoader'],
        notes: 'Animated placeholder blocks shown while content loads.',
    },
    {
        keywords: ['progress', 'progress bar', 'step progress', 'wizard progress'],
        components: ['Progress'],
        notes: 'Horizontal progress bar. Use `value` (0–100) and optional `steps`.',
    },
    {
        keywords: ['icon', 'svg icon', 'glyph'],
        components: [
            'Icon', 'AddIcon', 'ArrowDownIcon', 'ArrowRightIcon', 'CalendarIcon',
            'CheckIcon', 'CloseIcon', 'DeleteIcon', 'EditIcon', 'SearchIcon',
            'InfoIcon', 'CautionIcon', 'WarningIcon', 'UserIcon', 'EmailIcon',
        ],
        notes: 'Import named icons from @cmds/icon (e.g. `import { EditIcon } from "@cmds/icon"`). Icons accept `size` and `color` props.',
    },
    {
        keywords: ['form label', 'label', 'field label'],
        components: ['FormLabel'],
        notes: 'Standalone label. Most form inputs include a built-in label via the `label` prop.',
    },
    {
        keywords: ['form hint', 'helper text', 'description text'],
        components: ['FormHint'],
        notes: 'Descriptive text below a form field. Most form inputs expose this via the `description` prop.',
    },
    {
        keywords: ['divider', 'separator', 'horizontal rule'],
        components: ['Divider'],
        notes: 'Simple horizontal rule for separating content sections.',
    },
    {
        keywords: ['box', 'container', 'layout box', 'spacing box'],
        components: ['Box'],
        notes: 'Utility layout component. Use for consistent spacing and padding using design tokens.',
    },
    {
        keywords: ['action bar', 'bulk action', 'table action bar', 'bottom bar'],
        components: ['ActionBar'],
        notes: 'Fixed bottom bar for bulk actions, typically used with Table selections.',
    },
    {
        keywords: ['color picker', 'colour picker', 'color input'],
        components: ['ColorPicker'],
        notes: 'Hex colour picker with opacity support.',
    },
    {
        keywords: ['date picker', 'date input', 'date field', 'calendar input'],
        components: ['DatePicker'],
        notes: 'Date field + calendar popup. Use `onChange` with ISO date strings.',
    },
    {
        keywords: ['file input', 'file upload', 'upload', 'file picker'],
        components: ['FileInput'],
        notes: 'Styled file picker. Supports `accept`, `multiple`, and drag-and-drop.',
    },
    {
        keywords: ['header', 'app header', 'top navigation', 'site header'],
        components: ['CmHeader'],
        notes: 'The Campaign Monitor global app header. Requires `HeaderDataProvider` for data fetching.',
    },
    {
        keywords: ['codeblock', 'code block', 'code snippet', 'syntax highlight'],
        components: ['CodeBlock'],
        notes: 'Syntax-highlighted code display powered by Prism.',
    },
];

/**
 * Score a Figma description against the mapping table.
 * Returns up to 5 matches, sorted by relevance (most specific keyword match first).
 */
export function suggestComponents(description) {
    const query = description.toLowerCase();
    const scored = [];

    for (const entry of FIGMA_MAPPING) {
        let score = 0;
        for (const kw of entry.keywords) {
            if (query.includes(kw)) {
                score += kw.split(' ').length * 2;
            }
        }
        if (score > 0) scored.push({score, ...entry});
    }

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 5).map(({score: _s, keywords: _k, ...rest}) => rest);
}

// ─────────────────────────────────────────────────────────────────────────────
// Code generation
// ─────────────────────────────────────────────────────────────────────────────

/** Return the npm import path for a component name. */
export function importPath(componentName, registry = REGISTRY) {
    const entry = registry.get(componentName);
    return entry ? entry.packageName : `@cmds/${componentName.toLowerCase()}`;
}

/**
 * Format a prop value for JSX:
 *   - plain strings → "value"
 *   - expressions / booleans / numbers → {value}
 */
export function formatPropValue(value) {
    if (typeof value === 'string') {
        if (
            value.startsWith('(') ||
            value.startsWith('{') ||
            value.startsWith('[') ||
            value.includes('=>') ||
            value === 'true' ||
            value === 'false' ||
            /^\d/.test(value)
        ) {
            return `{${value}}`;
        }
        return `"${value}"`;
    }
    if (typeof value === 'boolean') return `{${value}}`;
    if (typeof value === 'number') return `{${value}}`;
    return `{${JSON.stringify(value)}}`;
}

/**
 * Generate a JSX snippet for a single component with the given props and children.
 */
export function generateCode(componentName, userProps = {}, children = null) {
    const propLines = Object.entries(userProps)
        .map(([k, v]) => `    ${k}=${formatPropValue(v)}`)
        .join('\n');

    const openTag = propLines ? `<${componentName}\n${propLines}\n>` : `<${componentName}>`;

    if (children) return `${openTag}\n    ${children}\n</${componentName}>`;
    if (!propLines) return `<${componentName} />`;
    return `<${componentName}\n${propLines}\n/>`;
}
