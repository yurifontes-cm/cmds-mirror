// light theme
export const typographyColours = [
    {
        id: 'primary-text',
        color: '#2a2941',
        textColor: 'rgba(255, 255, 255, 0.8)',
        description: 'Default text color used everywhere in our application',
        title: 'Primary',
        propertyName: '--cmds-g-color-text-primary',
    },
    {
        id: 'text-secondary',
        color: '#64748d',
        textColor: 'rgba(255, 255, 255, 0.8)',
        description: 'Alternative text color',
        title: 'Secondary',
        propertyName: '--cmds-g-color-text-secondary',
    },
    {
        id: 'text-inactive',
        color: '#bcc3ce',
        description: 'Inactive text color',
        title: 'Inactive',
        propertyName: '--cmds-g-color-text-inactive',
    },
    {
        id: 'text-error',
        color: '#ad0201',
        textColor: 'rgba(255, 255, 255, 0.8)',
        description: 'Error text color',
        title: 'Error',
        propertyName: '--cmds-g-color-text-error',
    },
];


export const linksColours = [
    {
        id: 'primary-link',
        color: '#1a6ee4',
        textColor: 'rgba(255, 255, 255, 0.8)',
        description: 'Primary link style',
        title: 'Primary',
        propertyName: '--cmds-g-color-link',
    },
    {
        id: 'secondary-link',
        color: '#64748d',
        textColor: 'rgba(255, 255, 255, 0.8)',
        description: 'Secondary link style',
        title: 'Secondary',
        propertyName: '--cmds-g-color-link-secondary',
    },
    {
        id: 'destructive-link',
        color: '#dd362a',
        textColor: 'rgba(255, 255, 255, 0.8)',
        title: 'Destructive',
        description: 'Destructive link style',
        propertyName: '--cmds-g-color-link-destructive',
    },
];


export const feedbackColours = [
    {
        id: 'cmds-g-color-focus',
        color: '#509cf6',
        textColor: 'rgba(255, 255, 255, 0.8)',
        title: 'Focus',
        description: 'Focus',
        propertyName: '--cmds-g-color-focus',
    },
    {
        id: 'cmds-g-color-background-focus',
        color: '#d1e2fc',
        title: 'Focus background',
        description: 'Focus background - in cases where we need to emphasise the focus state more',
        propertyName: '--cmds-g-color-background-focus',
    },
    {
        id: 'cmds-g-color-focus-invalid',
        color: '#dd362a',
        textColor: 'rgba(255, 255, 255, 0.8)',
        title: 'Focus invalid',
        description: 'Focus invalid',
        propertyName: '--cmds-g-color-focus-invalid',
    },
    {
        id: 'cmds-g-color-selected',
        color: '#a2c6fa',
        title: 'Selected',
        description: 'Selected ',
        propertyName: '--cmds-g-color-selected',
    },
    {
        id: 'cmds-g-color-menu-active',
        color: '#d1e2fc',
        title: 'Menu active',
        description: 'Menu active',
        propertyName: '--cmds-g-color-menu-active',
    },
    {
        id: 'cmds-g-color-highlight',
        color: '#f0f4fa',
        title: 'Focus highlight',
        description: 'Highlight',
        propertyName: '--cmds-g-color-highlight',
    },
];


// light theme
export const backgroundColours = [
    {
        id: 'background-primary',
        color: '#fff',
        description: 'Default background',
        title: 'Primary',
        borderStyle: '1px solid #ddd',
        propertyName: '--cmds-g-color-background-primary',
    },
    {
        id: 'background-overlay',
        color: 'rgba(41, 41, 65, 0.25)',
        description: 'Default background',
        title: 'Overlay',
        propertyName: '--cmds-g-color-background-overlay',
    },
];

export const borderColours = [
    {
        id: 'border-primary',
        color: '#d2d7df',
        title: 'Primary',
        description: 'Primary border',
        propertyName: '--cmds-g-color-border-primary',
    },
    {
        id: 'border-secondary',
        color: '#e9ebef',
        title: 'Secondary',
        description: 'Secondary border',
        propertyName: '--cmds-g-color-border-secondary',
    },
];

export const formColours = [
    {
        id: 'form-label',
        color: '#2a2941',
        title: 'Label',
        textColor: 'rgba(255, 255, 255, 0.8)',
        description: 'Form label',
        // arguably this should be `cmds-g-color-form-label`
        propertyName: '--cmds-g-form-label-color',
    },
    {
        id: 'form-field',
        color: '#fff',
        borderStyle: '1px solid #ddd',
        title: 'Background',
        description: 'Background color for form fields such as inputs, textareas and select fields',
        propertyName: '--cmds-g-form-background-color',
    },
    // is this replaced by form field border?
    {
        id: 'form-border',
        color: '#d2d7df',
        title: 'Border',
        description: 'Border color for form fields',
        propertyName: '--cmds-g-form-border-color',
    },
    {
        id: 'form-hint-text',
        color: '#64748d',
        title: 'Hint text',
        textColor: 'rgba(255, 255, 255, 0.8)',
        description: 'Color for form descriptions',
        propertyName: '--cmds-g-form-hint-text-color',
    },
    {
        id: 'form-hint-invalid-text-color',
        color: '#dd362a',
        textColor: 'rgba(255, 255, 255, 0.8)',
        title: 'Invalid hint text',
        description: 'Color for form error text',
        propertyName: '--cmds-g-form-hint-invalid-text-color',
    },
];

export const buttonColors = [
    {
        id: 'cmds-g-button-primary-background-color',
        color: '#61962b',
        textColor: 'rgba(255, 255, 255, 0.8)',
        title: 'Primary button background',
        description: 'Color for form error text',
        propertyName: '--cmds-g-button-primary-background-color',
    },
    {
        id: 'cmds-g-button-secondary-background-color',
        color: '#fff',
        title: 'Secondary button background',
        description: 'Color for form error text',
        borderStyle: '1px solid #ddd',
        propertyName: '--cmds-g-button-secondary-background-color',
    },
]