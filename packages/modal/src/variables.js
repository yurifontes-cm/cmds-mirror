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
		'id': '$cmds-modal-vertical-spacing',
		'value': '$cmds-g-space-large',
		category: categories.spacing,
        displayProperty: 'padding',
	},
	{
		'id': '$cmds-modal-overlay-background-color',
		'value': 'rgba($cmds-g-color-white, 0.6)',
		category: categories.color,
        displayProperty: 'background',
	},
	{
		'id': '$cmds-modal-overlay-zindex-layer',
		'value': '$cmds-g-layer-8',
		category: categories.layer,
	},
	{
		'id': '$cmds-modal-takeover-background-color',
		'value': '$cmds-g-color-white',
		category: categories.color,
        displayProperty: 'background',
	},
	{
		'id': '$cmds-modal-inner-background-color',
		'value': '$cmds-g-color-white',
		category: categories.color,
        displayProperty: 'background',
	},
	{
		'id': '$cmds-modal-inner-border-color',
		'value': '$cmds-g-color-border-primary',
		category: categories.border,
        displayProperty: 'background',
	},
	{
		'id': '$cmds-modal-inner-border-radius',
		'value': '4',
		category: categories.border,
        displayProperty: 'border-radius',
	},
	{
		'id': '$cmds-modal-inner-bottom-margin',
		'value': '50',
		category: categories.spacing,
        displayProperty: 'padding',
	},
	{
		'id': '$cmds-modal-inner-zindex-layer',
		'value': '$cmds-g-layer-9',
		category: categories.layer,
		displayProperty: 'z-index',
	},
	{
		'id': '$cmds-modal-inner-inside-vertical-spacing',
		'value': '$cmds-g-space-large',
		category: categories.spacing,
        displayProperty: 'padding',
	},
	{
		'id': '$cmds-modal-action-between-spacing',
		'value': '$cmds-g-space-base',
		category: categories.spacing,
        displayProperty: 'padding',
	},
	{
		'id': '$cmds-modal-header-bottom-spacing',
		'value': '$cmds-g-space-medium',
		category: categories.spacing,
        displayProperty: 'padding',
	},
	{
		'id': '$cmds-modal-heading-font-size',
		'value': '$cmds-g-font-size-2x-large',
		category: categories.type,
		displayProperty: 'font-size'
	},
	{
		'id': '$cmds-modal-heading-font-weight',
		'value': '$cmds-g-font-weight-semi-bold',
		category: categories.type,
		displayProperty: 'font-weight'
	},
	{
		'id': '$cmds-modal-content-text-color',
		'value': '$cmds-g-color-grey-700',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-modal-size-large-inner-max-width',
		'value': '1314',
		category: categories.size,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-modal-size-large-inner-vertical-spacing',
		'value': '$cmds-g-space-base',
		category: categories.spacing,
        displayProperty: 'padding',
	},
	{
		'id': '$cmds-modal-size-large-inner-top-offset',
		'value': '50',
		category: categories.spacing,
        displayProperty: 'padding',
	},
	{
		'id': '$cmds-modal-size-large-mq-large-height-screen-inner-min-max-height',
		'value': '800',
		category: categories.size,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-modal-size-large-mq-large-height-screen-inner-top-offset',
		'value': '100',
		category: categories.spacing,
        displayProperty: 'padding',
	},
	{
		'id': '$cmds-modal-size-large-border-color',
		'value': '$cmds-g-color-grey-200',
		category: categories.border,
        displayProperty: 'background',
	},
	{
		'id': '$cmds-modal-size-large-header-bottom-spacing',
		'value': '$cmds-g-space-base',
		category: categories.spacing,
        displayProperty: 'padding',
	},
	{
		'id': '$cmds-modal-size-large-content-bottom-spacing',
		'value': '$cmds-g-space-large',
		category: categories.spacing,
        displayProperty: 'padding',
	},
	{
		'id': '$cmds-modal-size-large-heading-content-top-spacing',
		'value': '$cmds-g-space-large',
		category: categories.spacing,
        displayProperty: 'padding',
	},
	{
		'id': '$cmds-modal-size-large-footer',
		'value': '$cmds-g-space-base',
		category: categories.spacing,
        displayProperty: 'padding',
	},
	{
		'id': '$cmds-modal-structured-border-color',
		'value': '$cmds-g-color-grey-200',
		category: categories.border,
        displayProperty: 'background',
	},
	{
		'id': '$cmds-modal-structured-vertical-spacing',
		'value': '$cmds-g-space-base',
		category: categories.spacing,
        displayProperty: 'padding',
	},
];

module.exports = variables;