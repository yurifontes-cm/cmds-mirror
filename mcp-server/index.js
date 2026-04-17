#!/usr/bin/env node
/**
 * CMDS MCP Server — entry point
 *
 * Wires the core library (lib.js) up to the MCP stdio transport.
 * Business logic lives in lib.js and is tested independently.
 *
 * Tools exposed
 * ─────────────
 * list_components          – catalogue of every @cmds/* package + exports
 * get_component_api        – TypeScript props extracted from source
 * get_component_example    – canonical JSX snippet for a component
 * suggest_components       – map a Figma element description → CMDS components
 * generate_component_code  – produce ready-to-paste JSX from name + prop values
 */

import {Server} from '@modelcontextprotocol/sdk/server/index.js';
import {StdioServerTransport} from '@modelcontextprotocol/sdk/server/stdio.js';
import {CallToolRequestSchema, ListToolsRequestSchema} from '@modelcontextprotocol/sdk/types.js';

import {
    REGISTRY,
    extractProps,
    loadSnippet,
    suggestComponents,
    importPath,
    generateCode,
} from './lib.js';

// ─────────────────────────────────────────────────────────────────────────────
// Server
// ─────────────────────────────────────────────────────────────────────────────

const server = new Server(
    {name: 'cmds-mcp-server', version: '1.0.0'},
    {capabilities: {tools: {}}}
);

// ── Tool definitions ──────────────────────────────────────────────────────────

server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: [
        {
            name: 'list_components',
            description:
                'Returns the full catalogue of available CMDS React components. ' +
                'For each component you get the npm package name and all named exports. ' +
                'Use this first to understand what building blocks are available before ' +
                'mapping a Figma design to code.',
            inputSchema: {type: 'object', properties: {}, required: []},
        },
        {
            name: 'get_component_api',
            description:
                'Returns the TypeScript props interface for a CMDS component. ' +
                'Each prop includes its name, type, whether it is required, and a ' +
                'description extracted from JSDoc. Use this to understand exactly how ' +
                'to configure a component before generating code.',
            inputSchema: {
                type: 'object',
                properties: {
                    component_name: {
                        type: 'string',
                        description: 'The PascalCase component name, e.g. "Button", "Input", "Dialog".',
                    },
                },
                required: ['component_name'],
            },
        },
        {
            name: 'get_component_example',
            description:
                'Returns a canonical JSX usage snippet for a CMDS component, taken ' +
                'directly from the design-system documentation. Use this as a reference ' +
                'when generating code to match the intended usage pattern.',
            inputSchema: {
                type: 'object',
                properties: {
                    component_name: {
                        type: 'string',
                        description: 'The PascalCase component name, e.g. "Button", "Card", "Select".',
                    },
                },
                required: ['component_name'],
            },
        },
        {
            name: 'suggest_components',
            description:
                'Given a plain-English description of a Figma element or UI pattern, ' +
                'returns the most relevant CMDS components to use, along with usage ' +
                'notes and the correct npm import path. Use this to translate Figma ' +
                'layer names or design intent into the right component choices.',
            inputSchema: {
                type: 'object',
                properties: {
                    description: {
                        type: 'string',
                        description:
                            'A natural-language description of the Figma element, e.g. ' +
                            '"primary call-to-action button", "dropdown with search", ' +
                            '"error banner", "loading skeleton".',
                    },
                },
                required: ['description'],
            },
        },
        {
            name: 'generate_component_code',
            description:
                'Generates a ready-to-paste JSX snippet for one or more CMDS components, ' +
                'complete with import statements. Pass an array of component specs ' +
                '(name + props). The output is a self-contained React fragment you can ' +
                'drop straight into a feature file.',
            inputSchema: {
                type: 'object',
                properties: {
                    components: {
                        type: 'array',
                        description: 'One or more component specs to render.',
                        items: {
                            type: 'object',
                            properties: {
                                name: {type: 'string', description: 'PascalCase component name, e.g. "Button".'},
                                props: {
                                    type: 'object',
                                    description:
                                        'Key/value map of prop names to their values. ' +
                                        'JS expression strings (arrow functions, arrays, booleans) ' +
                                        'are wrapped in {} automatically.',
                                },
                                children: {type: 'string', description: 'Optional inner content / child text.'},
                            },
                            required: ['name'],
                        },
                    },
                },
                required: ['components'],
            },
        },
    ],
}));

// ── Tool handlers ─────────────────────────────────────────────────────────────

server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const {name, arguments: args} = request.params;

    // ── list_components ───────────────────────────────────────────────────────
    if (name === 'list_components') {
        const byPackage = new Map();
        for (const [componentName, entry] of REGISTRY.entries()) {
            if (!byPackage.has(entry.packageName)) {
                byPackage.set(entry.packageName, {package: entry.packageName, components: []});
            }
            byPackage.get(entry.packageName).components.push(componentName);
        }
        const catalogue = [...byPackage.values()].sort((a, b) => a.package.localeCompare(b.package));
        return {content: [{type: 'text', text: JSON.stringify(catalogue, null, 2)}]};
    }

    // ── get_component_api ─────────────────────────────────────────────────────
    if (name === 'get_component_api') {
        const {component_name} = args;
        const entry = REGISTRY.get(component_name);

        if (!entry) {
            return {
                content: [{
                    type: 'text',
                    text: `Unknown component "${component_name}". Call list_components to see what's available.`,
                }],
            };
        }

        const props = extractProps(entry.sourceFile);
        if (props.length === 0) {
            return {
                content: [{
                    type: 'text',
                    text: `No TypeScript props interface found for ${component_name}. Source file: ${entry.sourceFile ?? 'not found'}.`,
                }],
            };
        }

        const required = props.filter((p) => p.required);
        const optional = props.filter((p) => !p.required);

        const lines = [
            `# ${component_name} — Props`,
            `Import: \`import { ${component_name} } from '${entry.packageName}'\``,
            '',
            '## Required props',
            ...required.map((p) => `- **${p.name}**: \`${p.type}\`` + (p.description ? `  \n  ${p.description}` : '')),
            '',
            '## Optional props',
            ...optional.map((p) => `- **${p.name}?**: \`${p.type}\`` + (p.description ? `  \n  ${p.description}` : '')),
        ];

        return {content: [{type: 'text', text: lines.join('\n')}]};
    }

    // ── get_component_example ─────────────────────────────────────────────────
    if (name === 'get_component_example') {
        const {component_name} = args;
        const snippet = loadSnippet(component_name);
        const entry = REGISTRY.get(component_name);

        if (!snippet) {
            if (!entry) {
                return {
                    content: [{
                        type: 'text',
                        text: `No example found for "${component_name}" and the component is not in the registry.`,
                    }],
                };
            }

            const props = extractProps(entry.sourceFile);
            const requiredProps = props
                .filter((p) => p.required)
                .reduce((acc, p) => {
                    if (p.type === 'string') acc[p.name] = `your-${p.name}`;
                    else if (p.type === 'boolean') acc[p.name] = 'false';
                    else if (p.type.includes('=>')) acc[p.name] = '() => {}';
                    else acc[p.name] = `/* ${p.type} */`;
                    return acc;
                }, {});

            return {
                content: [{
                    type: 'text',
                    text:
                        `// No documented example — generated from required props:\n` +
                        `import { ${component_name} } from '${entry.packageName}';\n\n` +
                        generateCode(component_name, requiredProps),
                }],
            };
        }

        const pkg = entry?.packageName ?? `@cmds/${component_name.toLowerCase()}`;
        return {
            content: [{type: 'text', text: `import { ${component_name} } from '${pkg}';\n\n` + snippet}],
        };
    }

    // ── suggest_components ────────────────────────────────────────────────────
    if (name === 'suggest_components') {
        const {description} = args;
        const suggestions = suggestComponents(description);

        if (suggestions.length === 0) {
            return {
                content: [{
                    type: 'text',
                    text:
                        `No strong CMDS match found for "${description}".\n` +
                        `Call list_components to browse all available components.`,
                }],
            };
        }

        const lines = [`# Component suggestions for: "${description}"\n`];
        for (const s of suggestions) {
            lines.push(`## ${s.components.join(', ')}`);
            lines.push(
                s.components
                    .map((c) => {
                        const e = REGISTRY.get(c);
                        return `- Import: \`import { ${c} } from '${e?.packageName ?? '@cmds/' + c.toLowerCase()}'\``;
                    })
                    .join('\n')
            );
            lines.push(`**Usage notes:** ${s.notes}`);
            lines.push('');
        }

        return {content: [{type: 'text', text: lines.join('\n')}]};
    }

    // ── generate_component_code ───────────────────────────────────────────────
    if (name === 'generate_component_code') {
        const {components} = args;

        const importMap = new Map();
        for (const spec of components) {
            const pkg = importPath(spec.name);
            if (!importMap.has(pkg)) importMap.set(pkg, new Set());
            importMap.get(pkg).add(spec.name);
        }

        const importLines = [...importMap.entries()]
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([pkg, names]) => `import { ${[...names].join(', ')} } from '${pkg}';`);

        const jsxBlocks = components.map((spec) =>
            generateCode(spec.name, spec.props ?? {}, spec.children ?? null)
        );

        const jsx =
            components.length > 1
                ? `<>\n${jsxBlocks.map((b) => b.split('\n').map((l) => '  ' + l).join('\n')).join('\n')}\n</>`
                : jsxBlocks[0];

        return {content: [{type: 'text', text: [...importLines, '', jsx].join('\n')}]};
    }

    return {
        content: [{type: 'text', text: `Unknown tool: ${name}`}],
        isError: true,
    };
});

// ─────────────────────────────────────────────────────────────────────────────
// Start
// ─────────────────────────────────────────────────────────────────────────────

const transport = new StdioServerTransport();
await server.connect(transport);
