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
		"id": "$cmds-calendar-visible-width",
		"value": "318",
		category: categories.size,
		displayProperty: 'padding',
	},
	{
		"id": "$cmds-calendar-day-button-size",
		"value": "40",
		category: categories.size,
		displayProperty: 'padding',
	},
	{
		"id": "$cmds-calendar-day-button-hover-border-color",
		"value": "rgba($cmds-g-color-grey, 0.5)",
		category: categories.border,
		displayProperty: 'border',
	},
	{
		"id": "$cmds-calendar-day-button-border-radius",
		"value": "4",
		category: categories.border,
		displayProperty: 'border-radius',
	},
	{
		"id": "$cmds-calendar-day-button-current-background-color",
		"value": "rgba($cmds-g-color-blue-600, 0.5)",
		category: categories.color,
		displayProperty: 'background',
	},
	{
		"id": "$cmds-calendar-day-button-color",
		"value": "$cmds-g-color-black",
		category: categories.color,
		displayProperty: 'background',
	},
	{
		"id": "$cmds-calendar-day-button-selected-background-color",
		"value": "rgba($cmds-g-color-blue-600, 0.25)",
		category: categories.color,
		displayProperty: 'background',
	},
];

module.exports = variables;