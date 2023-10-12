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
        id: '$cmds-tabs-tab-outline-color-focus',
        value: '$cmds-g-color-blue-400',
        category: categories.color,
        displayProperty: 'background',
    },
	{
		'id': '$cmds-tabs-appearance-dark-color',
		'value': '$cmds-g-color-text-primary',
		category: categories.color,
        displayProperty: 'background',
	},
	{
		'id': '$cmds-tabs-appearance-lozenge-color',
		'value': '$cmds-g-color-text-primary',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-tabs-tab-list-border-color',
		'value': '$cmds-g-color-grey-400',
		category: categories.color,
        displayProperty: 'background',
	},
	{
		'id': '$cmds-tabs-tab-spacing-right',
		'value': '$cmds-g-space-large',
		category: categories.spacing,
        displayProperty: 'padding',
	},
	{
		'id': '$cmds-tabs-tab-label-border-thickness',
		'value': '5',
		category: categories.size,
	},
	{
		'id': '$cmds-tabs-tab-label-font-size',
		'value': '$cmds-g-font-size',
		category: categories.type,
	},
	{
		'id': '$cmds-tabs-tab-label-spacing-vertical',
		'value': '$cmds-g-space-tiny',
		category: categories.spacing,
        displayProperty: 'padding',
	},
	{
		'id': '$cmds-tabs-tab-title-active-font-weight',
		'value': '$cmds-g-font-weight-bold',
		category: categories.type,
		displayProperty: 'font-weight',
	},
	{
		'id': '$cmds-tabs-tab-title-text-color',
		'value': '$cmds-g-color-text-primary',
		category: categories.color,
        displayProperty: 'background',
	},
	{
		'id': '$cmds-tabs-panel-text-color',
		'value': '$cmds-g-color-text-primary',
		category: categories.color,
        displayProperty: 'background',
	},
	{
		'id': '$cmds-tabs-panel-spacing-above',
		'value': '$cmds-g-space-small',
		category: categories.spacing,
        displayProperty: 'padding',
	},
	{
		id: '$cmds-tabs-tab-label-spacing-horizontal',
		value: '$cmds-g-space-small',
		category: categories.spacing,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-tabs-supplementary-text-color',
		'value': '$cmds-g-color-grey-900',
		category: categories.color,
        displayProperty: 'background',
	},
];

module.exports = variables;