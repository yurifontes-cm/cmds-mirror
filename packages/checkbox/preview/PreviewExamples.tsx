import React, {useState, useEffect} from 'react';

import {Checkbox} from '../src';
import {Spacing} from '@cmds/spacing';
import {CopyIcon} from '@cmds/icon';
import {Lozenge} from '@cmds/lozenge';

const controls = [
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
    },
};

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

    const badge = exampleState.hasBadge ? (
        <Lozenge isUppercase={true} theme={{backgroundColor: '#b6f0df', color: '#434d5d'}}>
            New
        </Lozenge>
    ) : (
        undefined
    );

    const horizontalParentStyles = {
        width: '700px',
        display: 'grid',
        gridGap: exampleState.hasBadge ? '16px' : '8px',
        gridTemplateColumns: '1fr 1fr 1fr',
    };

    const parentStyles = exampleState.isHorizontal
        ? horizontalParentStyles
        : {display: 'grid', gridGap: exampleState.hasBadge ? '16px' : '8px', width: '350px'};

    const showListAppearanceExample = () => (
        <React.Fragment>
            <Checkbox
                version={exampleState.version}
                type="checkbox"
                appearance="list"
                checked={isChecked('1')}
                onChange={() => {
                    toggleChecked('1');
                }}
                name="edibles"
                label="Apples"
                id="example-choice-1"
            />
            <Checkbox
                version={exampleState.version}
                type="checkbox"
                appearance="list"
                checked={isChecked('2')}
                onChange={() => {
                    toggleChecked('2');
                }}
                name="edibles"
                label="Pears"
                id="example-choice-2"
            />
            <Checkbox
                version={exampleState.version}
                type="checkbox"
                appearance="list"
                checked={isChecked('3')}
                onChange={() => {
                    toggleChecked('3');
                }}
                name="edibles"
                label="Bananas"
                id="example-choice-3"
            />
            <Checkbox
                version={exampleState.version}
                type="checkbox"
                appearance="list"
                checked={isChecked('4')}
                onChange={() => {
                    toggleChecked('4');
                }}
                name="edibles"
                label="Oranges"
                id="example-choice-4"
                disabled={true}
            />
            <Checkbox
                version={exampleState.version}
                type="checkbox"
                appearance="list"
                name="edibles"
                label="Avocados"
                id="example-choice-5"
                disabled={true}
                checked={true}
                onChange={() => {}}
            />
        </React.Fragment>
    );

    const showNonListAppearanceExamples = () => {
        return exampleState.appearance === 'base-panel' ? (
            <React.Fragment>
                <Checkbox
                    {...{
                        type: exampleState.type,
                        version: exampleState.version,
                    }}
                    appearance="base-panel"
                    checked={isChecked('1')}
                    onChange={() => {
                        toggleChecked('1');
                    }}
                    badgeSlot={badge}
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
                                <h2 className="cmds-typography-subtitle">Reuse a past email</h2>
                                <p className="cmds-font-size--small">
                                    Perfect for saving time if this email is similar to a previous one.
                                </p>
                            </Spacing>
                        </div>
                    }
                    id="example-choice-1"
                />
                <Checkbox
                    {...{
                        type: exampleState.type,
                        version: exampleState.version,
                    }}
                    checked={isChecked('2')}
                    appearance="base-panel"
                    onChange={() => {
                        toggleChecked('2');
                    }}
                    name="campaign-creation"
                    badgeSlot={badge}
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
                                    Browse your saved templates or get started with one of our themes.
                                </p>
                            </Spacing>
                        </div>
                    }
                    id="example-choice-2"
                />
                <Checkbox
                    {...{
                        type: exampleState.type,
                        version: exampleState.version,
                    }}
                    checked={isChecked('3')}
                    appearance="base-panel"
                    onChange={() => {
                        toggleChecked('3');
                    }}
                    name="campaign-creation"
                    badgeSlot={badge}
                    label={
                        <div
                            style={{
                                alignItems: 'center',
                                display: 'flex',
                                flexDirection: 'column',
                            }}>
                            <Spacing between="small">
                                <CopyIcon size="base" />
                                <h2 className="cmds-typography-subtitle">Plain text email</h2>
                                <p className="cmds-font-size--small">
                                    Keep things simple and personal with a text-only email.
                                </p>
                            </Spacing>
                        </div>
                    }
                    id="example-choice-3"
                />
            </React.Fragment>
        ) : (
            <React.Fragment>
                <Checkbox
                    {...{
                        appearance: exampleState.appearance,
                        type: exampleState.type,
                        version: exampleState.version,
                    }}
                    checked={isChecked('1')}
                    onChange={() => {
                        toggleChecked('1');
                    }}
                    name="edibles"
                    label="Apples"
                    badgeSlot={badge}
                    heading={
                        exampleState.appearance !== 'compact-panel'
                            ? `Apples are a delicious sources of vitamins yes dudey dooooo wonderful`
                            : ''
                    }
                    id="example-choice-1"
                />
                <Checkbox
                    {...{
                        appearance: exampleState.appearance,
                        type: exampleState.type,
                        version: exampleState.version,
                    }}
                    checked={isChecked('2')}
                    onChange={() => {
                        toggleChecked('2');
                    }}
                    name="edibles"
                    label="Pears are a delicious sources of vitamins"
                    heading={
                        exampleState.appearance !== 'compact-panel'
                            ? `Apples are a delicious sources of yay vitamins yes dudey dooooo wonderful`
                            : ''
                    }
                    id="example-choice-2"
                />
                <Checkbox
                    {...{
                        appearance: exampleState.appearance,
                        type: exampleState.type,
                        version: exampleState.version,
                    }}
                    checked={isChecked('3')}
                    badgeSlot={badge}
                    onChange={() => {
                        toggleChecked('3');
                    }}
                    name="edibles"
                    label="Bananas"
                    id="example-choice-3"
                />
                <Checkbox
                    {...{
                        appearance: exampleState.appearance,
                        type: exampleState.type,
                        version: exampleState.version,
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
                <Checkbox
                    {...{
                        appearance: exampleState.appearance,
                        type: exampleState.type,
                        version: exampleState.version,
                    }}
                    name="edibles"
                    heading="Avocados"
                    label="Are totally green and stuff"
                    id="example-choice-5"
                    disabled={true}
                    checked={exampleState.type === 'checkbox' ? true : undefined}
                />
            </React.Fragment>
        );
    };

    return (
        <div style={parentStyles}>
            {exampleState.appearance === 'list' ? showListAppearanceExample() : showNonListAppearanceExamples()}
        </div>
    );
};

const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup,
    },
    // ...staticExamples,
];

export {examples};
