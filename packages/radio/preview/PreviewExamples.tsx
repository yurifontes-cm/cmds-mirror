import React, {useState} from 'react';

import {Radio} from '../src';
import './Preview.scss';

const controls = [
    {
        name: 'Size',
        id: 'size',
        type: 'union',
        values: [
            {
                id: '16',
                name: '16',
            },
            {
                id: '20',
                name: '20',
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
            {
                name: 'Disabled',
                id: 'isDisabled',
            },
        ],
    },
    {
        name: 'Theme',
        id: 'theme',
        type: 'options',
        values: [
            {
                name: 'Custom theme',
                id: 'hasTheme',
            },
        ],
    }
];

const controlSetup = {
    controls,
    defaultState: {
        isHorizontal: false,
        size: '16',
    },
};

const InteractiveExample = ({controlState: exampleState}) => {

    const {size, isDisabled} = exampleState;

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

    return (
        <div className={exampleState.hasTheme && 'c-preview-radio-theme'}>
            <div style={parentStyles}>
               <React.Fragment>
                    <Radio
                        size={size}
                        disabled={isDisabled}
                        checked={isChecked('1')}
                        onChange={() => {
                            toggleChecked('1');
                        }}
                        name="edibles"
                        label="Apples"
                        id="example-choice-1"
                    />
                    <Radio
                        size={size}
                        disabled={isDisabled}
                        checked={isChecked('2')}
                        onChange={() => {
                            toggleChecked('2');
                        }}
                        name="edibles"
                        label="Pears are a delicious sources of vitamins"
                        id="example-choice-2"
                    />
                    <Radio
                        size={size}
                        disabled={isDisabled}
                        checked={isChecked('3')}
                        onChange={() => {
                            toggleChecked('3');
                        }}
                        name="edibles"
                        label="Bananas"
                        id="example-choice-3"
                    />
                    <Radio
                        size={size}
                        disabled={isDisabled}
                        checked={isChecked('4')}
                        onChange={() => {
                            toggleChecked('4');
                        }}
                        name="edibles"
                        label="Are green and stuff"
                        id="example-choice-4"
                    />
                    <Radio
                        size={size}
                        name="edibles"
                        onChange={() => {
                            toggleChecked('5');
                        }}
                        label="Are totally green and stuff"
                        id="example-choice-5"
                        disabled={true}
                        checked={exampleState.type === 'checkbox' ? true : undefined}
                    />
                </React.Fragment>
            </div>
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
