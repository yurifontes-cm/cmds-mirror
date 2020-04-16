const categories = {
	color: 'Color',
	type: 'Typography',
	size: 'Size',
	spacing: 'Spacing',
	border: 'Border',
	shadow: 'Shadow',
	layer: 'Layers',
	motion: 'Motion',
}

const variables = [
	{
		'id': '$cmds-codeblock-font-family',
		'value': '"Consolas", "Bitstream Vera Sans Mono", "Courier New", Courier, monospace',
		category: categories.type,
	},
	{
		'id': '$cmds-codeblock-select-color',
		'value': '#c1def1',
		category: categories.color,
	},
	{
		'id': '$cmds-button-padding-ends',
		'value': '$cmds-g-spacing-small',
		category: categories.spacing,
	},
	{
		'id': '$cmds-button-padding-sides',
		'value': '$cmds-g-spacing-large',
		category: categories.spacing,
	},
	{
		'id': '$cmds-button-transform-pressed',
		'value': 'translateY(rem(1))',
		category: 'none',
	},
	{
		'id': '$cmds-button-transition',
		'value': '0.1s',
		category: categories.motion,
	},
	{
		'id': '$cmds-codeblock-background-color',
		'value': '$cmds-g-color-white',
		category: categories.color,
	},
	{
		'id': '$cmds-codeblock-border-color',
		'value': '$cmds-g-color-grey-200',
		category: categories.border,
	},
	{
		'id': '$cmds-codeblock-border-radius',
		'value': '$cmds-g-border-radius-small',
		category: categories.border,
	},
	{
		'id': '$cmds-codeblock-font-family',
		'value': '$cmds-codeblock-font-family',
		category: categories.border,
	},
	{
		'id': '$cmds-codeblock-font-size',
		'value': '$cmds-g-font-size',
		category: categories.type,
	},
	{
		'id': '$cmds-codeblock-line-height',
		'value': '1.1875',
		category: categories.type,
	},
	{
		'id': '$cmds-codeblock-no-syntax-color',
		'value': '$cmds-g-color-grey-900',
		category: categories.color,
	},
	{
		'id': '$cmds-codeblock-suffix-text-color',
		'value': '$cmds-g-color-grey-600',
		category: categories.color,
	},
	{
		'id': '$cmds-codeblock-css-attribute-value-color',
		'value': '$cmds-g-color-periwinkle',
		category: categories.color,
	},
	{
		'id': '$cmds-codeblock-css-property-color',
		'value': '$cmds-g-color-tangerine',
		category: categories.color,
	},
	{
		'id': '$cmds-codeblock-css-attribute-name-color',
		'value': '$cmds-g-color-grey',
		category: categories.color,
	},
	{
		'id': '$cmds-codeblock-button-background-color',
		'value': '$cmds-g-color-white',
		category: categories.color,
	},
	{
		'id': '$cmds-codeblock-button-hover-background-color',
		'value': '$cmds-g-color-grey-50',
		category: categories.color,
	},
	{
		'id': '$cmds-codeblock-button-focus-background-color',
		'value': '$cmds-g-color-grey-200',
		category: categories.color,
	},
	{
		'id': '$cmds-codeblock-button-border-color',
		'value': '$cmds-g-color-grey-300',
		category: categories.border,
	},
	{
		'id': '$cmds-codeblock-button-border-radius',
		'value': '$cmds-g-border-radius-small',
		category: categories.border,
	},
	{
		'id': '$cmds-codeblock-button-shadow',
		'value': 'inset 0 1px 0 0 $cmds-g-color-white',
		category: categories.shadow,
	},
	{
		'id': '$cmds-codeblock-button-color',
		'value': '$cmds-g-color-grey-900',
		category: categories.color,
	},
	{
		'id': '$cmds-codeblock-button-font-family',
		'value': '$cmds-g-font-family',
		category: categories.type,
	},
	{
		'id': '$cmds-codeblock-button-font-size',
		'value': '$cmds-g-font-size',
		category: categories.type,
	},
	{
		'id': '$cmds-codeblock-button-font-weight',
		'value': '$cmds-g-font-weight-bold',
		category: categories.type,
	},
];

module.exports = variables;