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


// light theme
export const feedbackColours = [
    {
        id: 'stateful-focus-blue',
        color: '#509cf6',
        textColor: 'rgba(255, 255, 255, 0.8)',
        title: 'Focus',
        description: 'Focus',
        propertyName: '--cmds-g-color-focus',
    },
    {
        id: 'stateful-focus-red',
        color: '#dd362a',
        textColor: 'rgba(255, 255, 255, 0.8)',
        title: 'Focus invalid',
        description: 'Focus invalid',
        propertyName: '--cmds-g-color-focus-invalid',
    },
    {
        id: 'stateful-selected-blue',
        color: '#a2c6fa',
        title: 'Focus selected and active',
        description: 'Selected and active',
        propertyName: '--cmds-g-color-stateful-selected-active',
    },
    {
        id: 'stateful-selected-light',
        color: '#d1e2fc',
        title: 'Focus selected light',
        description: 'Selected',
        propertyName: '--cmds-g-color-stateful-selected',
    },
    {
        id: 'stateful-highlight',
        color: '#f0f4fa',
        title: 'Focus highlight',
        description: 'Highlight',
        propertyName: '--cmds-g-color-stateful-highlight',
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

// light theme
export const backgroundColours = [
    {
        id: 'main-bg-color',
        color: '#fff',
        description: 'Default background',
        title: 'Base',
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

export const borderColours = [
    {
        id: 'border-primary',
        color: '#d2d7df',
        title: 'Primary',
        description: 'Primary border',
        propertyName: '--cmds-g-color-border-primary',
    },
    {
        id: 'border-tertiary',
        color: '#e9ebef',
        title: 'Primary light',
        description: 'Border lighter',
        propertyName: '--cmds-g-color-border-primary-light',
    },
    {
        id: 'border-secondary',
        color: '#c7cdd6',
        title: 'Secondary',
        description: 'Border dark',
        propertyName: '--cmds-g-color-border-primary-dark',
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
        propertyName: '--cmds-g-label-color',
    },
    {
        id: 'form-field',
        color: '#fff',
        borderStyle: '1px solid #ddd',
        title: 'Background',
        description: 'Background color for form fields such as inputs, textareas and select fields',
        propertyName: '--cmds-g-form-background-color',
    },
    {
        id: 'form-border',
        color: '#d2d7df',
        title: 'Border',
        description: 'Border color for form fields',
        propertyName: '--cmds-g-form-border-color',
    },
]