import React, {useState, useEffect} from 'react';

import {Choice} from '../src';
import {Spacing} from '@cmds/spacing';
import {CopyIcon} from '@cmds/icon';
import {staticExamples} from './StaticExamples';

const controls = [
    {
        name: 'Type',
        id: 'type',
        type: 'union',
        values: [
            {
                name: 'Radio',
                id: 'radio',
                disableRule: (exampleState: any) => {
                    return exampleState.appearance === 'list' || exampleState.isCheckboxVisible === true;
                },
            },
            {
                name: 'Checkbox',
                id: 'checkbox',
            },
        ],
    },
    {
        name: 'Appearance',
        id: 'appearance',
        type: 'union',
        values: [
            {
                name: 'None',
                id: 'none',
                disableRule: (exampleState: any) => {
                    return exampleState.isCheckboxVisible === true;
                },
            },
            {
                name: 'List',
                id: 'list',
                disableRule: (exampleState: any) => {
                    return exampleState.type === 'radio' || exampleState.isCheckboxVisible === true;
                },
                enableRule: (event: any, exampleState: any) => {
                    return {type: 'checkbox'};
                },
            },
            {
                name: 'Panel',
                id: 'panel',
                disableRule: (exampleState: any) => {
                    return exampleState.isCheckboxVisible === true;
                },
            },
            {
                name: 'Compact panel',
                id: 'compact-panel',
            },
            {
                name: 'Base panel',
                id: 'base-panel',
                disableRule: (exampleState: any) => {
                    return exampleState.isCheckboxVisible === true;
                },
            },
        ],
    },

    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Checkbox visible',
                id: 'isCheckboxVisible',
                disableRule: (exampleState: any) => {
                    return exampleState.type === 'radio' || exampleState.appearance !== 'compact-panel';
                },
            },
            {
                name: 'Horizontal',
                id: 'isHorizontal',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        appearance: 'none',
        type: 'checkbox',
        isCheckboxVisible: false,
        isHorizontal: false,
    }
}



const InteractiveExample = ({controlState: exampleState}) => {

    const [checkedItems, setCheckedItems] = useState([]);

    const [checkedRadio, setCheckedRadio] = useState('');

    const isChecked = (id: string) => {
        return exampleState.type === 'radio' ? checkedRadio === id : checkedItems.includes(id);
    };

    const toggleChecked = (id: string) => {
        if (exampleState.type === 'radio') {
            setCheckedRadio(id);
            return undefined;
        }

        const hasChecked = checkedItems.includes(id);

        return hasChecked
            ? setCheckedItems(checkedItems.filter((item) => item !== id))
            : setCheckedItems(checkedItems.concat(id));
    };

    const horizontalParentStyles = {
        width: '700px',
        display: 'grid',
        gridGap: '8px',
        gridTemplateColumns: '1fr 1fr 1fr',
    };

    const parentStyles = exampleState.isHorizontal
        ? horizontalParentStyles
        : {display: 'grid', gridGap: '8px', width: '350px'};


    return (
        <div style={parentStyles}>
                                {exampleState.appearance === 'base-panel' ? (
                                    <React.Fragment>
                                        <div>
                                            <Choice
                                                {...{
                                                    type: exampleState.type,
                                                }}
                                                appearance="base-panel"
                                                checked={isChecked('1')}
                                                onChange={() => {
                                                    toggleChecked('1');
                                                }}
                                                name="campaign-creation"
                                                label={
                                                    <div
                                                        style={{
                                                            alignItems: 'center',
                                                            display: 'flex',
                                                            flexDirection: 'column',
                                                        }}>
                                                        <Spacing between="small">
                                                            <CopyIcon size="base" />
                                                            <h2 className="cmds-typography-subtitle">
                                                                Reuse a past email
                                                            </h2>
                                                            <p className="cmds-font-size--small">
                                                                Perfect for saving time if this email is similar to a
                                                                previous one.
                                                            </p>
                                                        </Spacing>
                                                    </div>
                                                }
                                                id="example-choice-1"
                                            />
                                        </div>
                                        <div>
                                            <Choice
                                                {...{
                                                    type: exampleState.type,
                                                }}
                                                checked={isChecked('2')}
                                                appearance="base-panel"
                                                onChange={() => {
                                                    toggleChecked('2');
                                                }}
                                                name="campaign-creation"
                                                label={
                                                    <div
                                                        style={{
                                                            alignItems: 'center',
                                                            display: 'flex',
                                                            flexDirection: 'column',
                                                        }}>
                                                        <Spacing between="small">
                                                            <CopyIcon size="base" />
                                                            <h2 className="cmds-typography-subtitle">Use a template</h2>
                                                            <p className="cmds-font-size--small">
                                                                Browse your saved templates or get started with one of
                                                                our themes.
                                                            </p>
                                                        </Spacing>
                                                    </div>
                                                }
                                                id="example-choice-2"
                                            />
                                        </div>
                                        <div>
                                            <Choice
                                                {...{
                                                    type: exampleState.type,
                                                }}
                                                checked={isChecked('3')}
                                                appearance="base-panel"
                                                onChange={() => {
                                                    toggleChecked('3');
                                                }}
                                                name="campaign-creation"
                                                label={
                                                    <div
                                                        style={{
                                                            alignItems: 'center',
                                                            display: 'flex',
                                                            flexDirection: 'column',
                                                        }}>
                                                        <Spacing between="small">
                                                            <CopyIcon size="base" />
                                                            <h2 className="cmds-typography-subtitle">
                                                                Plain text email
                                                            </h2>
                                                            <p className="cmds-font-size--small">
                                                                Keep things simple and personal with a text-only email.
                                                            </p>
                                                        </Spacing>
                                                    </div>
                                                }
                                                id="example-choice-3"
                                            />
                                        </div>
                                    </React.Fragment>
                                ) : (
                                    <React.Fragment>
                                        <div>
                                            <Choice
                                                {...{
                                                    appearance: exampleState.appearance,
                                                    type: exampleState.type,
                                                    isCheckboxVisible: exampleState.isCheckboxVisible,
                                                }}
                                                checked={isChecked('1')}
                                                onChange={() => {
                                                    toggleChecked('1');
                                                }}
                                                name="edibles"
                                                label="Apples"
                                                id="example-choice-1"
                                            />
                                        </div>
                                        <div>
                                            <Choice
                                                {...{
                                                    appearance: exampleState.appearance,
                                                    type: exampleState.type,
                                                    isCheckboxVisible: exampleState.isCheckboxVisible,
                                                }}
                                                checked={isChecked('2')}
                                                onChange={() => {
                                                    toggleChecked('2');
                                                }}
                                                name="edibles"
                                                label="Pears"
                                                id="example-choice-2"
                                            />
                                        </div>
                                        <div>
                                            <Choice
                                                {...{
                                                    appearance: exampleState.appearance,
                                                    type: exampleState.type,
                                                    isCheckboxVisible: exampleState.isCheckboxVisible,
                                                }}
                                                checked={isChecked('3')}
                                                onChange={() => {
                                                    toggleChecked('3');
                                                }}
                                                name="edibles"
                                                label="Bananas"
                                                id="example-choice-3"
                                            />
                                        </div>
                                    </React.Fragment>
                                )}
                            </div>
    );
}

const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup,
    },
    ...staticExamples,
];

export {examples};