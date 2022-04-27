import React, {Component, useState} from 'react';
import {Toggle} from '../src/toggle';

const controls = [
    {
        name: 'Type',
        id: 'type',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'type-default',
            },
            {
                name: '5s delay after click',
                id: 'type-delay',
            },
        ],
    },
    {
        name: 'Appearance',
        id: 'appearance',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'default',
            },
            {
                name: 'Slider',
                id: 'slider',
            },
        ],
    },
    {
        name: 'Orientation',
        id: 'orientation',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'orientation-default',
            },
            {
                name: 'Reversed',
                id: 'reversed',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'Attributes',
        type: 'options',
        values: [
            {
                name: 'Hide label',
                id: 'hideLabel',
            },
            {
                name: 'Disabled',
                id: 'isDisabled',
            },
        ],
    },
    {
        name: 'Wrapper width',
        id: 'wrapperWidth',
        type: 'input',
    },
];

const controlSetup = {
    controls,
    defaultState: {
        type: 'type-default',
        hideLabel: false,
        isDisabled: false,
        appearance: 'default',
        orientation: 'orientation-default',
    },
}

const InteractiveExample = ({controlState: exampleState}) => {

    const [toggleState, setToggleState] = useState(false);

    const toggleDelayState = () => {
        console.log('toggle state!');
        setToggleState(!toggleState);
    }

    const handleDelayClick = (event: React.FormEvent<HTMLInputElement>) => {
        event.preventDefault();
        setTimeout(toggleDelayState, 5000);
    };

    const showToggle = {
        'type-default':
            <Toggle
                {...{
                    hideLabel: exampleState.hideLabel,
                    disabled: exampleState.isDisabled,
                    appearance: exampleState.appearance,
                    ...exampleState,
                }}
                orientation={exampleState.orientation === 'orientation-default' ? 'default' : exampleState.orientation}
                id="example-toggle"
                name="email-notifications"
                label="Email notifications for updates"
                onClick={(event) => {
                    setToggleState(!toggleState)
                }}
                onChange={(event) => {
                    console.log('Toggle clicked', event.currentTarget.checked);
                    setToggleState(event.currentTarget.checked);
                }}
                checked={toggleState}
            />,
        'type-delay':
            <Toggle
                {...{
                    hideLabel: exampleState.hideLabel,
                    disabled: exampleState.isDisabled,
                    appearance: exampleState.appearance,
                    ...exampleState,
                }}
                orientation={exampleState.orientation === 'orientation-default' ? 'default' : exampleState.orientation}
                id="example-toggle"
                name="email-notifications"
                label="Email notifications for updates"
                onClick={handleDelayClick}
                onChange={() => {}}
                checked={toggleState}
            />,
    }

    const getWrapperStyle = (exampleState.wrapperWidth !== undefined || exampleState.wrapperWidth !== '') ? {width: exampleState.wrapperWidth} : {};

    return (
        <div style={getWrapperStyle}>
            {showToggle[exampleState.type]}
        </div>
    );
}


const examples = [
    {
        name: 'Interactive',
        component: InteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
];

export {examples};
