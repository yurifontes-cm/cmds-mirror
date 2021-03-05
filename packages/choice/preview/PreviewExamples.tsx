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
                    return exampleState.appearance === 'list';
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
            },
            {
                name: 'List',
                id: 'list',
                disableRule: (exampleState: any) => {
                    return exampleState.type === 'radio';
                },
                enableRule: (event: any, exampleState: any) => {
                    return {type: 'checkbox'};
                },
            },
            {
                name: 'Panel',
                id: 'panel',
            },
            {
                name: 'Compact panel',
                id: 'compact-panel',
            },
            {
                name: 'Base panel',
                id: 'base-panel',
            },
        ],
    },

    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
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
                                                }}
                                                checked={isChecked('1')}
                                                onChange={() => {
                                                    toggleChecked('1');
                                                }}
                                                name="edibles"
                                                label="Apples"
                                                heading="Apples are a delicious sources of vitamins yes dudey dooooo wonderful"
                                                id="example-choice-1"
                                            />
                                        </div>
                                        <div>
                                            <Choice
                                                {...{
                                                    appearance: exampleState.appearance,
                                                    type: exampleState.type,
                                                }}
                                                checked={isChecked('2')}
                                                onChange={() => {
                                                    toggleChecked('2');
                                                }}
                                                name="edibles"
                                                label="Pears are a delicious sources of vitamins"
                                                heading="Apples are a delicious sources of yay vitamins yes dudey dooooo wonderful"
                                                id="example-choice-2"
                                            />
                                        </div>
                                        <div>
                                            <Choice
                                                {...{
                                                    appearance: exampleState.appearance,
                                                    type: exampleState.type,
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
                                        <div>
                                            <Choice
                                                {...{
                                                    appearance: exampleState.appearance,
                                                    type: exampleState.type,
                                                }}
                                                checked={isChecked('4')}
                                                onChange={() => {
                                                    toggleChecked('4');
                                                }}
                                                name="edibles"
                                                heading="Avocados"
                                                label="Are green and stuff"
                                                id="example-choice-4"
                                                disabled={true}
                                            />
                                        </div>
                                        <div>
                                            <Choice
                                                {...{
                                                    appearance: exampleState.appearance,
                                                    type: exampleState.type,
                                                }}
                                                name="edibles"
                                                heading="Avocados"
                                                label="Are totally green and stuff"
                                                id="example-choice-5"
                                                disabled={true}
                                                defaultChecked={true}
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