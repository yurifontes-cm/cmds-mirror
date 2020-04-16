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
		'id': '$cmds-card-title-font-size',
		'value': '20',
		category: categories.type,
	},
	{
		'id': '$cmds-card-favorite-icon-dimensions',
		'value': '40',
		category: categories.size,
	},
	{
		'id': '$cmds-card-background-color',
		'value': '$cmds-g-color-white',
		category: categories.color,
	},
	{
		'id': '$cmds-card-border-color',
		'value': '$cmds-g-color-border-primary',
		category: categories.border,
	},
	{
		'id': '$cmds-card-shadow-color',
		'value': 'rgba(142, 154, 173, 0.1)',
		category: categories.shadow,
	},
	{
		'id': '$cmds-card-border-radius',
		'value': '$cmds-g-border-radius-small',
		category: categories.border,
	},
	{
		'id': '$cmds-card-width',
		'value': '300',
		category: categories.size,
	},
	{
		'id': '$cmds-card-active-border-color',
		'value': '$cmds-g-color-blue-600',
		category: categories.border,
	},
	{
		'id': '$cmds-card-selected-border-color',
		'value': '$cmds-g-color-blue-600',
		category: categories.border,
	},
	{
		'id': '$cmds-card-subtitle-font-size',
		'value': '$cmds-g-font-size-small',
		category: categories.type,
	},
	{
		'id': '$cmds-card-thumbnail-background-color',
		'value': 'rgba($cmds-g-color-light-grey, 0.5)',
		category: categories.color,
	},
	{
		'id': '$cmds-card-thumbnail-border-color',
		'value': '$cmds-g-color-border-primary',
		category: categories.border,
	},
	{
		'id': '$cmds-card-thumbnail-height',
		'value': '200',
		category: categories.size,
	},
	{
		'id': '$cmds-card-thumbnail-slot-text-color',
		'value': '$cmds-g-color-grey-700',
		category: categories.color,
	},
	{
		'id': '$cmds-card-thumbnail-slot-font-size',
		'value': '$cmds-g-font-size--small',
		category: categories.type,
	},
	{
		'id': '$cmds-card-thumbnail-link-focus-opacity',
		'value': '0.85',
		categories: 'none',
	},
	{
		'id': '$cmds-card-title-link-color',
		'value': '$cmds-g-color-blue-600',
		category: categories.color,
	},
	{
		'id': '$cmds-card-title-link-hover-color',
		'value': 'rgba($cmds-g-color-almost-black, 0.8)',
		category: categories.color,
	},
	{
		'id': '$cmds-card-title-link-focus-color',
		'value': 'rgba($cmds-g-color-almost-black, 0.8)',
		category: categories.color,
	},
	{
		'id': '$cmds-card-overflow-menu-trigger-color',
		'value': '$cmds-g-color-border-primary',
		category: categories.border,
	},
	{
		'id': '$cmds-card-icon-spacing-right',
		'value': '$cmds-g-space-tiny',
		category: categories.spacing,
	},
	{
		'id': '$cmds-card-title-spacing-bottom',
		'value': '$cmds-g-space-tiny',
		category: categories.spacing,
	},
	{
		'id': '$cmds-card-content-spacing',
		'value': '$cmds-g-space-base',
		category: categories.spacing,
	},
	{
		'id': '$cmds-card-content-spacing-bottom',
		'value': '$cmds-g-space-medium',
		category: categories.spacing,
	},
	{
		'id': '$cmds-card-actions-hidden-offset-height',
		'value': '32',
		category: categories.size,
	},
	{
		'id': '$cmds-card-favourite-border-radius',
		'value': '$cmds-g-border-radius-small',
		category: categories.border,
	},
	{
		'id': '$cmds-card-favourite-color',
		'value': '$cmds-g-color-medium-grey',
		category: categories.color,
	},
	{
		'id': '$cmds-card-favourite-hover-background-color',
		'value': 'rgba($cmds-g-color-grey-200, 0.6)',
		category: categories.color,
	},
	{
		'id': '$cmds-card-favourite-focus-background-color',
		'value': 'rgba($cmds-g-color-blue-500, 0.16)',
		category: categories.color,
	},
	{
		'id': '$cmds-card-choice-checkbox-size',
		'value': '24',
		category: categories.size,
	},
	{
		'id': '$cmds-card-choice-border-radius',
		'value': '$cmds-g-border-radius-small',
		category: categories.border,
	},
	{
		'id': '$cmds-card-choice-checkbox-inner-height',
		'value': '8',
		category: categories.size,
	},
	{
		'id': '$cmds-card-choice-checkbox-inner-width',
		'value': '16',
		category: categories.size,
	},
	{
		'id': '$cmds-card-choice-checkbox-border-width',
		'value': '2px',
		category: categories.size,
	},
	{
		'id': '$cmds-card-choice-checkbox-inner-border-width',
		'value': '3px',
		category: categories.size,
	},
];

module.exports = variables;