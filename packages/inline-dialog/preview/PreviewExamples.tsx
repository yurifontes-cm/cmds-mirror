import React, {useState} from 'react';
import classNames from 'classnames';
import {InlineDialog} from '../src/InlineDialog';
import {Button, FilterButton} from '@cmds/button';
import {Checkbox} from '@cmds/checkbox';
import {Spacing} from '@cmds/spacing';
import {TagIcon} from '@cmds/icon';

import {staticExamples} from './StaticExamples';


const controls = [
    {
        name: 'Button',
        id: 'button',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'default',
            },
            {
                name: 'FilterButton',
                id: 'filter-button',
            },
            {
                name: 'Unstyled',
                id: 'unstyled',
            },
        ],
    },
    {
        name: 'Test position',
        id: 'testPosition',
        type: 'select',
        values: [
            {
                name: 'From top middle',
                id: 'top-middle',
            },
            {
                name: 'From top right',
                id: 'top-right',
            },
            {
                name: 'From top left',
                id: 'top-left',
            },
            {
                name: 'From bottom left',
                id: 'bottom-left',
            },
            {
                name: 'From bottom right',
                id: 'bottom-right',
            },
            {
                name: 'From bottom middle',
                id: 'bottom-middle',
            },
        ],
    },
    {
        name: 'Width',
        id: 'width',
        type: 'union',
        values: [
            {
                name: 'Default (auto)',
                id: 'auto',
            },
            {
                name: '500px',
                id: '500px',
            },
            {
                name: '12rem',
                id: '12rem',
            },
            {
                name: 'max(150px, 100%)',
                id: 'max(150px, 100%)',
            },
        ],
    },
    {
        name: 'Theme',
        id: 'theme',
        type: 'union',
        values: [
            {
                name: 'None',
                id: 'theme-none',
            },
            {
                name: 'Custom',
                id: 'dark',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        theme: 'theme-none',
        button: 'default',
        offset: 'top-viewport',
        width: 'auto',
    },
}


const InteractiveExample = ({controlState: exampleState}) => {
    const [isFilterActive, setFilterActive] = useState(false);

    const [isDialogOpen, setDialogOpen] = useState(false);

    const showButton = {
        'default':
            <Button id="search-filter" appearance="secondary" onClick={() => {}}>
                All types
            </Button>,
        'filter-button':
            <FilterButton
                id="preview-tag-filter"
                isFilterActive={isFilterActive}
                onClear={() => {
                    setFilterActive(false);
                }}
                iconSlot={<TagIcon size="16" />}>
                <span className="cmds-g-visuallyhidden">Tag selected</span> {isFilterActive ? 'Partae' : 'Any types'}
            </FilterButton>,
        'unstyled':
            <button>
                <span>
                    <TagIcon size="16" />
                    Toggle dialog
                </span>
            </button>,
    }

    const {testPosition} = exampleState;

    const testPositionMap = {
        'top-middle': {},
        'top-right': {
            paddingLeft: '70vw',
            '--preview-overflow-x': 'auto',
        },
        'top-left': {
            paddingRight: '90vw',
            '--preview-overflow-x': 'auto',
        },
        'bottom-left': {
            paddingTop: '80vh',
            paddingRight: '70vw',
            '--preview-overflow-x': 'auto',
        },
        'bottom-right': {
            paddingTop: '80vh',
            paddingLeft: '70vw',
            '--preview-overflow-x': 'auto',
        },
        'bottom-middle': {
            paddingTop: '80vh',
            '--preview-overflow-x': 'auto',
        },
    }

    const testPositionStyle = testPositionMap[testPosition];
    const isTriggerFilterButton = exampleState.button === 'filter-button';

    return (
        <div
            style={{minHeight: '200px', maxWidth: '300px', margin: '0 auto', paddingTop: '2rem', ...testPositionStyle}}
            className={classNames({
                'c-preview-inline-dialog': true,
                [`c-preview-inline-dialog--theme-${exampleState.theme}`]: exampleState.theme,
            })}>
            <InlineDialog
                width={exampleState.width}
                onTriggerClick={(openState) => {
                    setDialogOpen(openState as any);
                }}
                onClose={() => {
                    setDialogOpen(false);
                }}
                isDialogControlledOpen={isDialogOpen}
                id="dialog-preview"
                buttonSlot={showButton[exampleState.button]}
                contentSlot={
                    exampleState.theme === 'dark' ?
                        <Spacing inside="base">
                            Hello, darkness my old friend
                        </Spacing>
                    : (
                        <Spacing inside="base">
                            <Checkbox
                                id="lists-inline-dialog"
                                name="recipient-type"
                                onChange={isTriggerFilterButton ? () => setFilterActive(true) : () => {}}
                                label="Lists"
                            />
                            <Checkbox
                                id="segments"
                                name="lists-inline-dialog"
                                onChange={isTriggerFilterButton ? () => setFilterActive(true) : () => {}}
                                label="Segments"
                            />
                            <Checkbox
                                id="engagement-segments"
                                name="lists-inline-dialog"
                                onChange={isTriggerFilterButton ? () => setFilterActive(true) : () => {}}
                                label="Engagement segments"
                            />
                        </Spacing>
                    )
                }
            />
        </div>
    )
}



const examples = [
    {
        name: 'Interactive',
        component: InteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
    ...staticExamples,
];

export {examples};
