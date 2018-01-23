import React from 'react';
import {Box} from '../../box/src';
import {Button} from '../../button/src';

const BoxExamples = () => (
    <div>
        <h2>Default (light) box</h2>
        <Box
            className="cmds-spacing--inner-x-large cmds-spacing--outer-large"
        >
            <h2>Verify your email address sydney@campaignmonitor.com</h2>
            <p>To complete the sign-up process, click the link in the email we sent you.</p>
        </Box>
        <h2>Dark box</h2>
        <Box
            appearance="dark"
            className="cmds-spacing--inner-x-large cmds-spacing--outer-large"
        >
            <h2>Send your first email</h2>
            <p>Try our drag-and-drop email builder, and send an email up to 5 people for free.</p>
            <Button appearance="primary">Create campaign</Button>
        </Box>
    </div>
);

export {BoxExamples};
