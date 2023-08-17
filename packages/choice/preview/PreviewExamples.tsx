import React, {useState, useEffect} from 'react';
import classNames from 'classnames';
import {Choice} from '../src';
import {Spacing} from '@cmds/spacing';
import {CopyIcon} from '@cmds/icon';
import {Lozenge} from '@cmds/lozenge';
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
            {name: 'Has Badge', id: 'hasBadge'},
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
                name: 'Dark',
                id: 'dark',
            },
        ],
    }
];

const controlSetup = {
    controls,
    defaultState: {
        appearance: 'panel',
        type: 'checkbox',
        isHorizontal: false,
        hasBadge: false,
        theme: 'theme-none',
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
        width: '800px',
        display: 'grid',
        gridGap: exampleState.hasBadge ? '16px' : '8px',
        gridTemplateColumns: '1fr 1fr 1fr',
    };

    const parentStyles = exampleState.isHorizontal
        ? horizontalParentStyles
        : {display: 'grid', gridGap: exampleState.hasBadge ? '16px' : '8px', width: '400px'};

    

    const showNonListAppearanceExamples = () => {
        return exampleState.appearance === 'base-panel' ? (
            <React.Fragment>
                <Choice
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
                <Choice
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
                <Choice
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
                    label="Established 2017"
                    badgeSlot={badge}
                    heading={
                        exampleState.appearance !== 'compact-panel'
                            ? `UI Services`
                            : ''
                    }
                    id="example-choice-1"
                />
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
                    heading={
                        exampleState.appearance !== 'compact-panel'
                            ? `Apples are a delicious sources of yay vitamins yes dudey dooooo wonderful`
                            : ''
                    }
                    id="example-choice-2"
                />
                <Choice
                    {...{
                        appearance: exampleState.appearance,
                        type: exampleState.type,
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
                <Choice
                    {...{
                        appearance: exampleState.appearance,
                        type: exampleState.type,
                    }}
                    onChange={() => {
                        toggleChecked('5');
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
        <div className={classNames({
            [`c-choice-preview-${exampleState.theme}-theme`]: exampleState.theme,
        })}
            style={parentStyles}>
            {showNonListAppearanceExamples()}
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
    ...staticExamples,
];

export {examples};
