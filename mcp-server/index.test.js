/**
 * CMDS MCP Server — test suite
 * Run with: node --test index.test.js
 *
 * Uses Node's built-in test runner (node:test) — no extra dependencies.
 */

import {describe, it} from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

import {
    parseIndexExports,
    findSourceFile,
    buildRegistry,
    parseInterfaceBlock,
    extractProps,
    loadSnippet,
    suggestComponents,
    formatPropValue,
    generateCode,
    importPath,
    REGISTRY,
    PACKAGES_DIR,
} from './lib.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PKG = (name) => path.join(PACKAGES_DIR, name);

// ─────────────────────────────────────────────────────────────────────────────
// parseIndexExports
// ─────────────────────────────────────────────────────────────────────────────

describe('parseIndexExports', () => {
    it('extracts single named export', () => {
        const file = path.join(PKG('button'), 'src', 'index.ts');
        const exports = parseIndexExports(file);
        assert.ok(exports.includes('Button'), 'should include Button');
        assert.ok(exports.includes('IconButton'), 'should include IconButton');
        assert.ok(exports.includes('FilterButton'), 'should include FilterButton');
    });

    it('extracts exports from input package', () => {
        const file = path.join(PKG('input'), 'src', 'index.ts');
        const exports = parseIndexExports(file);
        assert.ok(exports.includes('Input'));
        assert.ok(exports.includes('SearchInput'));
    });

    it('returns empty array for non-existent file', () => {
        const exports = parseIndexExports('/does/not/exist.ts');
        assert.deepEqual(exports, []);
    });

    it('deduplicates repeated exports', () => {
        const exports = parseIndexExports(path.join(PKG('button'), 'src', 'index.ts'));
        const unique = new Set(exports);
        assert.equal(exports.length, unique.size, 'no duplicates');
    });
});

// ─────────────────────────────────────────────────────────────────────────────
// findSourceFile
// ─────────────────────────────────────────────────────────────────────────────

describe('findSourceFile', () => {
    it('finds Button.tsx in button package', () => {
        const file = findSourceFile(PKG('button'), 'Button');
        assert.ok(file, 'should find a file');
        assert.ok(file.endsWith('Button.tsx'));
    });

    it('finds Lozenge.tsx in lozenge package', () => {
        const file = findSourceFile(PKG('lozenge'), 'Lozenge');
        assert.ok(file?.endsWith('Lozenge.tsx'));
    });

    it('returns null for a component that does not exist', () => {
        const file = findSourceFile(PKG('button'), 'NonExistentWidget');
        assert.equal(file, null);
    });
});

// ─────────────────────────────────────────────────────────────────────────────
// buildRegistry / REGISTRY
// ─────────────────────────────────────────────────────────────────────────────

describe('buildRegistry', () => {
    it('returns a Map', () => {
        assert.ok(REGISTRY instanceof Map);
    });

    it('contains core CMDS components', () => {
        const expected = ['Button', 'Input', 'Select', 'Dialog', 'Banner', 'Toggle', 'Card', 'Avatar', 'Lozenge'];
        for (const name of expected) {
            assert.ok(REGISTRY.has(name), `REGISTRY should contain ${name}`);
        }
    });

    it('excludes deprecated exports', () => {
        for (const name of REGISTRY.keys()) {
            assert.ok(!name.endsWith('Deprecated'), `${name} should not be in registry`);
        }
    });

    it('excludes type-only exports', () => {
        for (const name of REGISTRY.keys()) {
            assert.ok(!name.endsWith('Props'), `${name} (Props) should not be in registry`);
            assert.ok(!name.endsWith('Type'), `${name} (Type) should not be in registry`);
        }
    });

    it('each entry has packageName, pkgDir, and allExports', () => {
        const entry = REGISTRY.get('Button');
        assert.ok(entry.packageName.startsWith('@cmds/'));
        assert.ok(typeof entry.pkgDir === 'string');
        assert.ok(Array.isArray(entry.allExports));
    });

    it('Button belongs to @cmds/button', () => {
        assert.equal(REGISTRY.get('Button').packageName, '@cmds/button');
    });

    it('Input belongs to @cmds/input', () => {
        assert.equal(REGISTRY.get('Input').packageName, '@cmds/input');
    });

    it('excludes website and testcomponent packages', () => {
        for (const entry of REGISTRY.values()) {
            assert.ok(!entry.pkgDir.includes('/website'));
            assert.ok(!entry.pkgDir.includes('/testcomponent'));
        }
    });
});

// ─────────────────────────────────────────────────────────────────────────────
// parseInterfaceBlock
// ─────────────────────────────────────────────────────────────────────────────

describe('parseInterfaceBlock', () => {
    it('parses required and optional props', () => {
        const block = `
    /**
     * The component id.
     */
    id: string;
    /**
     * Whether disabled.
     */
    disabled?: boolean;
`;
        const props = parseInterfaceBlock(block);
        const id = props.find((p) => p.name === 'id');
        const disabled = props.find((p) => p.name === 'disabled');

        assert.ok(id, 'should parse id prop');
        assert.equal(id.type, 'string');
        assert.equal(id.required, true);
        assert.ok(id.description.includes('component id'));

        assert.ok(disabled, 'should parse disabled prop');
        assert.equal(disabled.type, 'boolean');
        assert.equal(disabled.required, false);
    });

    it('parses union types', () => {
        const block = `appearance: 'primary' | 'secondary' | 'outline';`;
        const props = parseInterfaceBlock(block);
        assert.equal(props[0].name, 'appearance');
        assert.ok(props[0].type.includes('primary'));
        assert.ok(props[0].type.includes('secondary'));
    });

    it('handles multi-line generic types', () => {
        const block = `
    onChange?: (event: React.FormEvent<HTMLInputElement>) => void;
`;
        const props = parseInterfaceBlock(block);
        assert.equal(props[0].name, 'onChange');
        assert.equal(props[0].required, false);
        assert.ok(props[0].type.includes('FormEvent'));
    });

    it('truncates very long types', () => {
        const longType = `'${'a'.repeat(60)}' | '${'b'.repeat(60)}'`;
        const block = `foo: ${longType};`;
        const props = parseInterfaceBlock(block);
        assert.ok(props[0].type.length <= 120);
        assert.ok(props[0].type.endsWith('...'));
    });

    it('returns empty array for empty block', () => {
        assert.deepEqual(parseInterfaceBlock('   '), []);
    });
});

// ─────────────────────────────────────────────────────────────────────────────
// extractProps
// ─────────────────────────────────────────────────────────────────────────────

describe('extractProps', () => {
    it('extracts Button props from source', () => {
        const {sourceFile} = REGISTRY.get('Button');
        const props = extractProps(sourceFile);
        const names = props.map((p) => p.name);

        assert.ok(names.includes('id'), 'id is a required prop');
        assert.ok(names.includes('appearance'), 'appearance is a required prop');
        assert.ok(names.includes('disabled'), 'disabled is an optional prop');
        assert.ok(names.includes('isLoading'), 'isLoading is an optional prop');
    });

    it('marks required vs optional correctly for Button', () => {
        const {sourceFile} = REGISTRY.get('Button');
        const props = extractProps(sourceFile);
        const id = props.find((p) => p.name === 'id');
        const disabled = props.find((p) => p.name === 'disabled');
        assert.equal(id.required, true);
        assert.equal(disabled.required, false);
    });

    it('extracts Input props including label', () => {
        const {sourceFile} = REGISTRY.get('Input');
        const props = extractProps(sourceFile);
        const label = props.find((p) => p.name === 'label');
        assert.ok(label, 'Input should have a label prop');
        assert.equal(label.required, true);
    });

    it('includes JSDoc descriptions', () => {
        const {sourceFile} = REGISTRY.get('Button');
        const props = extractProps(sourceFile);
        const id = props.find((p) => p.name === 'id');
        assert.ok(id.description.length > 0, 'id should have a description');
    });

    it('returns empty array for null source file', () => {
        assert.deepEqual(extractProps(null), []);
    });

    it('returns empty array for non-existent file', () => {
        assert.deepEqual(extractProps('/does/not/exist.tsx'), []);
    });
});

// ─────────────────────────────────────────────────────────────────────────────
// loadSnippet
// ─────────────────────────────────────────────────────────────────────────────

describe('loadSnippet', () => {
    it('returns a snippet for Button', () => {
        const snippet = loadSnippet('Button');
        assert.ok(snippet, 'should return a snippet');
        assert.ok(snippet.includes('<Button'), 'snippet should contain <Button');
    });

    it('returns a snippet for Input', () => {
        const snippet = loadSnippet('Input');
        assert.ok(snippet?.includes('<Input'));
    });

    it('returns a snippet for Card', () => {
        const snippet = loadSnippet('Card');
        assert.ok(snippet?.includes('<Card'));
    });

    it('returns a snippet for Select', () => {
        const snippet = loadSnippet('Select');
        assert.ok(snippet?.includes('<Select'));
    });

    it('returns null for a component without a documented snippet', () => {
        const snippet = loadSnippet('Spinner');
        assert.equal(snippet, null);
    });

    it('returns null for an unknown component name', () => {
        const snippet = loadSnippet('NonExistentWidget99');
        assert.equal(snippet, null);
    });
});

// ─────────────────────────────────────────────────────────────────────────────
// suggestComponents
// ─────────────────────────────────────────────────────────────────────────────

describe('suggestComponents', () => {
    it('maps "primary button" to Button', () => {
        const results = suggestComponents('primary button');
        const names = results.flatMap((r) => r.components);
        assert.ok(names.includes('Button'));
    });

    it('maps "error banner" to Banner', () => {
        const results = suggestComponents('error banner');
        const names = results.flatMap((r) => r.components);
        assert.ok(names.includes('Banner'));
    });

    it('maps "searchable dropdown" to Typeahead', () => {
        const results = suggestComponents('searchable dropdown');
        const names = results.flatMap((r) => r.components);
        assert.ok(names.includes('Typeahead'));
    });

    it('maps "modal dialog" to Dialog variants', () => {
        const results = suggestComponents('modal dialog');
        const names = results.flatMap((r) => r.components);
        assert.ok(names.some((n) => n.includes('Dialog')));
    });

    it('maps "loading spinner" to Spinner', () => {
        const results = suggestComponents('loading spinner');
        const names = results.flatMap((r) => r.components);
        assert.ok(names.includes('Spinner'));
    });

    it('maps "user avatar" to Avatar', () => {
        const results = suggestComponents('user avatar');
        const names = results.flatMap((r) => r.components);
        assert.ok(names.includes('Avatar'));
    });

    it('maps "data table" to Table', () => {
        const results = suggestComponents('data table');
        const names = results.flatMap((r) => r.components);
        assert.ok(names.includes('Table'));
    });

    it('returns no more than 5 results', () => {
        const results = suggestComponents('button input select toggle checkbox radio');
        assert.ok(results.length <= 5);
    });

    it('returns empty array for unrecognised description', () => {
        const results = suggestComponents('xyzzy42 frob nozzle');
        assert.deepEqual(results, []);
    });

    it('is case-insensitive', () => {
        const lower = suggestComponents('button');
        const upper = suggestComponents('BUTTON');
        assert.deepEqual(
            lower.map((r) => r.components),
            upper.map((r) => r.components)
        );
    });

    it('ranks more specific keyword matches higher', () => {
        // "primary button" is a more specific keyword than "button" alone
        const results = suggestComponents('primary button');
        assert.equal(results[0].components[0], 'Button');
    });
});

// ─────────────────────────────────────────────────────────────────────────────
// formatPropValue
// ─────────────────────────────────────────────────────────────────────────────

describe('formatPropValue', () => {
    it('wraps plain strings in double quotes', () => {
        assert.equal(formatPropValue('hello'), '"hello"');
    });

    it('wraps arrow functions in {}', () => {
        assert.equal(formatPropValue('() => handleClick()'), '{() => handleClick()}');
    });

    it('wraps array literals in {}', () => {
        assert.equal(formatPropValue('[1, 2, 3]'), '{[1, 2, 3]}');
    });

    it('wraps object literals in {}', () => {
        assert.equal(formatPropValue('{foo: "bar"}'), '{{foo: "bar"}}');
    });

    it('wraps the string "true" in {}', () => {
        assert.equal(formatPropValue('true'), '{true}');
    });

    it('wraps the string "false" in {}', () => {
        assert.equal(formatPropValue('false'), '{false}');
    });

    it('wraps numeric strings in {}', () => {
        assert.equal(formatPropValue('42'), '{42}');
    });

    it('wraps boolean true in {}', () => {
        assert.equal(formatPropValue(true), '{true}');
    });

    it('wraps boolean false in {}', () => {
        assert.equal(formatPropValue(false), '{false}');
    });

    it('wraps numbers in {}', () => {
        assert.equal(formatPropValue(100), '{100}');
    });

    it('JSON-serialises objects', () => {
        assert.equal(formatPropValue({a: 1}), '{{"a":1}}');
    });
});

// ─────────────────────────────────────────────────────────────────────────────
// generateCode
// ─────────────────────────────────────────────────────────────────────────────

describe('generateCode', () => {
    it('generates a self-closing tag when no props or children', () => {
        const code = generateCode('Spinner');
        assert.equal(code, '<Spinner />');
    });

    it('generates a self-closing tag with props', () => {
        const code = generateCode('Divider', {});
        assert.equal(code, '<Divider />');
    });

    it('generates JSX with props', () => {
        const code = generateCode('Button', {id: 'my-btn', appearance: 'flat-primary'});
        assert.ok(code.includes('id="my-btn"'));
        assert.ok(code.includes('appearance="flat-primary"'));
        assert.ok(code.startsWith('<Button'));
    });

    it('wraps children between open and close tags', () => {
        const code = generateCode('Button', {id: 'my-btn'}, 'Click me');
        assert.ok(code.includes('Click me'));
        assert.ok(code.includes('</Button>'));
    });

    it('formats boolean props with {}', () => {
        const code = generateCode('Toggle', {isChecked: true});
        assert.ok(code.includes('isChecked={true}'));
    });

    it('formats expression props with {}', () => {
        const code = generateCode('Button', {onClick: '() => doSomething()'});
        assert.ok(code.includes('onClick={() => doSomething()}'));
    });

    it('generates a tag with children but no props', () => {
        const code = generateCode('Banner', {}, 'Something went wrong');
        assert.ok(code.includes('<Banner>'));
        assert.ok(code.includes('Something went wrong'));
        assert.ok(code.includes('</Banner>'));
    });
});

// ─────────────────────────────────────────────────────────────────────────────
// importPath
// ─────────────────────────────────────────────────────────────────────────────

describe('importPath', () => {
    it('returns correct package for Button', () => {
        assert.equal(importPath('Button'), '@cmds/button');
    });

    it('returns correct package for Input', () => {
        assert.equal(importPath('Input'), '@cmds/input');
    });

    it('returns correct package for Dialog', () => {
        assert.equal(importPath('Dialog'), '@cmds/dialog');
    });

    it('falls back gracefully for unknown component', () => {
        const pkg = importPath('UnknownWidget');
        assert.ok(pkg.startsWith('@cmds/'));
        assert.ok(pkg.includes('unknownwidget'));
    });
});
