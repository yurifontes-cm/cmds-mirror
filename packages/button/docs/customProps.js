const customProps = [
    {
        name: '--cmds-interface-button-border-color',
        description: 'Access to button border-color',
    },
    {
        name: '--cmds-interface-button-text-shadow',
        description: 'Access to the text-shadow',
    },
    {
        name: '--cmds-interface-button-font-size',
        description: 'Access to the font-size',
    },
    {
        name: '--cmds-interface-button-font-weight',
        description: 'Access to the font-weight',
    },
    {
        name: '--cmds-interface-button-border-radius',
        description: 'Access to the border-radius',
    },
    {
        name: '--cmds-interface-button-padding',
        description: 'Access to the padding shorthand for the button',
    },
    {
        name: '--cmds-interface-button-icon-size',
        description: 'Button icon width and height',
    },
    {
        name: '--cmds-interface-button-icon-spacing',
        description: 'Spacing between the icon and text',
    },
    {
        name: '--cmds-interface-button-link-icon-spacing',
        description: 'Spacing between the icon and text for a link appearance button',
    },
    {
        name: '--cmds-interface-button-primary-background',
        description: 'Button primary appearance background shorthand',
    },
    {
        name: '--cmds-interface-button-primary-text-color',
        description: 'Button primary text color',
    },
    {
        name: '--cmds-interface-button-primary-text-color-hover',
        description: 'Button primary text color when hovered',
    },
    {
        name: '--cmds-interface-button-primary-background-hover',
        description: 'Button primary background shorthand when hovered',
    },
    {
        name: '--cmds-interface-button-primary-box-shadow-active',
        description: 'Button primary box-shadow when in an active state',
    },
    {
        name: '--cmds-interface-button-primary-text-shadow-active',
        description: 'Button primary text-shadow when in an active state',
    },
    {
        name: '--cmds-interface-button-primary-focus-inset-shadow-color',
        description: 'Button primary color of inset text-shadow',
    },
    {
        name: '--cmds-interface-button-primary-focus-ring-gap-color',
        description: 'Access to change the color of the area between the edge of the button and the focus ring',
    },
    {
        name: '--cmds-interface-button-primary-focus-ring-gap-weight',
        description: 'Access to change the weight of the area between the edge of the button and the focus ring',
    },
    {
        name: '--cmds-interface-button-primary-focus-ring-color',
        description: 'Access to change the colour of the blue focus ring',
    },
    {
        name: '--cmds-interface-button-primary-focus-ring-weight',
        description: 'Access to change the weight of the blue focus ring',
    },
    {
        name: '--cmds-interface-icon-button-border-radius',
        description: 'Access to the border-radius of IconButton',
    },
    {
        name: '--cmds-interface-icon-button-focus-ring-gap-color',
        description:
            'Access to change the color of the area between the edge of the button and the focus ring for IconButton',
    },
    {
        name: '--cmds-interface-icon-button-focus-ring-gap-weight',
        description:
            'Access to change the weight of the area between the edge of the button and the focus ring for IconButton',
    },
    {
        name: '--cmds-interface-icon-button-focus-ring-color',
        description: 'Access to change the colour of the focus ring for IconButton',
    },
    {
        name: '--cmds-interface-icon-button-focus-ring-weight',
        description: 'Access to change the weight of the focus ring for IconButton',
    },
    {
        name: '--cmds-interface-icon-button-none-icon-color',
        description: 'Access to change the color of the icon for IconButton appearance none',
    },
    {
        name: '--cmds-interface-icon-button-none-hover-icon-color',
        description: 'Access to change the hover color of the icon for IconButton appearance none',
    },
    {
        name: '--cmds-interface-icon-button-primary-border-color',
        description: 'Access to change the border color for IconButton appearance primary',
    },
    {
        name: '--cmds-interface-icon-button-primary-box-shadow',
        description: 'Access to change the box-shadow for IconButton appearance primary',
    },
    {
        name: '--cmds-interface-icon-button-primary-padding',
        description: 'Access to change the padding for IconButton appearance primary',
    },
    {
        name: '--cmds-interface-icon-button-primary-background',
        description: 'Access to change the background for IconButton appearance primary',
    },
    {
        name: '--cmds-interface-icon-button-primary-icon-color',
        description: 'Access to change the icon color for IconButton appearance primary',
    },
    {
        name: '--cmds-interface-icon-button-primary-icon-color-hover',
        description: 'Access to change the hover icon color for IconButton appearance primary',
    },
    {
        name: '--cmds-interface-icon-button-primary-background-hover',
        description: 'Access to change the hover background for IconButton appearance primary',
    },
    {
        name: '--cmds-interface-icon-button-primary-box-shadow-active',
        description: 'Access to change the active box-shadow for IconButton appearance primary',
    },
    {
        name: '--cmds-interface-icon-button-primary-focus-inset-shadow-color',
        description: 'Access to change the focus inset shadow color for IconButton appearance primary',
    },
    {
        name: '--cmds-interface-icon-button-secondary-padding',
        description: 'Access to change the padding for IconButton appearance secondary',
    },
    {
        name: '--cmds-interface-icon-button-simple-padding',
        description: 'Access to change the padding for IconButton appearance simple',
    },
    {
        name: '--cmds-interface-icon-button-simple-icon-color',
        description: 'Access to change the icon color for IconButton appearance simple',
    },
    {
        name: '--cmds-interface-icon-button-simple-hover-icon-color',
        description: 'Access to change the hover icon color for IconButton appearance simple',
    },
    {
        name: '--cmds-interface-icon-button-simple-focus-icon-color',
        description: 'Access to change the focus icon color for IconButton appearance simple',
    },
    {
        name: '--cmds-interface-icon-button-simple-hover-background-color',
        description: 'Access to change the hover background color for IconButton appearance simple',
    },
    {
        name: '--cmds-interface-icon-button-simple-focus-background-color',
        description: 'Access to change the focus background color for IconButton appearance simple',
    },
    {
        name: '--cmds-interface-button-flat-primary-background',
        description: 'Access to change the background color for Button appearance flat-primary',
    },
    {
        name: '--cmds-interface-button-flat-primary-text-color',
        description: 'Access to change the text color for Button appearance flat-primary',
    },
    {
        name: '--cmds-interface-button-flat-primary-border-radius',
        description: 'Access to change the border radius for Button appearance flat-primary',
    },
    {
        name: '--cmds-interface-button-flat-primary-focus-ring-gap-color',
        description:
            'Access to change the color of the area between the edge of the button and the focus ring for Button appearance flat-primary',
    },
    {
        name: '--cmds-interface-button-flat-primary-focus-ring-gap-weight',
        description:
            'Access to change the weight of the area between the edge of the button and the focus ring for Button appearance flat-primary',
    },
    {
        name: '--cmds-interface-button-flat-primary-focus-ring-color',
        description: 'Access to change the colour of the blue focus ring for Button appearance flat-primary',
    },
    {
        name: '--cmds-interface-button-flat-primary-focus-ring-weight',
        description: 'Access to change the weight of the blue focus ring for Button appearance flat-primary',
    },
    {
        name: '--cmds-interface-icon-button-flat-primary-background',
        description: 'Access to change the background color for IconButton appearance flat-primary',
    },
    {
        name: '--cmds-interface-icon-button-flat-primary-text-color',
        description: 'Access to change the text color for IconButton appearance flat-primary',
    },
    {
        name: '--cmds-interface-icon-button-flat-primary-border-radius',
        description: 'Access to change the border radius for IconButton appearance flat-primary',
    },
    {
        name: '--cmds-interface-icon-button-flat-primary-padding',
        description: 'Access to change the padding for IconButton appearance flat-primary',
    },
    {
        name: '--cmds-interface-icon-button-flat-primary-focus-ring-gap-color',
        description:
            'Access to change the color of the area between the edge of the button and the focus ring for IconButton appearance flat-primary',
    },
    {
        name: '--cmds-interface-icon-button-flat-primary-focus-ring-gap-weight',
        description:
            'Access to change the weight of the area between the edge of the button and the focus ring for IconButton appearance flat-primary',
    },
    {
        name: '--cmds-interface-icon-button-flat-primary-focus-ring-color',
        description: 'Access to change the colour of the blue focus ring for IconButton appearance flat-primary',
    },
    {
        name: '--cmds-interface-icon-button-flat-primary-focus-ring-weight',
        description: 'Access to change the weight of the blue focus ring for IconButton appearance flat-primary',
    },
];

module.exports = customProps;
