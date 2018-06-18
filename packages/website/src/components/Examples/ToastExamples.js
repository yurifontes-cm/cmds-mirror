import React from 'react';
import {Toast} from '@cmds/toast';
import {CodeBlock} from '~components/CodeBlock';

const ToastExamples = () => (
    <React.Fragment>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="default"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Standard</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="default">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Toast>
    <h3 className="cmds-toast__heading">Journey off</h3>
    <p>No new subscribers will enter the journey.</p>
    <p>Existing subscribers will continue to move through the journey steps but no emails will be sent.</p>
</Toast>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc doc--no-style">
                <Toast>
                    <h3 className="cmds-toast__heading">Journey off</h3>
                    <p>No new subscribers will enter the journey.</p>
                    <p>Existing subscribers will continue to move through the journey steps but no emails will be sent.</p>
                </Toast>
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="default"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Suggestion</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="default">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Toast appearance="suggestion">
    <h3 className="cmds-toast__heading">Sign up forms</h3>
    <p>Make it easy for <a href="#">people to join your list</a> from your site, Facebook, or your iPad.</p>
</Toast>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc doc--no-style">
                <Toast appearance="suggestion">
                    <h3 className="cmds-toast__heading">Sign up forms</h3>
                    <p>Make it easy for <a href="#">people to join your list</a> from your site, Facebook, or your iPad.</p>
                </Toast>
            </div>
        </div>
    </React.Fragment>
);

export {ToastExamples};
