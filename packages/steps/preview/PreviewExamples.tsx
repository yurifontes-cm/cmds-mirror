import React, {Component} from 'react';
import {Tabs, Tab} from '@cmds/tabs';
import {Box} from '@cmds/box';
import {Spacing} from '@cmds/spacing';
import {Input} from '@cmds/input';
import {Steps} from '../src/Steps';

const InteractiveExample = ({controlState: exampleState}) => {
    const statusConfig: {[key: string]: any} = {
        completed: {
            step1: 'completed',
            step2: 'completed',
            step3: 'completed',
            step4: 'completed',
            step5: 'completed',
        },
        progress: {
            step1: 'completed',
            step2: 'active',
            step3: 'inactive',
            step4: 'inactive',
            step5: 'inactive',
        },
        inactive: {
            step1: 'inactive',
            step2: 'inactive',
            step3: 'inactive',
            step4: 'inactive',
            step5: 'inactive',
        },
    };

    const statusSetup = statusConfig[exampleState.composition];

    const {spacing} = exampleState;

    console.log({exampleState});

    return (
        <div style={{width: '100%'}}>
            <Steps
                theme={exampleState.theme}
                spacing={spacing}
                step={1}
                status={statusSetup.step1}
                title={
                    <div style={{display: 'flex'}}>
                        <div>Your domain</div>
                        <button
                            style={{marginLeft: '16px', fontWeight: 'normal', textDecoration: 'underline'}}
                            onClick={() => console.log('Change clicked')}>
                            Change
                        </button>
                    </div>
                }>
                <div>@ripcurl.com.au</div>
            </Steps>
            <Steps theme={exampleState.theme} spacing={spacing} step={2} status={statusSetup.step2} title="DNS settings">
                <Spacing bottom="base">
                    You (or someone else) will need access to your domain's DNS host to complete this.
                </Spacing>
                <div>
                    <Box spacing="medium">
                        <Spacing bottom="base">
                            <h2 className="cmds-typography-subtitle">
                                <em>No menu no taco 🌮</em> is ready to send to 82,675 recipients
                            </h2>
                        </Spacing>
                        <Input
                            id="send-notify"
                            label="Notify this email address"
                            placeholder="fry@planetexpress.co"
                            description="Will be sent when the campaign finishes sending. Use commas for multiple email addresses."
                            onChange={(event) => {
                                console.log('event:', event.currentTarget.value);
                            }}
                            onBlur={(event) => {
                                console.log('event:', event.currentTarget.value);
                            }}
                        />
                    </Box>
                </div>
            </Steps>
            <Steps theme={exampleState.theme} spacing={spacing} step={3} status={statusSetup.step3} title="Confirmation" />
            <Steps theme={exampleState.theme} spacing={spacing} step={4} status={statusSetup.step4} title="The end" />
            <Steps theme={exampleState.theme} spacing={spacing} step={5} status={statusSetup.step5} title="Not ready!">
                this is gonna be, gonna be
            </Steps>
        </div>
    );
};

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
    {
        name: 'Spacing',
        id: 'spacing',
        type: 'union',
        values: [
            {
                name: 'None',
                id: 'none',
            },
            {
                name: 'Tiny' ,
                id: 'tiny',
            },
            {
                name: 'Small' ,
                id: 'small',
            },
            {
                name: 'Base' ,
                id: 'base',
            },
            {
                name: 'Medium' ,
                id: 'medium',
            },
            {
                name: 'Large (default)' ,
                id: 'large',
            },
            {
                name: 'X-Large' ,
                id: 'x-large',
            },
            {
                name: 'XX-Large' ,
                id: 'xx-large',
            },
        ],
    },
    {
        name: 'Theme',
        id: 'theme',
        type: 'union',
        values: [
            {
                name: 'Light (default)',
                id: 'light',
            },
            {
                name: 'Dark',
                id: 'dark',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        composition: 'progress',
        spacing: 'large',
        theme: 'light',
    },
};

const examples = [
    {
        name: 'Interactive',
        component: InteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
];

export {examples};
