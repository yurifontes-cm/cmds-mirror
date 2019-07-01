import React from 'react';
import {Box} from '@cmds/box';
import {Button} from '@cmds/button';
import {Spacing} from '@cmds/spacing';
import {CodeBlock, CodeBlockExample} from '~components/CodeBlock';

const BoxExamples = () => (
    <React.Fragment>
        <Spacing type="inside-vertical" size="small">
            <Spacing type="children" size="small">
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing type="children" size="small">
                            <Box
                                className="cmds-spacing--inner-x-large cmds-spacing--outer-large cmds-spacing--auto"
                            >
                                <h2 className="cmds-heading-sub-title">Verify your email address sydney@campaignmonitor.com</h2>
                                <p>To complete the sign-up process, click the link in the email we sent you.</p>
                            </Box>
                            <p className="doc-small-text" style={{textAlign: 'center'}}>Light (default)</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing type="children" size="small">
                            <Box
                                appearance="dark"
                                className="cmds-spacing--inner-x-large cmds-spacing--outer-large cmds-spacing--auto"
                            >
                                <h2 className="cmds-heading-sub-title">Send your first email</h2>
                                <p>Try our drag-and-drop email builder, and send an email up to 5 people for free.</p>
                                <Button appearance="primary">Create campaign</Button>
                            </Box>
                            <p className="doc-small-text" style={{textAlign: 'center'}}>Dark</p>
                        </Spacing>
                    </div>
                </div>
            <CodeBlock>
{`<Box
    className="cmds-spacing--inner-x-large cmds-spacing--outer-large cmds-spacing--auto"
>
    <h2 className="cmds-heading-sub-title">Verify your email address sydney@campaignmonitor.com</h2>
    <p>To complete the sign-up process, click the link in the email we sent you.</p>
</Box>

<Box
    appearance="dark"
    className="cmds-spacing--inner-x-large cmds-spacing--outer-large cmds-spacing--auto"
>
    <h2 className="cmds-heading-sub-title">Send your first email</h2>
    <p>Try our drag-and-drop email builder, and send an email up to 5 people for free.</p>
    <Button appearance="primary">Create campaign</Button>
</Box>`}
                </CodeBlock>
            </Spacing>
        </Spacing>
    </React.Fragment>
);

export {BoxExamples};
