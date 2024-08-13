import {color} from './color';
import {border} from './border';
import {layers} from './layers';
import {spacing} from './spacing';
import {fontFamily, fontSize, fontWeight, font} from './typography';
import {stringReplace} from '@cm-utils/string-replace';

// our interface needs to be simple like sass

// the downside is we need to lookup the variable

const valueMap = [color, border, layers, spacing, fontFamily, fontSize, fontWeight, font].flat().reduce((acc, curr) => {
    const {id, value} = curr;

    return {
        ...acc,
        [id]: value,
    };
}, {});

const values = Object.keys(valueMap);

const replacements = values
    .sort((a, b) => {
        return b.localeCompare(a);
    })
    .map((value) => {
        return {
            target: new RegExp(`\\${value}`),
            replacement: valueMap[value],
        };
    });

// need to interpolate any string values to create actual values

const colorMap = color.reduce((colorHash, colorItem) => {
    const {id} = colorItem;

    return {
        ...colorHash,
        [id]: colorItem,
    };
}, {});

// wishing for typescript enums here

const colorCategories = {
    text: 'Text',
    background: 'Background',
    border: 'Border',
};

const generalCategories = {
    color: 'Color',
    layers: 'Layers',
    shadow: 'Shadow',
    size: 'Size',
    spacing: 'Spacing',
    typography: 'Typography',
};

const colorCategoryKeys = Object.keys(colorCategories);

const formCategories = {
    formBorder: 'Form border',
    formFocus: 'Form focus',
    formError: 'Form error',
    formFont: 'Form font size',
    formSpacing: 'Form spacing',
    formSizing: 'Form sizing',
};

const categories = {
    ...formCategories,
    ...colorCategories,
    ...generalCategories,
};
/**
 * Interface
 * hidden - can hide it from the variables page
 * displayProperty - communicates for an example what property it uses
 * aliasIds - this is legacy from before tokens, not needed
 * category - a way to organise where it belongs
 * value - the value of the variable
 * id - the key of the variable
 * keywords - optional keywords to search by
 * actualValue - we automatically generate this, but sometimes if you reference variables within variables it can help
 *  to set this manually
 */

const createGlobalToken = ({
    hidden = false,
    displayProperty = 'background',
    aliasIds = [],
    id,
    category,
    value,
    description,
    keywords = [],
    actualValue,
}) => {
    const isCategoryColor = colorCategoryKeys.some((categoryKey) => {
        return colorCategories[categoryKey] !== undefined;
    });

    const valueItem = valueMap[value] || stringReplace(value, replacements);

    const colorMapValue = colorMap[value];

    return {
        aliasIds,
        displayProperty,
        id,
        hidden,
        type: 'global-token',
        category,
        value,
        description,
        keywords: isCategoryColor && colorMapValue ? [...colorMapValue.keywords, ...keywords] : keywords,
        // give it a helping hand when it can't easily interpolate values
        actualvalue: actualValue || valueItem,
    };
};

const extractTokenValue = (tokenSet, tokenId) => {
    const tokenMatch = tokenSet.find((tokenObject) => {
        return tokenObject.id === tokenId;
    });

    const {value} = tokenMatch;

    const variableRegex = /\$[a-z-0-9]+/ig;

    const matchingVariable = value.match(variableRegex);

    const variable = matchingVariable ? matchingVariable[0] : value;

    const interpolatedVariableRegex = new RegExp(`\\${variable}`);

    const valueMapValue = valueMap[variable] || value;

    // for now our special case is values that are rgb
    const newValue = value.startsWith('rgb') ? value.replace(interpolatedVariableRegex, valueMapValue) : valueMapValue;

    return newValue;
};

const textTokens = [
    // default grey
    createGlobalToken({
        id: '$cmds-g-color-text-primary',
        value: '$cmds-g-color-almost-black',
        keywords: ['form'],
        description: 'Default text colour used everywhere in our application',
        category: categories.color,
    }),

    // greys
    createGlobalToken({
        id: '$cmds-g-color-text-secondary',
        value: '$cmds-g-color-grey-distinct',
        description: 'Alternative text colour',
        category: categories.color,
    }),
    createGlobalToken({
        id: '$cmds-g-color-text-secondary-dark',
        value: '$cmds-g-color-grey-distinct',
        hidden: true,
        description: 'Darker alternative text colour',
        category: categories.color,
    }),
    createGlobalToken({
        id: '$cmds-g-color-text-secondary-medium',
        value: '$cmds-g-color-grey-distinct',
        hidden: true,
        description: 'Medium alternative text colour',
        category: categories.color,
    }),
    createGlobalToken({
        id: '$cmds-g-color-text-secondary-light',
        value: '$cmds-g-color-grey-600',
        description: 'Light alternative text colour',
        category: categories.color,
    }),
    createGlobalToken({
        id: '$cmds-g-color-text-inactive',
        value: '$cmds-g-color-grey-500',
        description: 'Inactive text colour',
        category: categories.color,
    }),

    createGlobalToken({
        id: '$cmds-g-color-text-error',
        value: '#ad0201',
        description: 'Error text colour',
        category: categories.color,
    }),

    createGlobalToken({
        id: '$cmds-g-label-color',
        // should map to $cmds-g-color-text-primary
        // once we fix the code that reads this
        value: '#2a2941',
        description: 'Form label color',
        keywords: ['form'],
        category: categories.color,
    }),

    createGlobalToken({
        id: '$cmds-g-form-label-color',
        // should map to $cmds-g-color-text-primary
        // once we fix the code that reads this
        value: '#2a2941',
        description: 'Form label color',
        keywords: ['form'],
        category: categories.color,
    }),

    createGlobalToken({
        id: '$cmds-g-form-field-background-color',
        value: '#fff',
        description: 'Form field background color for inputs, textareas, and select fields',
        keywords: ['form'],
        category: categories.color,
    }),

    createGlobalToken({
        id: '$cmds-g-form-field-border-color',
        value: '#d2d7df',
        description: 'Form field border color for inputs, textareas, and select fields',
        keywords: ['form'],
        category: categories.color,
    }),

    createGlobalToken({
        id: '$cmds-g-form-field-text-color',
        value: '#2a2941',
        description: 'Form field text color for inputs, textareas, and select fields',
        keywords: ['form'],
        category: categories.color,
    }),

    createGlobalToken({
        id: '$cmds-g-form-field-hover-border-color',
        value: '#e9ebef',
        description: 'Form field hover border color',
        keywords: ['form'],
        category: categories.color,
    }),

    createGlobalToken({
        id: '$cmds-g-form-field-hover-shadow-color',
        value: '#f5f6f8',
        description: 'Form field hover shadow color',
        keywords: ['form'],
        category: categories.color,
    }),

    createGlobalToken({
        id: '$cmds-g-form-field-focus-border-color',
        value: '#509cf6',
        description: 'Form field focus border color',
        keywords: ['form'],
        category: categories.color,
    }),

    createGlobalToken({
        id: '$cmds-g-form-field-invalid-border-color',
        value: '#dd362a',
        description: 'Form field invalid border color',
        keywords: ['form'],
        category: categories.color,
    }),

    createGlobalToken({
        id: '$cmds-g-form-field-invalid-hover-border-color',
        value: '#dd362a',
        description: 'Form field invalid hover border color',
        keywords: ['form'],
        category: categories.color,
    }),

    createGlobalToken({
        id: '$cmds-g-color-border-secondary',
        value: '#e9ebef',
        description: 'Border secondary color',
        category: categories.color,
    }),

    createGlobalToken({
        id: '$cmds-g-color-hover',
        value: '#f5f6f8',
        description: 'Hover background color',
        category: categories.color,
    }),

    createGlobalToken({
        id: '$cmds-g-color-link',
        value: '$cmds-g-color-blue-darker',
        description: 'The main link colour for our application',
        category: categories.color,
    }),

    // red
    createGlobalToken({
        id: '$cmds-g-color-link-destructive',
        value: '$cmds-g-color-red-700',
        description: 'The text colour for a destructive action',
        category: categories.color,
    }),

    createGlobalToken({
        id: '$cmds-g-color-link-secondary',
        value: '$cmds-g-color-grey-distinct',
        description: 'The main link colour for our application',
        category: categories.color,
    }),
];

const statusBadgeTokens = [
    // component - status badge
    createGlobalToken({
        id: '$cmds-g-color-text-status-badge-positive',
        value: '$cmds-g-color-green-900',
        hidden: true,
        description: 'Colour for positive status badge text on a green background',
        category: categories.color,
    }),

    createGlobalToken({
        id: '$cmds-g-color-text-status-badge-negative',
        value: '$cmds-g-color-red-900',
        hidden: true,
        description: 'Colour for negative status badge text on a red background',
        category: categories.color,
    }),
];

const primaryBackgrounds = [
    // section - backgrounds
    createGlobalToken({
        hidden: true,
        id: '$cmds-g-color-bg-light',
        value: '$cmds-g-color-grey-100',
        description: 'Light background colour',
        category: categories.background,
    }),

    createGlobalToken({
        id: '$cmds-g-color-background-light',
        value: '$cmds-g-color-grey-100',
        description: 'Light background colour',
        category: categories.background,
    }),

    createGlobalToken({
        hidden: true,
        id: '$cmds-g-color-bg-medium',
        value: '$cmds-g-color-grey-200',
        description: 'Medium background colour',
        category: categories.background,
    }),

    createGlobalToken({
        id: '$cmds-g-color-background-medium',
        value: '$cmds-g-color-grey-200',
        description: 'Medium background colour',
        category: categories.background,
    }),

    createGlobalToken({
        hidden: true,
        id: '$cmds-g-color-bg-dark',
        value: '$cmds-g-color-grey-900',
        description: 'Dark background colour',
        category: categories.background,
    }),

    createGlobalToken({
        id: '$cmds-g-color-background-dark',
        value: '$cmds-g-color-grey-900',
        description: 'Dark background colour',
        category: categories.background,
    }),

    createGlobalToken({
        id: '$cmds-g-color-background-primary',
        value: '#fff',
        keywords: ['background'],
        description: 'Main base background color used in our application',
        category: categories.color,
    }),

    createGlobalToken({
        id: '$cmds-g-color-background-overlay',
        value: 'rgba(41, 41, 65, 0.25)',
        keywords: ['background'],
        description: 'Background for all overlays',
        category: categories.color,
    }),

    createGlobalToken({
        id: '$cmds-g-color-background-dialog',
        value: '#fff',
        keywords: ['background'],
        description: 'Background for all dialogs',
        category: categories.color,
    }),

    createGlobalToken({
        id: '$cmds-g-color-background-panel',
        value: '#fff',
        keywords: ['background'],
        description: 'Background for panels',
        category: categories.color,
    }),

    createGlobalToken({
        id: '$cmds-g-color-background-panel-tinted',
        value: '#f5f6f8',
        keywords: ['background'],
        description: 'Background for panels with shaded color',
        category: categories.color,
    }),

    createGlobalToken({
        id: '$cmds-g-color-background-popup',
        value: '#fff',
        keywords: ['background'],
        description: 'Background for popups',
        category: categories.color,
    }),

    createGlobalToken({
        id: '$cmds-g-color-background-menu',
        value: '#fff',
        keywords: ['background'],
        description: 'Background for menus',
        category: categories.color,
    }),

    createGlobalToken({
        id: '$cmds-g-color-background-sidebar',
        value: '#fafafb',
        keywords: ['background'],
        description: 'Background for sidebars',
        category: categories.color,
    }),

    createGlobalToken({
        id: '$cmds-g-color-background-header',
        value: '#fff',
        keywords: ['background'],
        description: 'Background for header',
        category: categories.color,
    }),

    createGlobalToken({
        id: '$cmds-g-color-background-stage',
        value: '#f5f6f8',
        keywords: ['background'],
        description: 'Background for stage',
        category: categories.color,
    }),

    createGlobalToken({
        id: '$cmds-g-color-focus',
        value: '#63b1f9',
        keywords: ['focus'],
        description: 'Main focus colour.',
        category: categories.color,
    }),

    createGlobalToken({
        id: '$cmds-g-color-focus-invalid',
        value: '#dd362a',
        keywords: ['focus', 'invalid'],
        description: 'Focus with invalid.',
        category: categories.color,
    }),
];

const statusBackgrounds = [
    // status colours
    createGlobalToken({
        id: '$cmds-g-color-bg-status-success',
        value: '$cmds-g-legacy-color-green-700',
        description: 'Status colour for success',
        category: categories.background,
    }),

    createGlobalToken({
        id: '$cmds-g-color-background-status-success',
        value: '$cmds-g-legacy-color-green-700',
        description: 'Status colour for success',
        category: categories.background,
    }),

    createGlobalToken({
        id: '$cmds-g-color-bg-status-info',
        value: '$cmds-g-color-blue-900',
        description: 'Status colour for information',
        category: categories.background,
    }),

    createGlobalToken({
        id: '$cmds-g-color-background-status-info',
        value: '$cmds-g-color-blue-900',
        description: 'Status colour for information',
        category: categories.background,
    }),

    createGlobalToken({
        id: '$cmds-g-color-bg-status-error',
        value: '$cmds-g-color-red-600',
        description: 'Status colour for error',
        category: categories.background,
    }),

    createGlobalToken({
        id: '$cmds-g-color-background-status-error',
        value: '$cmds-g-color-red-600',
        description: 'Status colour for error',
        category: categories.background,
    }),

    createGlobalToken({
        id: '$cmds-g-color-bg-status-warning',
        value: '$cmds-g-color-orange-400',
        description: 'Status colour for warning',
        category: categories.background,
    }),

    createGlobalToken({
        id: '$cmds-g-color-background-status-warning',
        value: '$cmds-g-color-orange-400',
        description: 'Status colour for warning',
        category: categories.background,
    }),
];

const borders = [
    // borders
    createGlobalToken({
        id: '$cmds-g-color-border-primary',
        value: '$cmds-g-color-grey-300',
        description: 'Primary border colour',
        category: categories.border,
    }),

    createGlobalToken({
        id: '$cmds-g-color-border-primary-dark',
        value: '$cmds-g-color-grey-400',
        description: 'Primary border colour dark',
        category: categories.border,
    }),

    createGlobalToken({
        id: '$cmds-g-color-border-primary-light',
        value: '$cmds-g-color-grey-200',
        description: 'Primary border colour light',
        category: categories.border,
    }),
];

const buttons = [
    // primary
    createGlobalToken({
        id: '$cmds-g-button-primary-background-color',
        value: '$cmds-g-legacy-color-green-700',
        category: categories.background,
        keywords: ['button', 'form'],
        description: 'Background colour of primary button',
    }),

    createGlobalToken({
        id: '$cmds-g-button-primary-border-color',
        value: '$cmds-g-legacy-color-green-700',
        category: categories.border,
        keywords: ['button', 'form'],
        description: 'Border colour of primary button',
    }),

    createGlobalToken({
        id: '$cmds-g-button-primary-text-color',
        value: '$cmds-g-color-white',
        category: categories.color,
        keywords: ['button', 'form'],
        description: 'Text colour of primary button',
    }),

    createGlobalToken({
        id: '$cmds-g-button-primary-hover-background-color',
        value: '$cmds-g-legacy-color-green-700',
        category: categories.background,
        keywords: ['button', 'form', 'form-hover'],
        description: 'Background colour of primary button on hover',
    }),

    createGlobalToken({
        id: '$cmds-g-button-primary-disabled-background-color',
        value: '$cmds-g-color-light-grey',
        category: categories.background,
        keywords: ['button', 'form'],
        description: 'Background colour of disabled primary button',
    }),

    createGlobalToken({
        id: '$cmds-g-button-primary-disabled-border-color',
        value: '$cmds-g-color-light-grey',
        category: categories.border,
        keywords: ['button', 'form'],
        description: 'Border colour of disabled primary button',
    }),

    createGlobalToken({
        id: '$cmds-g-button-primary-disabled-text-color',
        value: '$cmds-g-color-medium-grey',
        category: categories.color,
        keywords: ['button', 'form'],
        description: 'Text colour of disabled primary button',
    }),

    // secondary
    createGlobalToken({
        id: '$cmds-g-button-secondary-background-color',
        value: '$cmds-g-color-white',
        category: categories.background,
        keywords: ['button', 'form'],
        description: 'Background colour of secondary button',
    }),

    createGlobalToken({
        id: '$cmds-g-button-secondary-border-color',
        value: '$cmds-g-color-grey-300',
        category: categories.border,
        keywords: ['button', 'form'],
        description: 'Border colour of secondary button',
    }),

    createGlobalToken({
        id: '$cmds-g-button-secondary-text-color',
        value: '$cmds-g-color-text-primary',
        category: categories.color,
        keywords: ['button', 'form'],
        description: 'Text colour of secondary button',
    }),

    createGlobalToken({
        id: '$cmds-g-button-secondary-hover-background-color',
        value: '$cmds-g-color-grey-100',
        category: categories.background,
        keywords: ['button', 'form', 'form-hover'],
        description: 'Background colour of secondary button on hover',
    }),

    createGlobalToken({
        id: '$cmds-g-button-secondary-disabled-background-color',
        value: '$cmds-g-color-white',
        category: categories.background,
        keywords: ['button', 'form'],
        description: 'Background colour of disabled secondary button',
    }),

    createGlobalToken({
        id: '$cmds-g-button-secondary-disabled-border-color',
        value: '$cmds-g-color-border-primary',
        category: categories.border,
        keywords: ['button', 'form'],
        description: 'Border colour of disabled secondary button',
    }),

    createGlobalToken({
        id: '$cmds-g-button-secondary-disabled-text-color',
        value: '$cmds-g-color-text-inactive',
        category: categories.color,
        keywords: ['button', 'form'],
        description: 'Text colour of disabled secondary button',
    }),

    // link
    createGlobalToken({
        id: '$cmds-g-button-link-hover-text-color',
        value: '$cmds-g-color-blue-800',
        category: categories.color,
        keywords: ['button', 'form', 'link'],
        description: 'Text colour of link button on hover',
    }),

    createGlobalToken({
        id: '$cmds-g-button-link-secondary-hover-text-color',
        value: '$cmds-g-color-text-primary',
        category: categories.color,
        keywords: ['button', 'form', 'link'],
        description: 'Text colour of link secondary button on hover',
    }),

    createGlobalToken({
        id: '$cmds-g-button-link-destructive-hover-text-color',
        value: '$cmds-g-color-red-700',
        category: categories.color,
        keywords: ['button', 'form', 'link'],
        description: 'Text colour of link secondary button on hover',
    }),

    // outline
    createGlobalToken({
        id: '$cmds-g-button-outline-background-color',
        value: '$cmds-g-color-white',
        category: categories.background,
        keywords: ['button', 'form'],
        description: 'Background colour of outline button',
    }),

    createGlobalToken({
        id: '$cmds-g-button-outline-border-color',
        value: '$cmds-g-color-border-primary-light',
        category: categories.border,
        keywords: ['button', 'form'],
        description: 'Border colour of outline button',
    }),

    createGlobalToken({
        id: '$cmds-g-button-outline-text-color',
        value: '$cmds-g-color-text-primary',
        category: categories.color,
        keywords: ['button', 'form'],
        description: 'Text colour of outline button',
    }),

    createGlobalToken({
        id: '$cmds-g-button-outline-hover-border-color',
        value: '$cmds-g-color-border-primary',
        category: categories.border,
        keywords: ['button', 'form', 'form-hover'],
        description: 'Background colour of outline button on hover',
    }),

    createGlobalToken({
        id: '$cmds-g-button-outline-focus-border-color',
        value: '$cmds-g-color-text-secondary-dark',
        category: categories.border,
        keywords: ['button', 'form'],
        description: 'Background colour of outline button on focus',
    }),

    createGlobalToken({
        id: '$cmds-g-button-outline-disabled-border-color',
        value: '$cmds-g-color-light-grey',
        category: categories.border,
        keywords: ['button', 'form'],
        description: 'Border colour of disabled outline button',
    }),

    createGlobalToken({
        id: '$cmds-g-button-outline-disabled-text-color',
        value: '$cmds-g-color-grey',
        category: categories.color,
        keywords: ['button', 'form'],
        description: 'Text colour of disabled outline button',
    }),

    // text
    createGlobalToken({
        id: '$cmds-g-button-text-background-color',
        value: '$cmds-g-color-white',
        category: categories.background,
        keywords: ['button', 'form'],
        description: 'Background colour of text button',
    }),

    createGlobalToken({
        id: '$cmds-g-button-tertiary-background-color',
        value: '$cmds-g-color-white',
        category: categories.background,
        keywords: ['button', 'form'],
        description: 'Background colour of tertiary button',
    }),

    createGlobalToken({
        id: '$cmds-g-button-text-text-color',
        value: '$cmds-g-color-text-primary',
        category: categories.color,
        keywords: ['button', 'form'],
        description: 'Text colour of text button',
    }),

    createGlobalToken({
        id: '$cmds-g-button-tertiary-text-color',
        value: '$cmds-g-color-text-primary',
        category: categories.color,
        keywords: ['button', 'form'],
        description: 'Text colour of tertiary button',
    }),

    createGlobalToken({
        id: '$cmds-g-button-text-hover-background-color',
        value: '$cmds-g-color-bg-light',
        category: categories.background,
        keywords: ['button', 'form', 'form-hover'],
        description: 'Background colour of text button on hover',
    }),

    createGlobalToken({
        id: '$cmds-g-button-tertiary-hover-background-color',
        value: '$cmds-g-color-bg-light',
        category: categories.background,
        keywords: ['button', 'form', 'form-hover'],
        description: 'Background colour of tertiary button on hover',
    }),

    createGlobalToken({
        id: '$cmds-g-button-text-hover-text-color',
        value: '$cmds-g-color-text-primary',
        category: categories.color,
        keywords: ['button', 'form', 'form-hover'],
        description: 'Text colour of text button on hover',
    }),

    createGlobalToken({
        id: '$cmds-g-button-tertiary-hover-text-color',
        value: '$cmds-g-color-text-primary',
        category: categories.color,
        keywords: ['button', 'form', 'form-hover'],
        description: 'Text colour of tertiary button on hover',
    }),

    createGlobalToken({
        id: '$cmds-g-button-text-focus-background-color',
        value: '$cmds-g-color-bg-medium',
        category: categories.background,
        keywords: ['button', 'form'],
        description: 'Background colour of text button on focus',
    }),

    createGlobalToken({
        id: '$cmds-g-button-tertiary-focus-background-color',
        value: '$cmds-g-color-bg-medium',
        category: categories.background,
        keywords: ['button', 'form'],
        description: 'Background colour of tertiary button on focus',
    }),

    createGlobalToken({
        id: '$cmds-g-button-text-disabled-background-color',
        value: '$cmds-g-color-white',
        category: categories.background,
        keywords: ['button', 'form'],
        description: 'Background colour of disabled text button',
    }),

    createGlobalToken({
        id: '$cmds-g-button-tertiary-disabled-background-color',
        value: '$cmds-g-color-white',
        category: categories.background,
        keywords: ['button', 'form'],
        description: 'Background colour of disabled tertiary button',
    }),

    createGlobalToken({
        id: '$cmds-g-button-text-disabled-text-color',
        value: '$cmds-g-color-grey',
        category: categories.color,
        keywords: ['button', 'form'],
        description: 'Text colour of disabled text button',
    }),

    createGlobalToken({
        id: '$cmds-g-button-tertiary-disabled-text-color',
        value: '$cmds-g-color-grey',
        category: categories.color,
        keywords: ['button', 'form'],
        description: 'Text colour of disabled text button',
    }),
];

const iconButtons = [
    // none
    createGlobalToken({
        id: '$cmds-g-icon-button-none-icon-color',
        value: '$cmds-g-color-grey-700',
        actualValue: '#8e9aad',
        category: categories.background,
        keywords: ['button', 'form', 'icon'],
        description: 'Color of icon button',
    }),

    createGlobalToken({
        id: '$cmds-g-icon-button-none-hover-icon-color',
        value: '$cmds-g-color-text-primary',
        category: categories.background,
        keywords: ['button', 'form', 'form-hover', 'icon'],
        description: 'Color of icon button on hover',
    }),

    // simple
    createGlobalToken({
        id: '$cmds-g-icon-button-simple-icon-color',
        value: '$cmds-g-color-text-primary',
        category: categories.background,
        keywords: ['button', 'form', 'icon'],
        description: 'Color of simple icon button',
    }),

    createGlobalToken({
        id: '$cmds-g-icon-button-simple-hover-background-color',
        value: '$cmds-g-color-bg-light',
        category: categories.background,
        keywords: ['button', 'form', 'form-hover', 'icon'],
        description: 'Background color of simple icon button on hover',
    }),

    createGlobalToken({
        id: '$cmds-g-icon-button-simple-hover-icon-color',
        value: '$cmds-g-color-text-primary',
        category: categories.background,
        keywords: ['button', 'form', 'form-hover', 'icon'],
        description: 'Color of simple icon button on hover',
    }),

    createGlobalToken({
        id: '$cmds-g-icon-button-simple-focus-background-color',
        value: '$cmds-g-color-bg-medium',
        category: categories.background,
        keywords: ['button', 'form', 'icon'],
        description: 'Background color of simple icon button on focus',
    }),

    createGlobalToken({
        id: '$cmds-g-icon-button-simple-focus-icon-color',
        value: '$cmds-g-color-text-primary',
        category: categories.background,
        keywords: ['button', 'form', 'icon'],
        description: 'Color of simple icon button on focus',
    }),
];

const formBase = [
    // background
    createGlobalToken({
        id: '$cmds-g-form-background-color',
        value: '$cmds-g-color-white',
        category: categories.background,
        keywords: ['form'],
        description: 'Background colour of form elements',
    }),

    // border
    createGlobalToken({
        id: '$cmds-g-form-border-color',
        value: '$cmds-g-color-border-primary',
        category: categories.border,
        keywords: ['form'],
        description: 'Border colour of form elements',
    }),

    // font
    createGlobalToken({
        id: '$cmds-g-form-text-color',
        value: '$cmds-g-color-text-primary',
        keywords: ['form'],
        description: 'Default text colour on all form elements',
        category: categories.color,
    }),
];

const form = [
    // hover state
    createGlobalToken({
        id: '$cmds-g-form-hover-border-color',
        value: '$cmds-g-color-grey-200',
        category: categories.border,
        keywords: ['form', 'form-hover'],
        description: 'Border colour of form elements on hover',
    }),

    createGlobalToken({
        id: '$cmds-g-form-hover-shadow-color',
        value: '$cmds-g-color-grey-100',
        category: categories.color,
        keywords: ['form', 'form hover'],
        description: 'Shadow colour of form elements on hover',
    }),

    // focus state
    createGlobalToken({
        id: '$cmds-g-form-focus-border-color',
        value: '$cmds-g-color-blue-500',
        category: categories.border,
        keywords: ['form focus'],
        description: 'Focus colour used on the inner ring of the box shadow of form focus',
    }),

    createGlobalToken({
        id: '$cmds-g-form-focus-inner-ring-color',
        value: '$cmds-g-color-white',
        category: categories.color,
        keywords: ['form', 'form focus'],
        description: 'Inner ring colour of form elements on focus',
    }),

    createGlobalToken({
        id: '$cmds-g-form-focus-outer-ring-color',
        value: '$cmds-g-color-focus',
        category: categories.color,
        keywords: ['form', 'form focus'],
        description: 'Outer ring colour of form elements on focus',
    }),

    createGlobalToken({
        id: '$cmds-g-color-highlight',
        value: '#f0f4fa',
        category: categories.color,
        keywords: ['form', 'form state'],
        description: 'Highlighted element',
    }),

    createGlobalToken({
        id: '$cmds-g-color-selected',
        value: '#a2c6fa',
        category: categories.color,
        keywords: ['form', 'form state'],
        description: 'Selected element',
    }),

    createGlobalToken({
        id: '$cmds-g-color-menu-active',
        value: '#d1e2fc',
        category: categories.color,
        keywords: ['form', 'form state'],
        description: 'Menu active',
    }),

    createGlobalToken({
        id: '$cmds-g-color-background-focus',
        value: '#d1e2fc',
        category: categories.color,
        keywords: ['state', 'focus'],
        description: 'Focus background (only applies in some situations)',
    }),

    // invalid
    createGlobalToken({
        id: '$cmds-g-form-invalid-border-color',
        value: '$cmds-g-color-red-700',
        category: categories.border,
        keywords: ['form', 'form error'],
        description: 'Border colour of invalid form elements',
    }),

    createGlobalToken({
        id: '$cmds-g-form-invalid-hover-border-color',
        value: '$cmds-g-color-red-700',
        category: categories.border,
        keywords: ['form', 'form hover', 'form error'],
        description: 'Border colour of invalid form elements in hover',
    }),

    createGlobalToken({
        id: '$cmds-g-form-invalid-hover-inner-ring-color',
        value: '$cmds-g-color-grey-100',
        category: categories.color,
        keywords: ['form', 'form hover', 'form error'],
        description: 'Inner ring colour of invalid form elements on hover',
    }),

    createGlobalToken({
        id: '$cmds-g-form-invalid-focus-border-color',
        value: '$cmds-g-color-red-700',
        keywords: ['form error'],
        category: categories.border,
        description: 'Focus colour used on the inner ring of the box shadow of invalid form focus',
    }),

    createGlobalToken({
        id: '$cmds-g-form-invalid-focus-inner-ring-color',
        value: '$cmds-g-color-white',
        category: categories.color,
        keywords: ['form', 'form focus', 'form error'],
        description: 'Inner ring colour of invalid form elements on focus',
    }),

    createGlobalToken({
        id: '$cmds-g-form-invalid-focus-outer-ring-color',
        value: '$cmds-g-color-focus',
        category: categories.color,
        keywords: ['form', 'form focus', 'form error'],
        description: 'Outer ring colour of invalid form elements on focus',
    }),

    // font
    createGlobalToken({
        id: '$cmds-g-form-font-size',
        displayProperty: 'font-size',
        value: '$cmds-g-font-size-small',
        keywords: ['font size', 'form'],
        category: categories.typography,
        description: 'Standard font size on all form elements',
    }),

    createGlobalToken({
        id: '$cmds-g-form-label-font-size',
        displayProperty: 'font-size',
        value: '$cmds-g-font-size-small',
        keywords: ['font size', 'form', 'label'],
        category: categories.typography,
        description: 'Font size for form label elements',
    }),

    createGlobalToken({
        id: '$cmds-g-form-label-font-weight',
        displayProperty: 'typography',
        value: '$cmds-g-font-weight-normal',
        keywords: ['font size', 'form', 'label'],
        category: categories.typography,
        description: 'Font size for form label elements',
    }),

    // form spacing
    createGlobalToken({
        id: '$cmds-g-form-connect-right-spacing',
        displayProperty: 'padding',
        value: '$cmds-g-space-tiny',
        keywords: ['font size', 'form'],
        category: categories.spacing,
        description: 'Space between a form element and its connected element',
    }),

    createGlobalToken({
        id: '$cmds-g-form-label-spacing-below',
        displayProperty: 'padding',
        value: '$cmds-g-spacing-x-small',
        keywords: ['font size', 'form', 'label'],
        category: categories.spacing,
        description: 'Space between a form element and its connected element',
    }),

    // form sizing
    createGlobalToken({
        id: '$cmds-g-form-min-height',
        displayProperty: 'padding',
        value: '46',
        keywords: ['min height', 'height', 'form'],
        category: categories.size,
        description: 'Minimum height for elements like select and input',
    }),
];

const formOptions = [
    createGlobalToken({
        id: '$cmds-g-form-control-background-color',
        value: '$cmds-g-color-white',
        category: categories.color,
        keywords: ['form', 'input', 'radio', 'checkbox'],
        description: 'Background colour of checkbox and radio elements',
    }),

    createGlobalToken({
        id: '$cmds-g-form-control-border-color',
        value: '$cmds-g-color-grey-medium',
        category: categories.border,
        keywords: ['form', 'input', 'radio', 'checkbox'],
        description: 'Border colour of checkbox and radio elements',
    }),

    createGlobalToken({
        id: '$cmds-g-form-control-tick-color',
        value: '$cmds-g-color-white',
        category: categories.color,
        keywords: ['form', 'input', 'radio', 'checkbox'],
        description: 'Tick colour of checkbox and radio elements',
    }),

    createGlobalToken({
        id: '$cmds-g-form-control-hover-border-color',
        value: '$cmds-g-color-grey-500',
        category: categories.border,
        keywords: ['form', 'form-hover', 'input', 'radio', 'checkbox'],
        description: 'Border colour of checkbox and radio elements on hover',
    }),

    createGlobalToken({
        id: '$cmds-g-form-control-hover-shadow-color',
        value: 'rgba(240, 240, 240, 0.5)',
        category: categories.color,
        keywords: ['form', 'form hover', 'input', 'radio', 'checkbox'],
        description: 'Shadow colour of checkbox and radio elements on hover',
    }),

    createGlobalToken({
        id: '$cmds-g-form-control-checked-color',
        value: '$cmds-g-color-focus',
        category: categories.color,
        keywords: ['form', 'input', 'radio', 'checkbox'],
        description: 'Checked colour (background and border) of checkbox and radio elements',
    }),
];

const layerTokens = [
    createGlobalToken({
        id: '$cmds-g-layer-loader',
        displayProperty: 'z-index',
        value: '$cmds-g-layer-2',
        keywords: ['layers'],
        category: categories.layers,
        description: 'Layer for loaders',
    }),

    createGlobalToken({
        id: '$cmds-g-layer-sticky',
        displayProperty: 'z-index',
        value: '$cmds-g-layer-3',
        keywords: ['layers'],
        category: categories.layers,
        description: 'Layer for sticky headers',
    }),

    createGlobalToken({
        id: '$cmds-g-layer-popover',
        displayProperty: 'z-index',
        value: '$cmds-g-layer-4',
        keywords: ['layers'],
        category: categories.layers,
        description: 'Layer for pop overs like inline dialogs',
    }),

    createGlobalToken({
        id: '$cmds-g-layer-context-menu',
        displayProperty: 'z-index',
        value: '$cmds-g-layer-5',
        keywords: ['layers'],
        category: categories.layers,
        description: 'Layer for context menu',
    }),

    createGlobalToken({
        id: '$cmds-g-layer-page-progress',
        displayProperty: 'z-index',
        value: '$cmds-g-layer-7',
        keywords: ['layers'],
        category: categories.layers,
        description: 'Layer for progress elements',
    }),

    createGlobalToken({
        id: '$cmds-g-layer-overlay',
        displayProperty: 'z-index',
        value: '$cmds-g-layer-8',
        keywords: ['layers'],
        category: categories.layers,
        description: 'Layer for overlays',
    }),

    createGlobalToken({
        id: '$cmds-g-layer-notification',
        displayProperty: 'z-index',
        value: '$cmds-g-layer-9',
        keywords: ['layers'],
        category: categories.layers,
        description: 'Layer for system notifications',
    }),
];

const shadowTokens = [

    createGlobalToken({
        id: '$cmds-g-shadow-elevation-1',
        displayProperty: 'shadow',
        value: '0 2px 0 0 rgba(17,19,36, 0.05)',
        keywords: ['shadow', 'elevation'],
        category: categories.shadow,
        description: 'Shadow elevation level 1',
    }),

    createGlobalToken({
        id: '$cmds-g-shadow-elevation-2',
        displayProperty: 'shadow',
        value: '0 2px 4px rgba(17,19,36,.18)',
        keywords: ['shadow', 'elevation'],
        category: categories.shadow,
        description: 'Shadow elevation level 2',
    }),

    createGlobalToken({
        id: '$cmds-g-shadow-elevation-3',
        displayProperty: 'shadow',
        value: '0 4px 8px rgba(17,19,36,.18)',
        keywords: ['shadow', 'elevation'],
        category: categories.shadow,
        description: 'Shadow elevation level 3',
    }),

    createGlobalToken({
        id: '$cmds-g-shadow-elevation-4',
        displayProperty: 'shadow',
        value: '0 4px 16px rgba(17,19,36,.18)',
        keywords: ['shadow', 'elevation'],
        category: categories.shadow,
        description: 'Shadow elevation level 4',
    }),

    createGlobalToken({
        id: '$cmds-g-shadow-level-panel',
        displayProperty: 'shadow',
        value: '0 2px 0 0 rgba(17,19,36, 0.05)',
        keywords: ['shadow', 'elevation'],
        category: categories.shadow,
        description: 'Shadow for panel level UI elements including boxes and cards',
    }),

    createGlobalToken({
        id: '$cmds-g-shadow-level-menu',
        displayProperty: 'shadow',
        value: '0 2px 4px rgba(17,19,36,.18)',
        keywords: ['shadow', 'elevation'],
        category: categories.shadow,
        description: 'Shadow for panel level menu UI',
    }),

    createGlobalToken({
        id: '$cmds-g-shadow-level-popup',
        displayProperty: 'shadow',
        value: '0 2px 4px rgba(17,19,36,.18)',
        keywords: ['shadow', 'elevation'],
        category: categories.shadow,
        description: 'Shadow for panel level popup UI',
    }),

    createGlobalToken({
        id: '$cmds-g-shadow-level-notification',
        displayProperty: 'shadow',
        value: '0 4px 8px rgba(17,19,36,.18)',
        keywords: ['shadow', 'elevation'],
        category: categories.shadow,
        description: 'Shadow for panel level notification UI',
    }),

    createGlobalToken({
        id: '$cmds-g-shadow-level-overlay',
        displayProperty: 'shadow',
        value: '0 4px 16px rgba(17,19,36,.18)',
        keywords: ['shadow', 'elevation'],
        category: categories.shadow,
        description: 'Shadow for panel level for Dialogs and DrinksMenus',
    }),

]

export const globalTokens = [
    ...textTokens,
    ...statusBadgeTokens,
    ...primaryBackgrounds,
    ...statusBackgrounds,
    ...borders,
    ...buttons,
    ...iconButtons,
    ...formBase,
    ...form,
    ...formOptions,
    ...layerTokens,
    ...shadowTokens,
];
