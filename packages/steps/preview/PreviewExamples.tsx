import React, {Component} from 'react';
import {Tabs, Tab} from '@cmds/tabs';
import {Spacing} from '@cmds/spacing';
import {Steps} from '../src/Steps';

const InteractiveExample = ({controlState: exampleState}) => {

    const statusConfig: {[key: string]: any} = {
        completed: {
            step1: 'completed',
            step2: 'completed',
            step3: 'completed',
        },
        progress: {
            step1: 'completed',
            step2: 'active',
            step3: 'inactive',
        },
        inactive: {
            step1: 'inactive',
            step2: 'inactive',
            step3: 'inactive',
        },
    };

    const statusSetup = statusConfig[exampleState.composition];

    return (
        <div style={{width: '100%'}}>
            <Steps step={1} status={statusSetup.step1} title="Your domain">
                <div>@ripcurl.com.au</div>
            </Steps>
            <Steps step={2} status={statusSetup.step2} title="DNS settings">
                <p>
                    You (or someone else) will need access to your domain's DNS host to complete
                    this.
                </p>
            </Steps>
            <Steps step={3} status={statusSetup.step3} title="Confirmation" />
            <Steps step={4} status="inactive" title="The end" />
            <Steps step={5} status="inactive" title="Not ready!">
                this is gonna be, gonna be
            </Steps>
        </div>
    )
}

const controls = [
    {
        name: 'Composition',
        id: 'composition',
        type: 'union',
        values: [
            {
                name: 'Fully completed',
                id: 'completed',
            },
            {
                name: 'In progress',
                id: 'progress',
            },
            {
                name: 'All inactive',
                id: 'inactive',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        composition: 'progress',
    }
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
