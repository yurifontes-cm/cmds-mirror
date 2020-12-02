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
    },
    ...basicExamples,
    ...stickyExamples,
    ...selectableExamples,
    ...favoriteExamples,
    ...densityExamples,
];

export {examples};
