import React from 'react';
import { NotificationInbox } from '@cmds/notification-inbox';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';

const NotificationInboxExamples = () => (
    <React.Fragment>
        <Spacing childrenSize="base">
            <NotificationInbox />
            <p className="doc-small-text">Default example</p>
        </Spacing>
        <CodeBlock>
            {`<NotificationInbox />`}
        </CodeBlock>
    </React.Fragment>
);

export { NotificationInboxExamples };
