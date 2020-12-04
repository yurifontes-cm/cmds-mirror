import React, {Component} from 'react';
import {Button} from '@cmds/button';
import {Progress} from '../src';
import {staticExamples} from './StaticExamples';

const InteractiveExample = ({controlState: exampleState}) => {
    return (
        <Progress
            actionSlot={
                exampleState.hasActionSlot && <Button id="cancel" appearance="link-secondary">Cancel</Button>
            }
            descriptionSlot={exampleState.hasDescriptionSlot && `You have completed 3 of 6 actions`}
            percentSlot={exampleState.hasPercentSlot && `3/6`}
            percent={50}
            {...{
                color: exampleState.color,
                appearance: exampleState.appearance,
            }}
        />
)
}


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
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        color: 'green',
        appearance: 'line',
        hasDescriptionSlot: true,
        hasPercentSlot: true,
        hasActionSlot: true,
    }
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
