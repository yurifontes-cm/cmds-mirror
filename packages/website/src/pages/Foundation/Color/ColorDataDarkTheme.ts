// dark theme
export const typographyColoursDark = [
    {
        id: 'primary-text',
        color: '#fff',
        borderStyle: '1px solid #ddd',
        textColor: 'rgba(0, 0, 0, 0.8)',
        description: 'Default text color used everywhere in our application',
        title: 'Primary',
        propertyName: '--cmds-g-color-text-primary',
    },
    {
        id: 'text-secondary',
        color: '#b4c2d7',
        textColor: 'rgba(0, 0, 0, 0.8)',
        description: 'Alternative text color',
        title: 'Secondary',
        propertyName: '--cmds-g-color-text-secondary',
    },
    {
        id: 'text-inactive', // TODO
        color: '#bcc3ce',
        description: 'Inactive text color',
        title: 'Inactive',
        propertyName: '--cmds-g-color-text-inactive',
    },
    {
        id: 'text-error', // jocelyn colour
        color: '#e85858',
        textColor: 'rgba(255, 255, 255, 0.8)',
        description: 'Error text color',
        title: 'Error',
        propertyName: '--cmds-g-color-text-error',
    },
];

// dark mode
export const feedbackColoursDark = [
    {
        id: 'stateful-focus',
        color: '#9c9af0',
        textColor: 'rgba(0, 0, 0, 0.8)',
        title: 'Focus',
        description: 'Focus',
        propertyName: '--cmds-g-color-focus',
    },
    {
        id: 'stateful-focus-invalid',
        color: '#e85858',
        textColor: 'rgba(255, 255, 255, 0.8)',
        title: 'Focus invalid',
        description: 'Focus invalid',
        propertyName: '--cmds-g-color-focus-invalid',
    },
    {
        id: 'cmds-g-color-hover',
        color: '#706f79',
        textColor: 'rgba(255, 255, 255, 0.8)',
        title: 'Hover',
        description: 'Hover',
        propertyName: '--cmds-g-color-hover',
    },
    {
        id: 'stateful-selected-active',
        color: '#a2c6fa',
        title: 'Focus selected and active',
        description: 'Selected and active',
        propertyName: '--cmds-g-color-stateful-selected-active',
    },
    {
        id: 'stateful-selected',
        color: '#d1e2fc',
        title: 'Focus selected light',
        description: 'Selected',
        propertyName: '--cmds-g-color-stateful-selected',
    },
    {
        id: 'stateful-highlight',
        color: '#4f4c6e',
        textColor: 'rgba(255, 255, 255, 0.8)',
        title: 'Focus highlight',
        description: 'Highlight',
        propertyName: '--cmds-g-color-stateful-highlight',
    },
];

// dark mode theme
export const linksColoursDark = [
    {
        id: 'primary-link',
        color: '#9c9af0',
        textColor: 'rgba(0, 0, 0, 0.8)',
        description: 'Primary link style',
        title: 'Primary',
        propertyName: '--cmds-g-color-link',
    },
    {
        id: 'secondary-link',
        color: '#dcdcf2',
        textColor: 'rgba(0, 0, 0, 0.8)',
        description: 'Secondary link style',
        title: 'Secondary',
        propertyName: '--cmds-g-color-link-secondary',
    },
    {
        id: 'destructive-link',
        color: '#e85858',
        textColor: 'rgba(255, 255, 255, 0.8)',
        title: 'Destructive',
        description: 'Destructive link style',
        propertyName: '--cmds-g-color-link-destructive',
    },
];

// dark theme
export const backgroundColoursDark = [
    {
        id: 'main-bg-color',
        color: '#161522',
        description: 'Default background',
        textColor: 'rgba(255, 255, 255, 0.8)',
        title: 'Primary',
        borderStyle: '1px solid #ddd',
        propertyName: '--cmds-g-color-background-primary',
    },
    {
        id: 'background-dark',
        color: '#434d5d',
        textColor: 'rgba(255, 255, 255, 0.8)',
        title: 'Dark',
        description: 'Background grey dark',
        propertyName: '--cmds-g-color-background-dark',
    },
    {
        id: 'background-medium',
        color: '#e9ebef',
        title: 'Medium',
        description: 'Background grey medium',
        propertyName: '--cmds-g-color-background-medium',
    },
    {
        id: 'background-light',
        color: '#f5f6f8',
        title: 'Light',
        description: 'Background grey light',
        propertyName: '--cmds-g-color-background-light',
    },
];

// dark theme
export const borderColoursDark = [
    {
        id: 'border-primary',
        color: '#3c3b55',
        title: 'Primary',
        textColor: 'rgba(255, 255, 255, 0.8)',
        description: 'Primary border',
        propertyName: '--cmds-g-color-border-primary',
    },
    {
        id: 'border-secondary',
        color: '#9492d5',
        title: 'Secondary',
        description: 'Border dark',
        propertyName: '--cmds-g-color-border-primary-dark',
    },
    {
        id: 'border-tertiary',
        color: '#e9ebef',
        title: 'Primary light',
        description: 'Border lighter',
        propertyName: '--cmds-g-color-border-primary-light',
    },
];


export const formColoursDark = [
    {
        id: 'form-label',
        color: '#fff',
        title: 'Label',
        borderStyle: '1px solid #ddd',
        description: 'Form label',
        // arguably this should be `cmds-g-color-form-label`
        propertyName: '--cmds-g-label-color',
    },
    {
        id: 'form-background',
        color: '#161522',
        textColor: 'rgba(255, 255, 255, 0.8)',
        title: 'Background',
        description: 'Background color for form fields such as inputs, textareas and select fields',
        propertyName: '--cmds-g-form-background-color',
    },
    {
        id: 'form-border',
        color: '#706f79',
        title: 'Border',
        textColor: 'rgba(255, 255, 255, 0.8)',
        description: 'Border color for form fields',
        propertyName: '--cmds-g-form-border-color',
    },
]