import React from 'react';
import { Meter } from '@cmds/meter';
import {Spacing} from '@cmds/spacing';
import {Codeblock} from '@cmds/codeblock';

const MeterExamples = () => (
    <React.Fragment>
        <Spacing childrenSize="base">
            <h3 className="doc-h3">Default example</h3>
            <Meter />
            <Codeblock>
                {`<Meter />`}
            </Codeblock>
        </Spacing>
    </React.Fragment>
);

export { MeterExamples };
