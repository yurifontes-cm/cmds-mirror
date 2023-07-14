import React, {useState, useEffect} from 'react';

import {Checkbox} from '../src';
import './Preview.css';

const controls = [
    {
        name: 'Size',
        id: 'size',
        type: 'select',
        values: [
            {
                name: '20',
                id: '20',
            },
            {
                name: '16',
                id: '16',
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
        size: '16',
        isHorizontal: false,
    },
};

const InteractiveExample = ({controlState: exampleState}) => {
    const [checkedItems, setCheckedItems] = useState([]);

    const isChecked = (id: string) => {
        return checkedItems.includes(id);
    };

    const toggleChecked = (id: string) => {
        const hasChecked = checkedItems.includes(id);

        return hasChecked
            ? setCheckedItems(checkedItems.filter((item) => item !== id))
            : setCheckedItems(checkedItems.concat(id));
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

    const {size} = exampleState;

    console.log('checked items: ', checkedItems);

    return (
        <div className={exampleState.hasTheme && 'c-preview-checkbox-theme'}>
            <div style={parentStyles}>
               <React.Fragment>
                    <Checkbox
                        size={size}
                        checked={isChecked('1')}
                        onChange={() => {
                            toggleChecked('1');
                        }}
                        name="edibles"
                        label="Apples"
                        id="example-choice-1"
                    />
                    <Checkbox
                        size={size}
                        checked={isChecked('2')}
                        onChange={() => {
                            toggleChecked('2');
                        }}
                        name="edibles"
                        label="Pears are a delicious sources of vitamins"
                        id="example-choice-2"
                    />
                    <Checkbox
                        size={size}
                        checked={isChecked('3')}
                        onChange={() => {
                            toggleChecked('3');
                        }}
                        name="edibles"
                        label="Bananas"
                        id="example-choice-3"
                    />
                    <Checkbox
                        size={size}
                        checked={isChecked('4')}
                        onChange={() => {
                            toggleChecked('4');
                        }}
                        name="edibles"
                        label="Are green and stuff"
                        id="example-choice-4"
                        disabled={true}
                    />
                    <Checkbox
                        size={size}
                        name="edibles"
                        label="Are totally green and stuff"
                        onChange={()=>{}}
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
