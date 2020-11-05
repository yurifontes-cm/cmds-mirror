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
		'value': '$cmds-g-layer-7',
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
	{
		id: '$cmds-inline-dialog-button-border-radius',
		value: '$cmds-g-border-radius-small',
		category: categories.border,
		displayProperty: 'border',
	},
	{
		id: '$cmds-inline-dialog-button-border-color',
		value: '$cmds-g-color-border-primary',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		id: '$cmds-inline-dialog-button-text-color',
		value: '$cmds-g-color-text-primary',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		id: '$cmds-inline-dialog-button-dismissible-icon-color',
		value: '$cmds-g-color-text-secondary-medium',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		id: '$cmds-inline-dialog-button-background-color',
		value: '$cmds-g-color-white',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		id: '$cmds-inline-dialog-button-hover-background-color',
		value: '#fafafb',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		id: '$cmds-inline-dialog-button-focus-background-color',
		value: '$cmds-g-color-bg-medium',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		id: '$cmds-inline-dialog-button-dismissible-hover-background-color',
		value: '#fafafb',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		id: '$cmds-inline-dialog-button-dismissible-focus-color',
		value: '$cmds-g-color-blue-100',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		id: '$cmds-inline-dialog-button-dismissible-selected-color',
		value: '$cmds-g-color-bg-medium',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		id: '$cmds-inline-dialog-button-icon-left-spacing',
		value: '$cmds-g-space-tiny',
		category: categories.spacing,
		displayProperty: 'padding',
	},
	{
		id: '$cmds-inline-dialog-button-spacing',
		value: '12',
		category: categories.spacing,
		displayProperty: 'padding',
	},
	{
		id: '$cmds-inline-dialog-button-with-dismissible-spacing-right',
		value: '$cmds-g-space-tiny',
		category: categories.spacing,
		displayProperty: 'padding',
	},
	{
		id: '$cmds-inline-dialog-button-dismissible-button-horizontal-spacing',
		value: '4',
		category: categories.spacing,
		displayProperty: 'padding',
	},
];

module.exports = variables;
