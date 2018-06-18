import React from 'react';
import {Box} from '@cmds/box';
import {Button} from '@cmds/button';
import {CodeBlock} from '~components/CodeBlock';

const BoxExamples = () => (
    <React.Fragment>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="default"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Default (light) box</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="default">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Box
    className="cmds-spacing--inner-x-large cmds-spacing--outer-large cmds-spacing--auto"
>
    <h2 className="cmds-heading-sub-title">Verify your email address sydney@campaignmonitor.com</h2>
    <p>To complete the sign-up process, click the link in the email we sent you.</p>
</Box>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Box
                    className="cmds-spacing--inner-x-large cmds-spacing--outer-large cmds-spacing--auto"
                >
                    <h2 className="cmds-heading-sub-title">Verify your email address sydney@campaignmonitor.com</h2>
                    <p>To complete the sign-up process, click the link in the email we sent you.</p>
                </Box>
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="dark"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Dark box</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="dark">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Box
    appearance="dark"
    className="cmds-spacing--inner-x-large cmds-spacing--outer-large cmds-spacing--auto"
>
    <h2 className="cmds-heading-sub-title">Send your first email</h2>
    <p>Try our drag-and-drop email builder, and send an email up to 5 people for free.</p>
    <Button appearance="primary">Create campaign</Button>
</Box>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Box
                    appearance="dark"
                    className="cmds-spacing--inner-x-large cmds-spacing--outer-large cmds-spacing--auto"
                >
                    <h2 className="cmds-heading-sub-title">Send your first email</h2>
                    <p>Try our drag-and-drop email builder, and send an email up to 5 people for free.</p>
                    <Button appearance="primary">Create campaign</Button>
                </Box>
            </div>
        </div>
    </React.Fragment>
);

export {BoxExamples};
