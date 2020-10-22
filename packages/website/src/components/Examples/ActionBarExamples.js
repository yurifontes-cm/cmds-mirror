import React from 'react';
import { ActionBar } from '@cmds/action-bar';
import {Spacing} from '@cmds/spacing';
import {Codeblock} from '@cmds/codeblock';

const ActionBarExamples = () => (
    <React.Fragment>
        <Spacing childrenSize="base">
            <h3 className="doc-h3">Default example</h3>
            <ActionBar />
            <Codeblock>
                {`<ActionBar />`}
            </Codeblock>
        </Spacing>
    </React.Fragment>
);

export { ActionBarExamples };
