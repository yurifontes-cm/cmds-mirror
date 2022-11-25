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
            {
                name: 'None',
                id: 'none',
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

    // const [dialogOffset, setDialogOffset] = useState<{[key: string]: string} | undefined>({
    //     top: '50px',
    //     bottom: 'auto',
    // });

    // const {offset} = exampleState;

    // const baseOffset: {[key: string]: {[key: string]: string} | undefined} = {
    //     none: undefined,
    //     'top-viewport': {
    //         top: '50px',
    //         bottom: 'auto',
    //         right: '0px',
    //         left: 'auto',
    //     },
    //     top: {
    //         top: '50px',
    //         bottom: 'auto',
    //     },
    //     bottom: {
    //         top: 'auto',
    //         bottom: '60px',
    //     },
    //     left: {
    //         left: '60px',
    //         right: 'auto',
    //     },
    //     right: {
    //         right: '60px',
    //         left: 'auto',
    //     },
    // };

    // const getHorizontalOffset = (isOutOfBoundsLeft, isOutOfBoundsRight) => {
    //     // problem - its constantly flippign with this logic
    //     if (!isOutOfBoundsRight && !isOutOfBoundsLeft) {
    //         return {};
    //     } else if (isOutOfBoundsRight) {
    //         return {
    //             left: 'auto',
    //             right: '0px',
    //         }
    //     }
    //         return {
    //             left: '0px',
    //             right: 'auto',
    //         }

    // }

    // const getVerticalOffset = (isOutOfBoundsTop, isOutOfBoundsBottom) => {
    //     if (!isOutOfBoundsBottom && !isOutOfBoundsTop) {
    //         return {};
    //     } else if (isOutOfBoundsBottom) {
    //         return {
    //             bottom: '50px',
    //             top: 'auto',
    //         }
    //     }
    //         return {
    //             top: '50px',
    //             bottom: 'auto',
    //         };


    // }

    // useEffect(() => {
    //     const offsetProps = baseOffset[exampleState.offset];

    //     setDialogOffset(offsetProps);
    // }, [offset]);

    // const viewportCheck = (viewportData: ViewportData) => {
    //     const {availableSpaceLeft, isOutOfBoundsBottom, isOutOfBoundsTop, isOutOfBoundsLeft, isOutOfBoundsRight, width} = viewportData;

    //     console.log(viewportData);

    //     const verticalOffset = getVerticalOffset(isOutOfBoundsTop, isOutOfBoundsBottom);
    //     const horizontalOffset = getHorizontalOffset(isOutOfBoundsLeft, isOutOfBoundsRight);

    //     const viewportOffset: {top?: string; bottom?: string; left?: string; right?: string} = {...verticalOffset, ...horizontalOffset};

    //     setDialogOffset(viewportOffset);

        // if the viewport is out of bounds at the top - push it down
        // if the viewport is out of bounds at the bottom - push it up, except if there's no space at the top
        // if the viewport is out of bounds at the left, push it right - except if theres no space right - then somewhere in the middle
        // if the viewport is out of bounds at the right, push it left - except if there's no space left - then somewhere in the middle

        // calculate left/right


        //  if (isOutOfBoundsRight) {

        //     console.log('is out of bounds right!');
        //     console.log('available space Left: ', availableSpaceLeft);
        //  }

        //  if (isOutOfBoundsLeft) {
        //     console.log('is out of bounds left!');
        // }


        // if (!isOutOfBoundsBottom && !isOutOfBoundsTop) {
        //     console.log('not out of bounds top or bottom');
        //     return;
        // }

        // if (isOutOfBoundsBottom) {
        //     console.log('out of bounds bottom');
        //     setDialogOffset({
        //         bottom: '50px',
        //         top: 'auto',
        //     });

        //     return;
        // }

        // if (isOutOfBoundsTop) {

        //     console.log('out of bounds top');

        //     setDialogOffset({
        //         top: '50px',
        //         bottom: 'auto',
        //     });
        //     return;
        // }
    // };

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
