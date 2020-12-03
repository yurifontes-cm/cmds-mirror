import React, {Component} from 'react';
import {Spacing} from '@cmds/spacing';
import {Banner} from '@cmds/banner';
import {Table, Tr, Th, Td} from '../src';
import {Choice} from '@cmds/choice';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';
import {selectableTableData, tableActionsData} from './selectableTableData';
import {densityExamples} from './DensityExamples';
import {favoriteExamples} from './FavoriteExamples';
import {basicExamples} from './BasicExamples';
import {stickyExamples} from './StickyExamples';
import {selectableExamples} from './SelectableExamples';

const tableActionsData = [
        {
            id: 'duplicate',
            name: 'Duplicate',
            onClick: () => {
                console.log('you clicked duplicate');
            },
        },
        {
            id: 'design-spam-test',
            name: 'Run a design and spam test',
            onClick: () => {
                console.log('you clicked run a design and spam test');
            },
        },
        {
            id: 'delete-campaign',
            name: 'Delete',
            onClick: () => {
                console.log('you clicked delete');
            },
            isDestructiveAction: true,
        },
    ];

    const dataTableData = [
        {
            id: '1',
            href: 'https://cmds.campmon.com/',
            campaignName: 'This Time Tomorrow',
            lastEdited: 'Just now',
        },
        {
            id: '2',
            href: 'https://cmds.campmon.com/',
            campaignName: 'Something Sweet',
            lastEdited: '3 minutes ago',
        },
        {
            id: '3',
            href: 'https://cmds.campmon.com/',
            campaignName: 'Wedding March',
            lastEdited: '22 hours ago',
        },
        {
            id: '4',
            href: 'https://cmds.campmon.com/',
            campaignName: 'Fly Away',
            lastEdited: '2 days ago',
        },
        {
            id: '5',
            href: 'https://cmds.campmon.com/',
            campaignName: 'Threw It Away',
            lastEdited: '11 November 2019',
        },
        {
            id: '6',
            href: 'https://cmds.campmon.com/',
            campaignName: 'Why Are You Crying?',
            lastEdited: '1 November 2019',
        },
    ];


const controls = [
    {
        name: 'Density',
        id: 'density',
        type: 'union',
        values: [
            {
                name: 'Comfortable (default)',
                id: 'comfortable',
            },
            {
                name: 'X-compact',
                id: 'x-compact',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Selectable rows',
                id: 'isSelectable',
            },
            {
                name: 'Custom actions (on hover)',
                id: 'hasCustomActions',
            },
            {
                name: 'Show menu on hover',
                id: 'showMenuOnHover',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        isSelectable: false,
        showMenuOnHover: false,
        hasCustomActions: false,
        density: 'comfortable',
    }
}

const InteractiveExample = ({controlState: exampleState}) => {
    return (
        <div>w</div>
    )
}

const examples = [
    {
        name: 'Interactive',
        component: InteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
    ...basicExamples,
    ...stickyExamples,
    ...selectableExamples,
    ...favoriteExamples,
    ...densityExamples,
];

export {examples};
