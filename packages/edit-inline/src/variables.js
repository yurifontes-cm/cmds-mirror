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
		'id': '$cmds-edit-inline-spacing',
		'value': '$cmds-g-spacing-small',
		category: categories.spacing,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-edit-inline-value-min-height',
		'value': '27',
		category: categories.size,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-edit-inline-input-shadow',
		'value': '0 1px 0 rgba($cmds-g-color-grey-700, 0.3)',
		category: categories.shadow,
		displayProperty: 'box-shadow',
	},
	{
		'id': '$cmds-edit-inline-underline-weight',
		'value': '1px',
		category: categories.size,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-edit-inline-height',
		'value': '27',
		category: categories.size,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-edit-inline-border-color',
		'value': '$cmds-g-color-border-primary',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-edit-inline-button-text-color',
		'value': '$cmds-g-color-almost-black',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		id: '$cmds-edit-inline-actions-font-size',
		value: '13',
		category: categories.type,
		displayProperty: 'font-size',
	},
	{
		'id': '$cmds-edit-inline-button-font-size',
		'value': '$cmds-g-font-size-2x-small',
		category: categories.type,
		displayProperty: 'font-size',
	},
	{
		id: '$cmds-edit-inline-actions-font-size',
		value: '13',
		category: categories.type,
		displayProperty: 'font-size',
	},
	{
		'id': '$cmds-edit-inline-underline-background-color',
		'value': '$cmds-g-color-blue-600',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-edit-inline-underline-shadow',
		'value': '0 1px 0 rgba($cmds-g-color-blue-600, 0.3)',
		category: categories.shadow,
		displayProperty: 'box-shadow',
	},
	{
		'id': '$cmds-edit-inline-underline-invalid-background-color',
		'value': '$cmds-g-color-red-500',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-edit-inline-underline-invalid-shadow',
		'value': '0 1px 0 rgba($cmds-g-color-red-500, 0.3)',
		category: categories.shadow,
		displayProperty: 'box-shadow',
	},
	{
		'id': '$cmds-edit-inline-cancel-inline-text-color',
		'value': '$cmds-g-color-almost-black',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-edit-inline-cancel-inline-font-size',
		'value': '$cmds-g-font-size-x-small',
		category: categories.type,
		displayProperty: 'font-size',
	},
	{
		'id': '$cmds-edit-inline-button-link-spacing',
		'value': '$cmds-g-spacing-2x-small',
		category: categories.spacing,
		displayProperty: 'padding',
	},
];

module.exports = variables;