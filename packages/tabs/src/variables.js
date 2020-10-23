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
		'id': '$cmds-tabs-appearance-bright-color',
		'value': '$cmds-g-color-blue-500',
		category: categories.color,
        displayProperty: 'background',
	},
	{
		'id': '$cmds-tabs-appearance-dark-color',
		'value': '$cmds-g-color-grey-900',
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
		'id': '$cmds-tabs-tab-label-focus-border-color',
		'value': '$cmds-g-color-blue-400',
		category: categories.color,
        displayProperty: 'background',
	},
	{
		'id': '$cmds-tabs-tab-label-focus-glow-color-1',
		'value': 'rgba($cmds-g-color-grey-400, 0.3)',
		category: categories.color,
        displayProperty: 'background',
	},
	{
		'id': '$cmds-tabs-tab-label-focus-glow-color-2',
		'value': 'rgba($cmds-g-color-blue-500, 0.5)',
		category: categories.color,
        displayProperty: 'background',
	},
	{
		'id': '$cmds-tabs-tab-label-focus-shadow',
		'value': '0 0 2px $cmds-tabs-tab-label-focus-border-color, 0 2px 0 $cmds-tabs-tab-label-focus-glow-color-1, 0 0 2px $cmds-tabs-tab-label-focus-glow-color-2',
		category: categories.shadow,
        displayProperty: 'box-shadow',
	},
	{
		'id': '$cmds-tabs-tab-title-active-font-weight',
		'value': '$cmds-g-font-weight-bold',
		category: categories.type,
		displayProperty: 'font-weight',
	},
	{
		'id': '$cmds-tabs-tab-title-text-color',
		'value': '$cmds-g-color-grey-900',
		category: categories.color,
        displayProperty: 'background',
	},
	{
		'id': '$cmds-tabs-panel-text-color',
		'value': '$cmds-g-color-grey-900',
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