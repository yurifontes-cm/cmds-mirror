import React from 'react';

export const cssLibData: {
    id: string;
    category: string;
    name: string;
    keywords: string[];
    items: {name: string; description: React.ReactNode | string}[];
}[] = [
    {
        id: 'layout-grouping',
        category: 'CSS Library',
        name: 'Layout grouping',
        keywords: ['separate', 'gap', 'spacing'],
        items: [
            {
                name: 'cmds-g-layout-grouping',
                description: 'Groups elements together with 24px of horizontal spacing between them.',
            },
            {
                name: 'cmds-g-layout-grouping cmds-g-layout-grouping--small',
                description: 'Groups elements together with 16px of horizontal spacing between them.',
            },
            {
                name: 'cmds-g-layout-grouping cmds-g-layout-grouping--tiny',
                description: 'Groups elements together with 8px of horizontal spacing between them.',
            },
        ],
    },
    {
        id: 'layout-center-alignment',
        category: 'CSS Library',
        name: 'Layout center alignment',
        keywords: ['centre', 'middle', 'vertical', 'horizontal'],
        items: [
            {
                name: 'cmds-g-layout-vertical-center',
                description: 'Vertically aligns the children of an element.',
            },
            {
                name: 'cmds-g-layout-horizontal-center',
                description: 'Horizontally aligns the children of an element.',
            },
        ],
    },
    {
        id: 'layout-pinned',
        category: 'CSS Library',
        name: 'Pinned layout',
        keywords: ['spread', 'opposite', 'edges'],
        items: [
            {
                name: 'cmds-g-layout-pinned',
                description:
                    'Pins children of an element to the edges of the element. If there are more than two children it will evenly space the child elements horizontally.',
            },
        ],
    },
    {
        id: 'text-content-utilities',
        category: 'CSS Library',
        name: 'Text content utilities',
        keywords: ['truncate', 'ellipsis', 'cut off'],
        items: [
            {
                name: 'cmds-g-break-word',
                description:
                    'Breaks a very long word or string to a new line, at the point at which it would normally overflow.',
            },
            {
                name: 'cmds-g-line-clamp',
                description: 'Clamps text to a maximum of two lines and appends an ellipsis.',
            },
            {
                name: 'cmds-g-single-line-clamp',
                description: 'Clamps text to a maximum of one line and appends an ellipsis.',
            },
            {
                name: 'cmds-g-truncate',
                description:
                    'Truncates a piece of text to one line and appends an ellipsis. A width or max width may need to be specified on the parent.',
            },
        ],
    },
    {
        id: 'typography',
        category: 'CSS Library',
        name: 'Typography',
        keywords: ['typography', 'fonts', 'type'],
        items: [
            {
                name: 'cmds-title',
                description: 'Applies a title styling of 24px with 500 font weight.',
            },
            {
                name: 'cmds-title--large',
                description: 'Applies a title styling of 36px with 500 font weight.',
            },
            {
                name: 'cmds-title--x-large',
                description: 'Applies a title styling of 42px with 500 font weight.',
            },
            {
                name: 'cmds-font-size--3x-large',
                description: 'Applies a font size of 42px.',
            },
            {
                name: 'cmds-font-size--2x-large',
                description: 'Applies a font size of 36px.',
            },
            {
                name: 'cmds-font-size--x-large',
                description: 'Applies a font size of 24px.',
            },
            {
                name: 'cmds-font-size--large',
                description: 'Applies a font size of 18px.',
            },
            {
                name: 'cmds-font-size--base',
                description: 'Applies a font size of 16px.',
            },
            {
                name: 'cmds-font-size--small',
                description: 'Applies a font size of 14px.',
            },
            {
                name: 'cmds-font-size--x-small',
                description: 'Applies a font size of 12px.',
            },
            {
                name: 'cmds-font-weight--normal',
                description: 'Applies a font weight of 400.',
            },
            {
                name: 'cmds-font-weight--medium',
                description: 'Applies a font weight of 500.',
            },
        ],
    },
    {
        id: 'visibility',
        category: 'CSS Library',
        name: 'Visibility',
        keywords: ['accessible', 'hide', 'screenreader'],
        items: [
            {
                name: 'cmds-g-visuallyhidden',
                description: 'Hides an element visually, but keeps it screenreader-accessible.',
            },
            {
                name: 'cmds-g-hidden',
                description: 'Hides an element from both screenreaders and browsers.',
            },
            {
                name: 'cmds-g-invisible',
                description: 'Hides an element visually and from screenreaders, but maintain layout.',
            },
        ],
    },
    {
        id: 'focus',
        category: 'CSS Library',
        name: 'Focus',
        keywords: ['accessible', 'ring', 'interactive', 'state'],
        items: [
            {
                name: 'cmds-focus-button',
                description: (
                    <React.Fragment>
                        Adds a box-shadow focus ring to the button. In order for the inner ring to be the background
                        colour, update the variable <code>--cmds-interface-focus-button-parent-background-color</code>.
                        In order to add box-shadow border, update{' '}
                        <code>--cmds-interface-focus-button-box-shadow-border</code>.
                    </React.Fragment>
                ),
            },
            {
                name: 'cmds-focus-anchor',
                description: 'Adds a outline focus ring to the anchor.',
            },
        ],
    },
    {
        id: 'components',
        category: 'CSS Library',
        name: 'Components',
        keywords: ['components', 'button', 'icon'],
        items: [
            {
                name: 'cmds-g-button cmds-g-button--primary',
                description: 'Primary CMDS Button class',
            },
            {
                name: 'cmds-g-button cmds-g-button--secondary',
                description: 'Secondary CMDS Button class',
            },
            {
                name: 'cmds-g-button__inner',
                description: 'Inner layout for the button class',
            },
            {
                name: 'cmds-g-button__text',
                description: 'Text layer for the cmds button class',
            },
            {
                name: 'cmds-g-icon cmds-g-icon--size-8',
                description: 'Size 8 Icon',
            },
            {
                name: 'cmds-g-icon cmds-g-icon--size-16',
                description: 'Size 16 Icon',
            },
            {
                name: 'cmds-g-icon cmds-g-icon--size-20',
                description: 'Size 20 Icon',
            },
            {
                name: 'cmds-g-icon cmds-g-icon--size-28',
                description: 'Size 28 Icon',
            },
            {
                name: 'cmds-g-icon cmds-g-icon--size-32',
                description: 'Size 32 Icon',
            },
            {
                name: 'cmds-g-icon cmds-g-icon--size-64',
                description: 'Size 64 Icon',
            },
        ],
    },
    {
        id: 'positioning',
        category: 'CSS Library',
        name: 'Positioning',
        keywords: ['absolute', 'anchor'],
        items: [
            {
                name: 'cmds-g-position-top-left',
                description: 'Positions a child element in the top left, relative to its parent.',
            },
            {
                name: 'cmds-g-position-top-right',
                description: 'Positions a child element in the top right, relative to its parent.',
            },
            {
                name: 'cmds-g-position-bottom-right',
                description: 'Positions a child element in the bottom right, relative to its parent.',
            },
            {
                name: 'cmds-g-position-bottom-left',
                description: 'Positions a child element in the bottom left, relative to its parent.',
            },
            {
                name: 'cmds-g-position-bottom-center',
                description: 'Positions a child element in the bottom center, relative to its parent.',
            },
            {
                name: 'cmds-g-position-top-center',
                description: 'Positions a child element in the top center, relative to its parent.',
            },
            {
                name: 'cmds-g-position-center-right',
                description: 'Positions a child element in the center right, relative to its parent.',
            },
            {
                name: 'cmds-g-position-center-left',
                description: 'Positions a child element in the center left, relative to its parent.',
            },
        ],
    },
    {
        id: 'contained-widths',
        category: 'CSS Library',
        name: 'Contained widths',
        keywords: ['restricted', 'inside', 'tube', 'maximum'],
        items: [
            {
                name: 'cmds-g-layout-contain-center',
                description: 'Centers a contained width layout wrapper.',
            },
            {
                name: 'cmds-g-layout-contain-192',
                description: 'Applies a maximum width of 192px.',
            },
            {
                name: 'cmds-g-layout-contain-232',
                description: 'Applies a maximum width of 232px.',
            },
            {
                name: 'cmds-g-layout-contain-304',
                description: 'Applies a maximum width of 304px.',
            },
            {
                name: 'cmds-g-layout-contain-400',
                description: 'Applies a maximum width of 400px.',
            },
            {
                name: 'cmds-g-layout-contain-480',
                description: 'Applies a maximum width of 480px.',
            },
            {
                name: 'cmds-g-layout-contain-560',
                description: 'Applies a maximum width of 560px.',
            },
            {
                name: 'cmds-g-layout-contain-664',
                description: 'Applies a maximum width of 664px.',
            },
            {
                name: 'cmds-g-layout-contain-768',
                description: 'Applies a maximum width of 768px.',
            },
            {
                name: 'cmds-g-layout-contain-800',
                description: 'Applies a maximum width of 800px.',
            },
            {
                name: 'cmds-g-layout-contain-896',
                description: 'Applies a maximum width of 896px.',
            },
            {
                name: 'cmds-g-layout-contain-960',
                description: 'Applies a maximum width of 960px.',
            },
            {
                name: 'cmds-g-layout-contain-1200',
                description: 'Applies a maximum width of 1200px.',
            },
            {
                name: 'cmds-g-layout-contain-1600',
                description: 'Applies a maximum width of 1600px.',
            },
        ],
    },
];
