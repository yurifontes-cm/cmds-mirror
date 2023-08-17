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

/**
 * $cmds-sub-navigation-general-breakpoint-small: 520;
$cmds-sub-navigation-general-breakpoint-medium: 601;
$cmds-sub-navigation-general-breakpoint-large: 768;
 */

const variables = [
	{
		id: '$cmds-sub-navigation-general-breakpoint-small',
		value: '520',
		category: categories.size,
		displayProperty: 'padding',
	},
	{
		id: '$cmds-sub-navigation-general-breakpoint-medium',
		value: '601',
		category: categories.size,
		displayProperty: 'padding',
	},
	{
		id: '$cmds-sub-navigation-general-breakpoint-large',
		value: '768',
		category: categories.size,
		displayProperty: 'padding',
	},
	{
        'id': '$cmds-sub-navigation-focus-outer-ring-color',
        'value': '$cmds-g-color-focus',
        category: categories.color,
        displayProperty: 'background',
    },
	{
        id: '$cmds-subnavigation-focus-inner-ring-color',
        value: '$cmds-g-form-focus-inner-ring-color',
        category: categories.color,
        displayProperty: 'background',
    },
];

module.exports = variables;