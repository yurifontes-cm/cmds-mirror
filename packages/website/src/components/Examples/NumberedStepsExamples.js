import React from 'react';
import { NumberedSteps } from '@cmds/numbered-steps';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';

const NumberedStepsExamples = () => (
    <React.Fragment>
        <Spacing childrenSize="base">
            <NumberedSteps />
            <p className="doc-small-text">Default example</p>
        </Spacing>
        <CodeBlock>
            {`<NumberedSteps />`}
        </CodeBlock>
    </React.Fragment>
);

export { NumberedStepsExamples };
