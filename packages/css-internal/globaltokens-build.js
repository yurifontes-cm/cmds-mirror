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
        value: '$cmds-g-color-grey-900',
        keywords: ['form'],
        description: 'Default text colour used everywhere in our application',
        category: categories.color,
    }),

    // greys
    createGlobalToken({
        id: '$cmds-g-color-text-secondary-dark',
        value: '$cmds-g-color-grey-800',
        description: 'Darker alternative text colour',
        category: categories.color,
    }),
    createGlobalToken({
        id: '$cmds-g-color-text-secondary-medium',
        value: '$cmds-g-color-grey-700',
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
        value: '#434d5d',
        description: 'Form label color',
        keywords: ['form'],
        category: categories.color,
    }),

    createGlobalToken({
        id: '$cmds-g-color-link',
        value: '$cmds-g-color-blue-600',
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
        value: '$cmds-g-color-grey-800',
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
        id: '$cmds-g-color-bg-light',
        value: '$cmds-g-color-grey-100',
        description: 'Light background colour',
        category: categories.background,
    }),

    createGlobalToken({
        id: '$cmds-g-color-bg-medium',
        value: '$cmds-g-color-grey-200',
        description: 'Medium background colour',
        category: categories.background,
    }),

    createGlobalToken({
        id: '$cmds-g-color-bg-dark',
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
        id: '$cmds-g-color-focus',
        value: '#63b1f9',
        keywords: ['focus'],
        description: 'Main focus colour.',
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
        id: '$cmds-g-color-bg-status-info',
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
        id: '$cmds-g-color-bg-status-warning',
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

const formBase = [
    createGlobalToken({
        id: '$cmds-g-form-focus-border-color',
        value: '$cmds-g-color-blue-500',
        category: categories.border,
        keywords: ['form focus'],
        description: 'Focus colour used on the inner ring of the box shadow of form focus',
    }),

    // unused
    createGlobalToken({
        id: '$cmds-g-form-focus-glow-color',
        // should map to $cmds-g-color-blue, 0.25
        // value: 'rgba($cmds-g-color-blue-500, 0.25)',
        value: 'rgba(80, 156, 246, 0.25)',
        category: categories.color,
        keywords: ['form focus'],
        description: 'Focus colour used on the outer ring of the box shadow of form focus',
    }),

    createGlobalToken({
        id: '$cmds-g-form-invalid-focus-border-color',
        value: '$cmds-g-color-red-700',
        keywords: ['form error'],
        category: categories.border,
        description: 'Focus colour used on the inner ring of the box shadow of invalid form focus',
    }),

    // unused
    createGlobalToken({
        id: '$cmds-g-form-invalid-glow-color',
        value: '$cmds-g-color-red-500',
        category: categories.color,
        keywords: ['form error'],
        description: 'Focus colour used on the outer ring of the box shadow of invalid form focus',
    }),
];

const form = [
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

    createGlobalToken({
        id: '$cmds-g-form-hover-border-color',
        value: '$cmds-g-color-grey-200',
        category: categories.border,
        keywords: ['form'],
        description: 'Border colour of form elements on hover',
    }),

    createGlobalToken({
        id: '$cmds-g-form-hover-shadow-color',
        value: '$cmds-g-color-grey-100',
        category: categories.color,
        keywords: ['form', 'form hover'],
        description: 'Shadow colour of form elements on hover',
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

    // unused
    createGlobalToken({
        id: '$cmds-g-form-border-shadow',
        value: `inset 0 0 0 1px $cmds-g-color-border-primary`,
        displayProperty: 'box-shadow',
        category: categories.shadow,
        keywords: ['form'],
        actualValue: `inset 0 0 0 1px ${extractTokenValue(borders, '$cmds-g-color-border-primary')}`,
        description: 'Box shadow to create a faux-border around form elements',
    }),

    // unused
    createGlobalToken({
        id: '$cmds-g-form-focus-shadow',
        displayProperty: 'box-shadow',
        value: `inset 0 0 0 1px $cmds-g-form-focus-border-color, 0 0 0 3px $cmds-g-form-focus-glow-color`,
        actualValue: `inset 0 0 0 1px ${extractTokenValue(
            formBase,
            '$cmds-g-form-focus-border-color'
        )}, 0 0 0 3px ${extractTokenValue(formBase, '$cmds-g-form-focus-glow-color')}`,
        category: categories.shadow,
        keywords: ['form focus'],
        description: 'Box shadow to create a faux-border around form elements',
    }),

    // unused
    createGlobalToken({
        id: '$cmds-g-form-invalid-shadow',
        displayProperty: 'box-shadow',
        value: `inset 0 0 0 1px $cmds-g-form-invalid-focus-border-color, 0 0 4px 0 $cmds-g-form-invalid-glow-color, 0 0 2px -2px $cmds-g-form-invalid-glow-color`,
        keywords: ['form error'],
        actualValue: `inset 0 0 0 1px ${extractTokenValue(
            formBase,
            '$cmds-g-form-invalid-focus-border-color'
        )}, 0 0 4px 0 ${extractTokenValue(
            formBase,
            '$cmds-g-form-invalid-glow-color'
        )}, 0 0 2px -2px ${extractTokenValue(formBase, '$cmds-g-form-invalid-glow-color')}`,
        category: categories.shadow,
        description: 'Box shadow to create an invalid state around a form element',
    }),

    // unused
    createGlobalToken({
        id: '$cmds-g-form-invalid-focus-shadow',
        displayProperty: 'box-shadow',
        value:
            'inset 0 0 0 1px $cmds-g-form-invalid-focus-border-color, 0 0 4px 0 $cmds-g-form-invalid-glow-color, 0 0 11px -2px $cmds-g-form-invalid-glow-color',
        actualValue: `inset 0 0 0 1px ${extractTokenValue(
            formBase,
            '$cmds-g-form-invalid-focus-border-color'
        )}, 0 0 4px 0 ${extractTokenValue(
            formBase,
            '$cmds-g-form-invalid-glow-color'
        )}, 0 0 11px -2px ${extractTokenValue(formBase, '$cmds-g-form-invalid-glow-color')}`,
        keywords: ['form error'],
        category: categories.shadow,
        description: 'Box shadow to create an invalid state around a form element while focused',
    }),

    // form font
    createGlobalToken({
        id: '$cmds-g-form-text-color',
        value: '$cmds-g-color-grey-900',
        keywords: ['form'],
        description: 'Default text colour on all form elements',
        category: categories.color,
    }),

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

export const globalTokens = [
    ...textTokens,
    ...statusBadgeTokens,
    ...primaryBackgrounds,
    ...statusBackgrounds,
    ...borders,
    ...formBase,
    ...form,
    ...layerTokens,
];
