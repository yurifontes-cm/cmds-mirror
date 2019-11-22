import React from 'react';
import {Steps} from '@cmds/steps';
import {Spacing} from '@cmds/spacing';
import {Tabs, Tab} from '@cmds/tabs';
import {CodeBlock} from '~components/CodeBlock';

const StepsExamples = () => (
    <React.Fragment>
        <Spacing>
            <Steps step={1} status="completed" title="Your domain">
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
            <Steps step={4} status="inactive">
                <p>It has no title</p>
            </Steps>
            <Steps step={5} status="inactive" title="I am a title">
                <p>
                    Maecenas faucibus mollis interdum. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
                    Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Morbi leo risus, porta ac
                    consectetur ac, vestibulum at eros. Nullam quis risus eget urna mollis ornare vel eu leo. Integer
                    posuere erat a ante venenatis dapibus posuere velit aliquet.
                </p>
            </Steps>
        </Spacing>
        <CodeBlock>{`<Steps step={1} status="completed" title="Your domain">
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
<Steps step={4} status="inactive">
    <p>It has no title</p>
</Steps>
<Steps step={5} status="inactive" title="I am a title">
    <p>
        Maecenas faucibus mollis interdum. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
        Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Morbi leo risus, porta ac
        consectetur ac, vestibulum at eros. Nullam quis risus eget urna mollis ornare vel eu leo. Integer
        posuere erat a ante venenatis dapibus posuere velit aliquet.
    </p>
</Steps>`}</CodeBlock>
    </React.Fragment>
);

export {StepsExamples};
