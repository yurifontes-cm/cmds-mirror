import React from 'react';
import { StatusBar } from '@cmds/status-bar';
import {Spacing} from '@cmds/spacing';
import {Codeblock} from '@cmds/codeblock';

const StatusBarExamples = () => (
    <React.Fragment>
        <Spacing childrenSize="base">
            <h3 className="doc-h3">Default example</h3>
            <StatusBar />
            <Codeblock>
                {`<StatusBar />`}
            </Codeblock>
        </Spacing>
    </React.Fragment>
);

export { StatusBarExamples };
