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
		'id': '$cmds-choice-input-size',
		'value': '16',
		category: categories.size,
	},
	{
		'id': '$cmds-choice-label-color',
		'value': '$cmds-g-color-grey-900',
		category: categories.color,
	},
	{
		'id': '$cmds-choice-label-font-size',
		'value': '$cmds-g-form-label-font-size',
		category: categories.type,
	},
	{
		'id': '$cmds-choice-heading-color',
		'value': '$cmds-g-color-grey-800',
		category: categories.color,
	},
	{
		'id': '$cmds-choice-heading-font-size',
		'value': '$cmds-g-font-size',
		category: categories.type,
	},
	{
		'id': '$cmds-choice-heading-font-weight',
		'value': '$cmds-g-font-weight-bold',
		category: categories.type,
	},
	{
		'id': '$cmds-choice-description-color',
		'value': '$cmds-g-color-grey-500',
		category: categories.color,
	},
	{
		'id': '$cmds-choice-description-font-size',
		'value': '$cmds-g-font-size-small',
		category: categories.type,
	},
	{
		'id': '$cmds-choice-icon-color',
		'value': '$cmds-g-color-blue-400',
		category: categories.color,
	},
	{
		'id': '$cmds-choice-styled-size',
		'value': '16',
		category: categories.size,
	},
	{
		'id': '$cmds-choice-styled-border-color',
		'value': '$cmds-g-color-medium-grey',
		category: categories.color,
	},
	{
		'id': '$cmds-choice-styled-checked-background-color',
		'value': '$cmds-g-color-blue-400',
		category: categories.color,
	},
	{
		'id': '$cmds-choice-styled-indeterminate-border-color',
		'value': '$cmds-g-color-medium-grey',
		category: categories.color,
	},
	{
		'id': '$cmds-choice-styled-radio-background',
		'value': '$cmds-g-color-white',
		category: categories.color,
	},
	{
		'id': '$cmds-choice-styled-radio-size',
		'value': '6',
		category: categories.size,
	},
	{
		'id': '$cmds-choice-panel-label-background-color',
		'value': '$cmds-g-color-white',
		category: categories.color,
	},
	{
		'id': '$cmds-choice-panel-label-border-color',
		'value': '$cmds-g-color-border-primary',
		category: categories.border,
	},
	{
		'id': '$cmds-choice-panel-label-border-radius',
		'value': '$cmds-g-border-radius-small',
		category: categories.border,
	},
	{
		'id': '$cmds-choice-panel-label-shadow',
		'value': '0 2px 0 rgba($cmds-g-color-grey-400, 0.3)',
		category: categories.shadow,
	},
	{
		'id': '$cmds-choice-panel-label-checked-border-color',
		'value': '$cmds-g-color-blue-400',
		category: categories.border,
	},
	{
		'id': '$cmds-choice-panel-label-focus-border-color',
		'value': '$cmds-g-color-blue-400',
		category: categories.border,
	},
	{
		'id': '$cmds-choice-panel-label-focus-shadow',
		'value': '0 2px 0 rgba($cmds-g-color-grey-400, 0.3), 0 0 2px rgba($cmds-g-color-blue-500, 0.5)',
		category: categories.shadow,
	},
	{
		'id': '$cmds-choice-panel-label-checked-heading-color',
		'value': '$cmds-g-color-grey-900',
		category: categories.color,
	},
	{
		'id': '$cmds-choice-panel-label-checked-description-color',
		'value': '$cmds-g-color-grey-700',
		category: categories.color,
	},
	{
		'id': '$cmds-choice-compact-panel-font-size',
		'value': '$cmds-g-font-size-small',
		category: categories.type,
	},
	{
		'id': '$cmds-choice-compact-panel-font-weight',
		'value': '$cmds-g-font-weight-normal',
		category: categories.type,
	},
	{
		'id': '$cmds-choice-envelope-bridge-checkbox-size',
		'value': '24',
		category: categories.size,
	},
	{
		'id': '$cmds-choice-envelope-bridge-checkbox-inner-horizontal-size',
		'value': '12',
		category: categories.size,
	},
	{
		'id': '$cmds-choice-envelope-bridge-checkbox-inner-vertical-size',
		'value': '8',
		category: categories.size,
	},
	{
		'id': '$cmds-choice-envelope-bridge-checkbox-inner-border-width',
		'value': '3',
		category: categories.border,
	},
	{
		'id': '$cmds-choice-envelope-bridge-checkbox-border-radius',
		'value': '$cmds-g-border-radius-small',
		category: categories.border,
	},
	{
		'id': '$cmds-choice-envelope-bridge-checkbox-border-width',
		'value': '2',
		category: categories.border,
	},
	{
		'id': '$cmds-choice-envelope-bridge-checkbox-label-font-size',
		'value': '$cmds-g-font-size',
		category: categories.type,
	},
	{
		'id': '$cmds-choice-envelope-bridge-checkbox-label-spacing',
		'value': '$cmds-g-space-base',
		category: categories.spacing,
	},
	{
		'id': '$cmds-choice-envelope-bridge-radio-checked-background',
		'value': '$cmds-g-color-white',
		category: categories.color,
	},
	{
		'id': '$cmds-choice-envelope-bridge-radio-size',
		'value': '24',
		category: categories.size,
	},
	{
		'id': '$cmds-choice-envelope-bridge-radio-inner-size',
		'value': '16',
		category: categories.size,
	},
	{
		'id': '$cmds-choice-envelope-bridge-radio-inner-background',
		'value': '$cmds-g-color-blue-400',
		category: categories.color,
	},
];

module.exports = variables;