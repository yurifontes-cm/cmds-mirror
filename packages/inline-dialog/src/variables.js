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
		'id': '$cmds-inline-dialog-layer',
		'value': '7',
		category: categories.layer,
	},
	{
		'id': '$cmds-inline-dialog-box-background',
		'value': '$cmds-g-color-white',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-inline-dialog-box-border-color',
		'value': '$cmds-g-color-grey-300',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-inline-dialog-box-border-radius',
		'value': '6',
		category: categories.border,
		displayProperty: 'border-radius',
	},
	{
		'id': '$cmds-inline-dialog-box-shadow',
		'value': '0 2px 4px 0 rgba(67, 77, 93, 0.2)',
		category: categories.shadow,
		displayProperty: 'box-shadow',
	},
	{
		'id': '$cmds-inline-dialog-box-text-color',
		'value': '$cmds-g-color-grey-900',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-inline-dialog-box-font-size',
		'value': '$cmds-g-font-size',
		category: categories.type,
		displayProperty: 'font-size',
	},
	{
		'id': '$cmds-inline-dialog-box-min-width',
		'value': '255',
		category: categories.size,
		displayProperty: 'padding',
	},
];

module.exports = variables;