import React from 'react';
import {Toast} from '@cmds/toast';
import {Spacing} from '@cmds/spacing';
import {CodeBlock, CodeBlockExample} from '~components/CodeBlock';

const ToastExamples = () => (
    <React.Fragment>
        <Spacing type="inside-vertical">
            <Spacing type="children" size="large">
                <div className="cmds-grid">
                    <div className="cmds-grid-6">
                        <Spacing type="children" size="small">
                            <Toast>
                                <h3 className="cmds-toast__heading">Journey off</h3>
                                <p>No new subscribers will enter the journey.</p>
                                <p>Existing subscribers will continue to move through the journey steps but no emails will be sent.</p>
                            </Toast>
                            <p className="doc-small-text">Notification (default)</p>
                        </Spacing>
                    </div>
                    <div className="cmds-grid-6">
                        <Spacing type="children" size="small">
                            <Toast appearance="suggestion">
                                <h3 className="cmds-toast__heading">Sign up forms</h3>
                                <p>Make it easy for <a href="#">people to join your list</a> from your site, Facebook, or your iPad.</p>
                            </Toast>
                            <p className="doc-small-text">Suggestion</p>
                        </Spacing>
                    </div>
                </div>
                <CodeBlock>
{`<Toast>
    <h3 className="cmds-toast__heading">Toast heading</h3>
    <p>Toast text</p>
</Toast>

<Toast appearance="suggestion">
    <h3 className="cmds-toast__heading">Toast heading</h3>
    <p>Toast text</p>
</Toast>`}
            </CodeBlock>
            </Spacing>
        </Spacing>
    </React.Fragment>
);

export {ToastExamples};
