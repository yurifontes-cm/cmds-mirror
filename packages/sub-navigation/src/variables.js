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
        'id': '$cmds-sub-navigation-focus-outer-ring-color',
        'value': '$cmds-g-color-focus',
        category: categories.color,
        displayProperty: 'background',
    },
	{
        id: '$cmds-sub-navigation-focus-inner-ring-color',
        value: '$cmds-g-form-focus-inner-ring-color',
        category: categories.color,
        displayProperty: 'background',
    },
	{
        id: '$cmds-sub-navigation-group-title-border-color-responsive',
        value: '$cmds-g-color-grey-200',
        category: categories.color,
        displayProperty: 'background',
    },
	{
        id: '$cmds-sub-navigation-item-text-color',
        value: '$cmds-g-color-text-primary',
        category: categories.color,
        displayProperty: 'background',
    },
	{
        id: '$cmds-sub-navigation-item-hover-color',
        value: '$cmds-g-color-link',
        category: categories.color,
        displayProperty: 'background',
    },
	{
        id: '$cmds-sub-navigation-item-active-link-color',
        value: '$cmds-g-color-link',
        category: categories.color,
        displayProperty: 'background',
    },
	{
        id: '$cmds-sub-navigation-item-active-font-weight',
        value: '$cmds-g-font-weight--medium',
        category: categories.color,
        displayProperty: 'background',
    },
	{
        id: '$cmds-sub-navigation-item-disabled-link-color',
        value: '$cmds-g-color-text-secondary-medium',
        category: categories.color,
        displayProperty: 'background',
    },
	{
        id: '$cmds-sub-navigation-item-border-color-responsive',
        value: '$cmds-g-color-grey-200',
        category: categories.color,
        displayProperty: 'background',
    },
	{
		id: '$cmds-sub-navigation-group-title-spacing',
		value: '$cmds-g-space-small',
		displayProperty: 'padding',
		category: categories.size,
	},
	{
		id: '$cmds-sub-navigation-group-spacing-between',
		value: '$cmds-g-space-small',
		displayProperty: 'padding',
		category: categories.size,
	},
	{
		id: '$cmds-sub-navigation-menu-spacing-bottom',
		value: '$cmds-g-space-regular',
		displayProperty: 'padding',
		category: categories.size,
	},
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
];

module.exports = variables;