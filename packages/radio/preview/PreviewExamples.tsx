import React, {useState, useEffect} from 'react';

import {Radio} from '../src';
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
        isHorizontal: false,
    },
};

const InteractiveExample = ({controlState: exampleState}) => {
    const [checkedItems, setCheckedItems] = useState([]);

    const [checkedRadio, setCheckedRadio] = useState('');

    const isChecked = (id: string) => {
        return checkedRadio === id;
    };

    const toggleChecked = (id: string) => {
        setCheckedRadio(id);
        return undefined;
    };
    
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
        </React.Fragment>
    );

    const showNonListAppearanceExamples = () => {
        return (
            <React.Fragment>
                <Radio
                    checked={isChecked('1')}
                    onChange={() => {
                        toggleChecked('1');
                    }}
                    name="edibles"
                    label="Apples"
                    id="example-choice-1"
                />
                <Radio
                    checked={isChecked('2')}
                    onChange={() => {
                        toggleChecked('2');
                    }}
                    name="edibles"
                    label="Pears are a delicious sources of vitamins"
                    id="example-choice-2"
                />
                <Radio
                    {...{
                        appearance: exampleState.appearance,
                        type: exampleState.type,
                        version: exampleState.version,
                    }}
                    checked={isChecked('3')}
                    onChange={() => {
                        toggleChecked('3');
                    }}
                    name="edibles"
                    label="Bananas"
                    id="example-choice-3"
                />
                <Radio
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
                    label="Are green and stuff"
                    id="example-choice-4"
                    disabled={true}
                />
                <Radio
                    name="edibles"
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
];

export {examples};
