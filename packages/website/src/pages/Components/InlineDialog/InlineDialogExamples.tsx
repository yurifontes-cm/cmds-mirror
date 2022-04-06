import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {InlineDialog, InlineDialogButton} from '@cmds/inline-dialog';
import {Button} from '@cmds/button';
import {Spacing} from '@cmds/spacing';
import {Choice} from '@cmds/choice';
import {TagIcon} from '@cmds/icon';

import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';
import {ViewportData} from '@cmds/inline-dialog/dist/InlineDialog';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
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

/**
 * 2. Conditional rules used only for code generation, choose what options cause what overrides.
 */
const conditionalProperties: ConditionalProperty[] = [];

/**
 * 3. The attribues/options are a special case and add things inside the component tag, we render them as a string
 */
const mappedOptions: {[key: string]: (state: any) => void} = {};

const InlineDialogExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        button: 'default',
        offset: 'top-viewport',
        width: 'auto',
    });

    useEffect(() => {
        const queryProps = getPropsFromQueryString();
        const allowedProps = controls.reduce((acc, curr) => {
            if (curr.type === 'options') {
                const propsSet = curr.values.map((value) => {
                    return value.id;
                });

                return [...acc, ...propsSet];
            }

            const allowedProp = curr.id;

            return [...acc, allowedProp];
        }, []);

        const queryState = allowedProps.reduce((acc, curr) => {
            const propValue = queryProps[curr];
            if (propValue === undefined) {
                return {...acc};
            }

            return {
                ...acc,
                [curr]: propValue,
            };
        }, {});

        setExampleState({
            ...exampleState,
            ...queryState,
        });
    }, []);

    useEffect(() => {
        setQueryFromState({
            state: exampleState,
            filterKeys: ['errorMessage', 'label', 'placeholderText', 'description', 'placeholder'],
        });
        // any time exampleState changes, change the url
    }, [exampleState]);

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

    const insertedCodeByOffset: {[key: string]: string} = {
        'top-viewport': `
        \n\tconst viewportCheck = (viewportData) => {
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
    }`,
        default: '',
    };

    const topString: {[key: string]: string} = {
        'top-viewport': `top: '50px',`,
        top: `top: '50px',`,
        default: `top: 'auto',`,
    };

    const bottomString: {[key: string]: string} = {
        bottom: `bottom: '60px'`,
        default: `bottom: 'auto',`,
    };

    const rightString: {[key: string]: string} = {
        right: `right: '60px',`,
        default: `right: 'auto',`,
    };

    const leftString: {[key: string]: string} = {
        left: `left: '60px',`,
        default: `left: 'auto',`,
    };

    const useStateDefaultString = `{
        ${topString[offset] || topString.default}
        ${bottomString[offset] || bottomString.default}
        ${rightString[offset] || rightString.default}
        ${leftString[offset] || leftString.default}
    }`;

    const showButton = {
        'default':
            <Button id="search-filter" appearance="secondary" onClick={() => {}}>
                All types
            </Button>,
        'inline-dialog-button':
            <InlineDialogButton assistiveText={`Tag selected All types`} iconSlot={<TagIcon size="16" />}>
                All types
            </InlineDialogButton>,
    }

    const showExampleButtonCode = {
        'default':
            `<button
                    id="search-filter"
                    className="c-button-base"
                    onClick={() => {console.log('button clicked')}} // your own function
                >
                    All types
                </button>`,
        'inline-dialog-button':
            `<InlineDialogButton
                    assistiveText="Tag selected All types"
                    iconSlot={<TagIcon size="16" />}
                >
                    All types
                </InlineDialogButton>`,
    }

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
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
                                    buttonSlot={showButton[exampleState.button]}
                                    offset={dialogOffset}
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
                        }
                    />
                    <ExampleControls
                        exampleState={exampleState}
                        controls={controls}
                        onChangeExampleState={(newState) => {
                            setExampleState(newState);
                        }}
                    />
                </div>
            </div>
            <ExampleCode
                name="InlineDialog"
                hiddenProps={['offset']}
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                overrideOutput={`
import React, {useState} from 'react';
import {InlineDialog} from '@cmds/inline-dialog';
import {Choice} from '@cmds/choice';
import {Spacing} from '@cmds/spacing';

const Example = () => {
    const [isDialogOpen, setDialogOpen] = useState(false);

    const [dialogOffset, setDialogOffset] = useState(${useStateDefaultString});${insertedCodeByOffset[offset] ||
                    insertedCodeByOffset.default}

    const onCheckboxChange = () => {
        // code to toggle checkboxes (not part of inline dialog)
    }

    return (
        <InlineDialog ${exampleState.width !== 'auto' ? `
            width="${exampleState.width}"` : ''}
            onClose={() => {
                setDialogOpen(false);
            }}
            onTriggerClick={(isActive) => {
                // you do not need to negate this value
                // as it will toggle between true and false.
                setDialogOpen(isActive);
            }}
            buttonSlot={
                ${showExampleButtonCode[exampleState.button]}
            }
            contentSlot={
                <Spacing inside="base">
                    <Choice
                        id="lists"
                        name="recipient-type"
                        onChange={() => {onCheckboxChange()}} // your own function
                        type="checkbox"
                        label="Lists"
                    />
                    <Choice
                        id="segments"
                        name="recipient-type"
                        onChange={() => {onCheckboxChange()}} // your own function
                        type="checkbox"
                        label="Segments"
                    />
                    <Choice
                        id="engagement-segments"
                        name="recipient-type"
                        onChange={() => {onCheckboxChange()}} // your own function
                        type="checkbox"
                        label="Engagement segments"
                    />
              </Spacing>
            }
            offset={dialogOffset}
            isDialogControlledOpen={isDialogOpen}${
                exampleState.offset === 'top-viewport' ? `
            onOpenViewportCheck={viewportCheck}` : ''}
            id="dialog-examplepreview"
        />
    );
}

export {Example};`}
            />
        </div>
    );
};

export {InlineDialogExamples};
