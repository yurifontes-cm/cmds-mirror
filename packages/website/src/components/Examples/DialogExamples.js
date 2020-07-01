import React from 'react';
import { Dialog } from '@cmds/dialog';
import {Spacing} from '@cmds/spacing';
import {Codeblock} from '@cmds/codeblock';

const DialogExamples = () => (
    <React.Fragment>
        <Spacing childrenSize="base">
            <h3 className="doc-h3">Default example</h3>
            <Dialog />
            <Codeblock>
                {`<Dialog />`}
            </Codeblock>
        </Spacing>
    </React.Fragment>
);

export { DialogExamples };
