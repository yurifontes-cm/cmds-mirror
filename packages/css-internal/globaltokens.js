import {color} from './color';
import {border} from './border';
import {layers} from './layers';
import {spacing} from './spacing';
import {fontFamily, fontSize, fontWeight} from './typography';

/**
 * const valueMap = {
  '$white': '#fff',
}

const values = Object.keys(valueMap);

const testValue = `rgba($white, 0.5)`;

const replacementsExample = values.map(value => {
  return {
    target: new RegExp('\\' + value),
    replacement: valueMap[value],
  }
})


const stringReplace = (str, replacements) => {
    const newString = str.slice(0);

    return replacements.length > 0 ?
        replacements.reduce((acc, curr) => {
            const targetIntercept = curr.target;

            const targetReplace = curr.replacement;

            return acc.replace(targetIntercept, targetReplace);
        }, newString) :
        newString;
};


console.log(stringReplace(testValue, replacementsExample));
 */

const valueMap = [color, border, layers, spacing, fontFamily, fontSize, fontWeight].flat().reduce((acc, curr) => {
    const {id, value} = curr;

    return {
        ...acc,
        [id]: value,
    }
}, {});



// need to interpolate any string values to create actual values

const colorMap = color.reduce((colorHash, colorItem) => {
    const {id} = colorItem;

    return {
        ...colorHash,
        [id]: colorItem,
    }

}, {});

// wishing for typescript enums here

const colorCategories = {
    text: 'Text',
    background: 'Background',
    border: 'Border',
}

const colorCategoryKeys = Object.keys(colorCategories);

const formCategories = {
    formBorder: 'Form border',
    formFocus: 'Form focus',
    formError: 'Form error',
    formFont: 'Form font size',
    formSpacing: 'Form spacing',
    formSizing: 'Form sizing',
}

const categories = {
    ...formCategories,
    ...colorCategories,
}

const createGlobalToken = ({hidden = false, aliasIds = [], id, category, value, description, actualValue = '', keywords = []}) => {

    const isCategoryColor = colorCategoryKeys.some(categoryKey => {
        return colorCategories[categoryKey] !== undefined;
    });

    const valueItem = valueMap[value];

    const colorMapValue = colorMap[value];

    return {
        aliasIds,
        id,
        hidden,
        type: 'global-token',
        category,
        value,
        description,
        keywords: isCategoryColor && colorMapValue ? [...colorMapValue.keywords, ...keywords] : keywords,
        actualvalue: valueItem || actualValue,
    }
}

const textTokens = [
    // default grey
    createGlobalToken({
        id: '$cmds-g-color-text-primary',
        value: '$cmds-g-color-grey-900',
        keywords: ['form'],
        description: 'Default text colour used everywhere in our application',
        category: categories.text,
    }),

    // greys
    createGlobalToken({
        id: '$cmds-g-color-text-secondary-dark',
        value: '$cmds-g-color-grey-800',
        description: 'Darker alternative text colour',
        category: categories.text,
    }),
    createGlobalToken({
        id: '$cmds-g-color-text-secondary-medium',
        value: '$cmds-g-color-grey-700',
        description: 'Medium alternative text colour',
        category: categories.text,
    }),
    createGlobalToken({
        id: '$cmds-g-color-text-secondary-light',
        value: '$cmds-g-color-grey-600',
        description: 'Light alternative text colour',
        category: categories.text,
    }),
    createGlobalToken({
        id: '$cmds-g-color-text-inactive',
        value: '$cmds-g-color-grey-500',
        description: 'Inactive text colour',
        category: categories.text,
    }),

    createGlobalToken({
        id: '$cmds-g-label-color',
        value: '$cmds-g-color-dark-grey',
        description: 'Form label color',
        keywords: ['form'],
        category: categories.text,
    }),

    // red
    createGlobalToken({
        id: '$cmds-g-color-link-destructive',
        value: '$cmds-g-color-red-700',
        description: 'The text colour for a destructive action',
        category: categories.text,
    }),

    // green
    createGlobalToken({
        id: '$cmds-g-color-link',
        value: '$cmds-g-color-blue-600',
        description: 'The main link colour for our application',
        category: categories.text,
    }),
]

const statusBadgeTokens = [
    // component - status badge
    createGlobalToken({
        id: '$cmds-g-color-text-status-badge-positive',
        value: '$cmds-g-color-green-900',
        hidden: true,
        description: 'Colour for positive status badge text on a green background',
        category: categories.text,
    }),

    createGlobalToken({
        id: '$cmds-g-color-text-status-badge-negative',
        value: '$cmds-g-color-red-900',
        hidden: true,
        description: 'Colour for negative status badge text on a red background',
        category: categories.text,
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

const form = [

    // shadows
    createGlobalToken({
        id: '$cmds-g-form-border-shadow',
        value: 'inset 0 0 0 1px $cmds-g-color-border-primary',
        actualvalue: 'inset 0 0 0 1px $cmds-g-color-grey-300', // not sure what to do here
        category: categories.form,
        keywords: ['form'],
        description: 'Box shadow to create a faux-border around form elements',
    }),

    createGlobalToken({
        id: '$cmds-g-form-focus-border-color',
        value: '$cmds-g-color-blue-500',
        category: categories.formFocus,
        keywords: ['form focus'],
        description: 'Focus colour used on the inner ring of the box shadow of form focus',
    }),

    createGlobalToken({
        id: '$cmds-g-form-focus-glow-color',
        value: 'rgba($cmds-g-color-blue-500, 0.25)',
        category: categories.formFocus,
        keywords: ['form focus'],
        description: 'Focus colour used on the outter ring of the box shadow of form focus',
    }),

    createGlobalToken({
        id: '$cmds-g-form-focus-shadow',
        value: 'inset 0 0 0 1px $cmds-g-form-focus-border-color, 0 0 0 3px $cmds-g-form-focus-glow-color',
        category: categories.formFocus,
        keywords: ['form focus'],
        description: 'Box shadow to create a faux-border around form elements',
    }),

    createGlobalToken({
        id: '$cmds-g-form-invalid-focus-border-color',
        value: '$cmds-g-color-status-error',
        keywords: ['form error'],
        category: categories.formFocus,
        description: 'Focus colour used on the inner ring of the box shadow of invalid form focus',
    }),

    createGlobalToken({
        id: '$cmds-g-form-invalid-glow-color',
        value: '$cmds-g-color-red-500',
        category: categories.formError,
        keywords: ['form error'],
        description: 'Focus colour used on the outer ring of the box shadow of invalid form focus',
    }),

    createGlobalToken({
        id: '$cmds-g-form-invalid-shadow',
        value: 'inset 0 0 0 1px $cmds-g-form-invalid-focus-border-color, 0 0 4px 0 $cmds-g-form-invalid-glow-color, 0 0 2px -2px $cmds-g-form-invalid-glow-color',
        keywords: ['form error'],
        category: categories.formError,
        description: 'Box shadow to create an invalid state around a form element',
    }),

    createGlobalToken({
        id: '$cmds-g-form-invalid-focus-shadow',
        value: 'inset 0 0 0 1px $cmds-g-form-invalid-focus-border-color, 0 0 4px 0 $cmds-g-form-invalid-glow-color 0 0 11px -2px $cmds-g-form-invalid-glow-color',
        keywords: ['form error'],
        category: categories.formError,
        description: 'Box shadow to create an invalid state around a form element while focused',
    }),

    // form font
    createGlobalToken({
        id: '$cmds-g-form-font-size',
        value: '$cmds-g-font-size-small',
        keywords: ['font size', 'form'],
        category: categories.formFont,
        description: 'Standard font size on all form elements',
    }),

    createGlobalToken({
        id: '$cmds-g-form-label-font-size',
        value: '$cmds-g-font-size-small',
        keywords: ['font size', 'form', 'label'],
        category: categories.formFont,
        description: 'Font size for form label elements',
    }),

    createGlobalToken({
        id: '$cmds-g-form-label-font-weight',
        value: '$cmds-g-font-weight-normal',
        keywords: ['font size', 'form', 'label'],
        category: categories.formFont,
        description: 'Font size for form label elements',
    }),

    // form spacing
    createGlobalToken({
        id: '$cmds-g-form-connect-right-spacing',
        value: '$cmds-g-space-tiny',
        keywords: ['font size', 'form'],
        category: categories.formSpacing,
        description: 'Space between a form element and its connected element',
    }),

    createGlobalToken({
        id: '$cmds-g-form-label-spacing-below',
        value: '$cmds-g-spacing-x-small',
        keywords: ['font size', 'form', 'label'],
        category: categories.formSpacing,
        description: 'Space between a form element and its connected element',
    }),

    // form sizing
    createGlobalToken({
        id: '$cmds-g-form-min-height',
        value: '46',
        keywords: ['min height', 'height', 'form'],
        category: categories.formSizing,
        description: 'Minimum height for elements like select and input',
    }),


];

export const globalTokens = [
    ...textTokens,
    ...statusBadgeTokens,
    ...primaryBackgrounds,
    ...statusBackgrounds,
    ...borders,
    ...form,
];
