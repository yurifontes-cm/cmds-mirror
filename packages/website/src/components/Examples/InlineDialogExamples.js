import React from 'react';
import { InlineDialog } from '@cmds/inline-dialog';
import {Spacing} from '@cmds/spacing';
import {Codeblock} from '@cmds/codeblock';

const InlineDialogExamples = () => (
    <React.Fragment>
        <Spacing childrenSize="base">
            <h3 className="doc-h3">Default example</h3>
            <InlineDialog />
            <Codeblock>
                {`<InlineDialog />`}
            </Codeblock>
        </Spacing>
    </React.Fragment>
);

export { InlineDialogExamples };
