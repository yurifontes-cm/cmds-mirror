import React, {useState, useEffect, useRef} from 'react';
import {InlineDialog, ViewportData} from '../src/InlineDialog';
import {InlineDialogButton} from '../src/InlineDialogButton';
import {Button} from '@cmds/button';
import {Choice} from '@cmds/choice';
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
                name: 'InlineDialogButton',
                id: 'inline-dialog-button',
            },
            {
                name: 'InlineDialogButton – icon only',
                id: 'inline-dialog-button-icon',
            },
            {
                name: 'Unstyled',
                id: 'unstyled',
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
];

const controlSetup = {
    controls,
    defaultState: {
        button: 'default',
        offset: 'top-viewport',
        width: 'auto',
    },
}


const InteractiveExample = ({controlState: exampleState}) => {

    const [isDialogOpen, setDialogOpen] = useState(false);

    const showButton = {
        'default':
            <Button id="search-filter" appearance="secondary" onClick={() => {}}>
                All types
            </Button>,
        'inline-dialog-button':
            <InlineDialogButton assistiveText={`Tag selected All types`} iconSlot={<TagIcon size="16" />}>
                All types
            </InlineDialogButton>,
        'inline-dialog-button-icon':
            <InlineDialogButton assistiveText={`Tag selected All types`} iconSlot={<TagIcon size="16" />} />,
        'unstyled':
            <button>
                <span>
                    <TagIcon size="16" />
                    Toggle dialog
                </span>
            </button>,
    }

    return (
        <div style={{minHeight: '200px', maxWidth: '100px', margin: '0 auto', paddingTop: '2rem'}}>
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
                    <Spacing inside="base">
                        <Choice
                            id="lists-inline-dialog"
                            name="recipient-type"
                            onChange={() => {}}
                            type="checkbox"
                            label="Lists"
                        />
                        <Choice
                            id="segments"
                            name="lists-inline-dialog"
                            onChange={() => {}}
                            type="checkbox"
                            label="Segments"
                        />
                        <Choice
                            id="engagement-segments"
                            name="lists-inline-dialog"
                            onChange={() => {}}
                            type="checkbox"
                            label="Engagement segments"
                        />
                    </Spacing>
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
