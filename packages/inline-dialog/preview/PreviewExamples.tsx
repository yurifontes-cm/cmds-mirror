import React, {useState, useEffect, useRef} from 'react';
import {InlineDialog, ViewportData} from '../src/InlineDialog';
import {Button} from '@cmds/button';
import {Choice} from '@cmds/choice';
import {Spacing} from '@cmds/spacing';

import {staticExamples} from './StaticExamples';


const controls = [
    {
        name: 'Offsets',
        id: 'offset',
        type: 'union',
        values: [
            {
                name: 'Top w/viewport detect',
                id: 'top-viewport',
            },

            {
                name: 'Top',
                id: 'top',
            },

            {
                name: 'Bottom',
                id: 'bottom',
            },

            {
                name: 'Left',
                id: 'left',
            },

            {
                name: 'Right',
                id: 'right',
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
                name: 'Light (default)',
                id: 'light',
            },
            {
                name: 'Dark',
                id: 'dark',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        offset: 'top-viewport',
        width: 'auto',
        theme: 'light',
    },
}


const InteractiveExample = ({controlState: exampleState}) => {

    const [isDialogOpen, setDialogOpen] = useState(false);

    const [dialogOffset, setDialogOffset] = useState<{[key: string]: string}>({
        top: '50px',
        bottom: 'auto',
    });

    const {offset} = exampleState;

    const baseOffset: {[key: string]: {[key: string]: string}} = {
        'top-viewport': {
            top: '50px',
            bottom: 'auto',
        },
        top: {
            top: '50px',
            bottom: 'auto',
        },
        bottom: {
            top: 'auto',
            bottom: '60px',
        },
        left: {
            left: '60px',
            right: 'auto',
        },
        right: {
            right: '60px',
            left: 'auto',
        },
    };

    useEffect(() => {
        const offsetProps = baseOffset[exampleState.offset];

        setDialogOffset(offsetProps);
    }, [offset]);

    const viewportCheck = (viewportData: ViewportData) => {
        const {isOutOfBoundsBottom, isOutOfBoundsTop} = viewportData;

        if (!isOutOfBoundsBottom && !isOutOfBoundsTop) {
            return;
        }

        if (isOutOfBoundsBottom) {
            setDialogOffset({
                bottom: '50px',
                top: 'auto',
            });

            return;
        }

        if (isOutOfBoundsTop) {

            setDialogOffset({
                top: '50px',
                bottom: 'auto',
            });
            return;
        }
        
    };

    return (
        <div style={{minHeight: '200px', paddingTop: '2rem'}}>
            <InlineDialog
                width={exampleState.width}
                onTriggerClick={(openState) => {
                    setDialogOpen(openState as any);
                }}
                onClose={() => {
                    setDialogOpen(false);
                }}
                onOpenViewportCheck={offset === 'top-viewport' ? viewportCheck : undefined}

                isDialogControlledOpen={isDialogOpen}
                id="dialog-preview"
                buttonSlot={
                    <Button id="search-filter" appearance="secondary" onClick={() => {}}>
                        All types
                    </Button>
                }
                offset={dialogOffset}
                theme={exampleState.theme}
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