import React from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';

import {Steps} from '@cmds/steps';
import {Spacing} from '@cmds/spacing';
import {Tabs, Tab} from '@cmds/tabs';

interface ComponentProps {
    [key: string]: any;
}

const StepsExamplePreview = ({componentProps}: ComponentProps) => {
    const {composition, numberSteps} = componentProps;
    return (
        <React.Fragment>
            <Steps
                step={1}
                title="Your domain"
                status={composition === 'in-progress' ? 'completed' : composition}
                {...componentProps}
            >
                <div>@ripcurl.com.au</div>
            </Steps>
            <Steps
                step={2}
                title="DNS settings"
                status={composition === 'in-progress' ? 'active' : composition}
                {...componentProps}
            >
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
            <Steps
                step={3}
                title="Confirmation"
                status={composition === 'in-progress' ? 'inactive' : composition}
                {...componentProps}
            >
                <p>Your account has been confirmed.</p>
            </Steps>
            {numberSteps === 'many' && (
                <React.Fragment>
                    <Steps
                        step={4}
                        title="UI Services"
                        status={composition === 'in-progress' ? 'inactive' : composition}
                        {...componentProps}
                    >
                        <p>Ryan, Chris and Georgie are in UI Services.</p>
                    </Steps>
                    <Steps
                        step={5}
                        title="Campaign Monitor Design System"
                        status={composition === 'in-progress' ? 'inactive' : composition}
                        {...componentProps}
                    >
                        <Spacing outsideSize="base">
                            <p>You’re looking at it!</p>
                        </Spacing>
                        <p>CMDS is maintained by the UI Services team but has been contributed to by other engineers, so we welcome your suggestions and input. 💬 Get in touch with us in the <strong>#ui-cm</strong> Slack channel. Our aim is to help teams become more self-sufficient with the help of CMDS.</p>
                    </Steps>
                    <Steps
                        step={6}
                        title="You’re finished"
                        status={composition === 'in-progress' ? 'inactive' : composition}
                        {...componentProps}
                    />
                </React.Fragment>
            )}
        </React.Fragment>
    );
}

const StepsExamples = () => (
    <InteractiveExample
        id="steps"
        defaultProps={
            {
                composition: 'in-progress',
                numberSteps: 'multiple',
            }
        }
        attributesData={
            {
                'Composition': [
                    {
                        type: 'choice',
                        propName: 'composition',
                        value: 'completed',
                        displayName: 'Fully completed',
                    },
                    {
                        type: 'choice',
                        propName: 'composition',
                        value: 'in-progress',
                        displayName: 'In progress',
                    },
                    {
                        type: 'choice',
                        propName: 'composition',
                        value: 'inactive',
                        displayName: 'All inactive',
                    }
                ],
                'Number of steps': [
                    {
                        type: 'choice',
                        propName: 'numberSteps',
                        value: 'multiple',
                        displayName: 'Multiple',
                    },
                    {
                        type: 'choice',
                        propName: 'numberSteps',
                        value: 'many',
                        displayName: 'Many',
                    },
                ]
            }
        }
        component={(componentProps) => <StepsExamplePreview {...componentProps} />}
        code={`<Steps step={1} status="completed" title="Your domain">
    <div>@ripcurl.com.au</div>
</Steps>
<Steps step={2} status="active" title="DNS settings">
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
<Steps step={3} status="inactive" title="Confirmation" />
<Steps step={4} status="inactive" title="I am a title">
    <p>
        Maecenas faucibus mollis interdum. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
        Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Morbi leo risus, porta ac
        consectetur ac, vestibulum at eros. Nullam quis risus eget urna mollis ornare vel eu leo. Integer
        posuere erat a ante venenatis dapibus posuere velit aliquet.
    </p>
</Steps>`}
    />
);

export {StepsExamples};
