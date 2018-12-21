import React from 'react';
import {Toast} from '@cmds/toast';
import {CodeBlockExample} from '~components/CodeBlock';

const ToastExamples = () => (
    <React.Fragment>
        <CodeBlockExample
            codeString={`<Toast>
    <h3 className="cmds-toast__heading">Journey off</h3>
    <p>No new subscribers will enter the journey.</p>
    <p>Existing subscribers will continue to move through the journey steps but no emails will be sent.</p>
</Toast>`}
            id="toast-default"
            title="Default"
        >
            <Toast>
                <h3 className="cmds-toast__heading">Journey off</h3>
                <p>No new subscribers will enter the journey.</p>
                <p>Existing subscribers will continue to move through the journey steps but no emails will be sent.</p>
            </Toast>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Toast appearance="suggestion">
    <h3 className="cmds-toast__heading">Sign up forms</h3>
    <p>Make it easy for <a href="#">people to join your list</a> from your site, Facebook, or your iPad.</p>
</Toast>`}
            id="toast-suggestion"
            title="Suggestion"
        >
            <Toast appearance="suggestion">
                <h3 className="cmds-toast__heading">Sign up forms</h3>
                <p>Make it easy for <a href="#">people to join your list</a> from your site, Facebook, or your iPad.</p>
            </Toast>
        </CodeBlockExample>
    </React.Fragment>
);

export {ToastExamples};
