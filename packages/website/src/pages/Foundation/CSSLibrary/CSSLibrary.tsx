import React, {useEffect} from 'react';
import './CSSLibrary.css';
import {PageHeading} from '../../../components/PageHeading';
import {Table, Tr, Th, Td} from '../../../components/Table';
import {LayoutExample} from '../Layout/LayoutExample';
import {LayoutPageTitle} from '../Layout/LayoutPageTitle';
import {LayoutPagePrimaryButton} from '../Layout/LayoutPagePrimaryButton';
import {LayoutCardItem} from '../Layout/LayoutCardItem';
import {Spacing} from '@cmds/spacing';
import {CopyButton} from '../../../components/CopyButton';
import {LinkIcon} from '../../../components/Icon';
import {useLocation, Link} from 'react-router-dom';
import {ClassCategory} from './ClassCategory';

import {HeadingWithLink} from '../../../components/HeadingLink';

export const cssLibData = [
    {
        id: 'layout-grouping',
        name: 'Layout grouping',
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
        name: 'Layout center alignment',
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
        name: 'Pinned layout',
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
        name: 'Text content utilities',
        items: [
            {
                name: 'cmds-g-break-word',
                description:
                    'Breaks a very long word or string to a new line, at the point at which it would normally overflow.',
            },
            {
                name: 'cmds-g-line-clamp',
                description: 'Truncates a piece of text to two lines and appends an ellipsis.',
            },
            {
                name: 'cmds-g-single-line-clamp',
                description: 'Truncates a piece of text to one line and appends an ellipsis.',
            },
        ],
    },
    {
        id: 'visibility',
        name: 'Visibility',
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
        id: 'positioning',
        name: 'Positioning',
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
        name: 'Contained widths',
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

const CSSLibrary = ({routeProps}) => {
    useEffect(() => {
        document.title = 'CMDS Website | CSS Library';
    }, []);

    return (
        <div>
            <PageHeading
                title="CSS Library"
                introduction="CSS classes for layout, typography, visibility and positioning to help maintain consistency and save time."
            />
            {cssLibData.map((libCategory) => {
                return <ClassCategory {...libCategory} />;
            })}
        </div>
    );
};

export {CSSLibrary};
