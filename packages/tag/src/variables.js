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
		'id': '$cmds-tag-height',
		'value': '22',
		category: categories.size,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-tag-spacing',
		'value': '6',
		category: categories.spacing,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-tag-grid-spacing',
		'value': '6',
		category: categories.spacing,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-tag-label-padding-vertical',
		'value': '5',
		category: categories.spacing,
		displayProperty: 'padding',
	},
		{
		'id': '$cmds-tag-label-padding-horizontal',
		'value': '8',
		category: categories.spacing,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-tag-border-radius',
		'value': '3',
		category: categories.border,
		displayProperty: 'border',
	},
	{
		'id': '$cmds-tag-font-size',
		'value': '12',
		category: categories.type,
		displayProperty: 'font-size',
	},

	{
		'id': '$cmds-tag-text-color',
		'value': '#8a8b93',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-tag-delete-button-hover-text-color',
		'value': '#5d5d65',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-tag-delete-button-focus-background-color',
		'value': '#d1e2fc',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-tag-add-button-text-color',
		'value': '#509cf6',
		category: categories.color,
		displayProperty: 'background',
	},
];

module.exports = variables;