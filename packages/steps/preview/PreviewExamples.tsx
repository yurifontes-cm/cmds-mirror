import React, {Component} from 'react';
import {Tabs, Tab} from '@cmds/tabs';
import {Spacing} from '@cmds/spacing';
import {Steps} from '../src/Steps';

const StepsComponent = () => (
    <div>
        <Steps step={1} status="completed" title="Your domain">
            <div>@ripcurl.com.au</div>
        </Steps>
        <Steps step={2} status="completed" title="DNS settings">
            <Spacing outsideSize="large">
                <p>You (or someone else) will need access to your domain's DNS host to complete this.</p>
            </Spacing>
            <Tabs label="Label for tab group">
                <Tab id="tab-id-1" title="Instructions">
                    <p>Sed posuere consectetur est at lobortis.</p>
                </Tab>
                <Tab id="tab-id-2" title="Share instructions">
                    <p>
                        Donec ullamcorper nulla non metus auctor fringilla. Integer posuere erat a ante venenatis
                        dapibus posuere velit aliquet.
                    </p>
                </Tab>
                <Tab id="tab-id-3" title="Use existing details">
                    <p>Morbi leo risus, porta ac consectetur ac, vestibulum at eros.</p>
                    <p>Vestibulum id ligula porta felis euismod semper.</p>
                </Tab>
            </Tabs>
        </Steps>
        <Steps step={3} status="completed" title="Confirmation" />
        <Steps step={4} status="completed" title="This is title">
            <p>
                Maecenas faucibus mollis interdum. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Vivamus
                sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Morbi leo risus, porta ac consectetur ac,
                vestibulum at eros. Nullam quis risus eget urna mollis ornare vel eu leo. Integer posuere erat a ante
                venenatis dapibus posuere velit aliquet.
            </p>
        </Steps>
        <Steps step={5} status="active" title="I am a title">
        </Steps>
        <Steps step={6} status="inactive" title="I am a title">
            <p>
                Maecenas faucibus mollis interdum. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Vivamus
                sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Morbi leo risus, porta ac consectetur ac,
                vestibulum at eros. Nullam quis risus eget urna mollis ornare vel eu leo. Integer posuere erat a ante
                venenatis dapibus posuere velit aliquet.
            </p>
        </Steps>
        <Steps step={7} status="inactive" title="I am a title">
            <p>
                Maecenas faucibus mollis interdum. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Vivamus
                sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Morbi leo risus, porta ac consectetur ac,
                vestibulum at eros. Nullam quis risus eget urna mollis ornare vel eu leo. Integer posuere erat a ante
                venenatis dapibus posuere velit aliquet.
            </p>
        </Steps>
    </div>
);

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
    {
        name: 'Default',
        component: StepsComponent,
    },
];

export {examples};
