import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {InlineDialog, InlineDialogButton} from '@cmds/inline-dialog';
import {Button} from '@cmds/button';
import {Spacing} from '@cmds/spacing';
import {Checkbox} from '@cmds/checkbox';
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
                                    id="dialog-preview"
                                    buttonSlot={showButton[exampleState.button]}
                                    contentSlot={
                                        <Spacing inside="base">
                                            <Checkbox
                                                id="lists-inline-dialog"
                                                name="recipient-type"
                                                onChange={() => {}}
                                                label="Lists"
                                            />
                                            <Checkbox
                                                id="segments"
                                                name="lists-inline-dialog"
                                                onChange={() => {}}
                                                label="Segments"
                                            />
                                            <Checkbox
                                                id="engagement-segments"
                                                name="lists-inline-dialog"
                                                onChange={() => {}}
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
import {Checkbox} from '@cmds/checkbox';
import {Spacing} from '@cmds/spacing';

const Example = () => {

    return (
        <InlineDialog ${exampleState.width !== 'auto' ? `
            width="${exampleState.width}"` : ''}
            onTriggerClick={(isActive) => {
                // some kind of analytics call if necessary
            }}
            id="dialog-examplepreview"
            buttonSlot={
                ${showExampleButtonCode[exampleState.button]}
            }
            contentSlot={
                <Spacing inside="base">
                    <Checkbox
                        id="lists"
                        name="recipient-type"
                        onChange={() => {onCheckboxChange()}} // your own function
                        label="Lists"
                    />
                    <Checkbox
                        id="segments"
                        name="recipient-type"
                        onChange={() => {onCheckboxChange()}} // your own function
                        label="Segments"
                    />
                    <Checkbox
                        id="engagement-segments"
                        name="recipient-type"
                        onChange={() => {onCheckboxChange()}} // your own function
                        label="Engagement segments"
                    />
              </Spacing>
            }
        />
    );
}

export {Example};`}
            />
        </div>
    );
};

export {InlineDialogExamples};
