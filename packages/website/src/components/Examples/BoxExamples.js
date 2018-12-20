import React from 'react';
import {Box} from '@cmds/box';
import {Button} from '@cmds/button';
import {CodeBlockExample} from '~components/CodeBlock';

const BoxExamples = () => (
    <React.Fragment>
        <CodeBlockExample
            codeString={`<Box
    className="cmds-spacing--inner-x-large cmds-spacing--outer-large cmds-spacing--auto"
>
    <h2 className="cmds-heading-sub-title">Verify your email address sydney@campaignmonitor.com</h2>
    <p>To complete the sign-up process, click the link in the email we sent you.</p>
</Box>`}
            id="box-default"
            title="Default"
        >
            <Box
                className="cmds-spacing--inner-x-large cmds-spacing--outer-large cmds-spacing--auto"
            >
                <h2 className="cmds-heading-sub-title">Verify your email address sydney@campaignmonitor.com</h2>
                <p>To complete the sign-up process, click the link in the email we sent you.</p>
            </Box>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Box
    appearance="dark"
    className="cmds-spacing--inner-x-large cmds-spacing--outer-large cmds-spacing--auto"
>
    <h2 className="cmds-heading-sub-title">Send your first email</h2>
    <p>Try our drag-and-drop email builder, and send an email up to 5 people for free.</p>
    <Button appearance="primary">Create campaign</Button>
</Box>`}
            id="box-dark"
            title="Dark"
        >
            <Box
                appearance="dark"
                className="cmds-spacing--inner-x-large cmds-spacing--outer-large cmds-spacing--auto"
            >
                <h2 className="cmds-heading-sub-title">Send your first email</h2>
                <p>Try our drag-and-drop email builder, and send an email up to 5 people for free.</p>
                <Button appearance="primary">Create campaign</Button>
            </Box>
        </CodeBlockExample>
    </React.Fragment>
);

export {BoxExamples};
