import React from 'react';
import { Datepicker } from '@cmds/datepicker';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';

const DatepickerExamples = () => (
    <React.Fragment>
        <Spacing childrenSize="base">
            <Datepicker />
            <p className="doc-small-text">Default example</p>
        </Spacing>
        <CodeBlock>
            {`<Datepicker />`}
        </CodeBlock>
    </React.Fragment>
);

export { DatepickerExamples };
