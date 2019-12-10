import React from 'react';
import { Datepicker } from '@cmds/datepicker';
import {Spacing} from '@cmds/spacing';
import {Codeblock} from '@cmds/codeblock';

const DatepickerExamples = () => (
    <React.Fragment>
        <Spacing childrenSize="base">
            <Datepicker />
            <p className="doc-small-text">Default example</p>
        </Spacing>
        <Codeblock>
            {`<Datepicker />`}
        </Codeblock>
    </React.Fragment>
);

export { DatepickerExamples };
