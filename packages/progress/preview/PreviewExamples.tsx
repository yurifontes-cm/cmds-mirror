import React, {Component} from 'react';
import {Button} from '@cmds/button';
import {Progress} from '../src';
import {staticExamples} from './StaticExamples';

const InteractiveExample = ({controlState: exampleState}) => {
    const {hasCustomTheme} = exampleState;

    const theme = hasCustomTheme
        ? {
              trackColor: 'peachpuff',
              backgroundColor: 'black',
              strokeWidth: '2px',
              borderRadius: '10px',
          }
        : undefined;

    return (
        <Progress
            ariaLabel="Example progress"
            actionSlot={
                exampleState.hasActionSlot && (
                    <Button id="cancel" appearance="link-secondary">
                        Cancel
                    </Button>
                )
            }
            descriptionSlot={exampleState.hasDescriptionSlot && `You have completed 3 of 6 actions`}
            percentSlot={exampleState.hasPercentSlot && `3/6`}
            percent={50}
            theme={theme}
            {...{
                color: exampleState.color,
                appearance: exampleState.appearance,
                speed: exampleState.speed,
            }}
        />
    );
};

const controls = [
    {
        name: 'Appearance',
        id: 'appearance',
        type: 'union',
        values: [
            {
                name: 'Line',
                id: 'line',
            },
            {
                name: 'Line top (appears top of page)',
                id: 'line-top',
            },
        ],
    },
    {
        name: 'Color',
        id: 'color',
        type: 'union',
        values: [
            {
                name: 'Green',
                id: 'green',
            },
            {
                name: 'Yellow',
                id: 'yellow',
            },
        ],
    },
    {
        name: 'Speed',
        id: 'speed',
        type: 'union',
        values: [
            {
                name: 'Slow',
                id: 'slow',
            },
            {
                name: 'Base',
                id: 'base',
            },
            {
                name: 'Fast',
                id: 'fast',
            },
            {
                name: 'Instant',
                id: 'instant',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Has description slot',
                id: 'hasDescriptionSlot',
            },
            {
                name: 'Has percent slot',
                id: 'hasPercentSlot',
            },
            {
                name: 'Has action slot',
                id: 'hasActionSlot',
            },
            {
                name: 'Custom theme',
                id: 'hasCustomTheme',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        hasCustomTheme: false,
        color: 'green',
        speed: 'base',
        appearance: 'line',
        hasDescriptionSlot: true,
        hasPercentSlot: true,
        hasActionSlot: true,
    },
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
