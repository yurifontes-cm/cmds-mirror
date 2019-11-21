import React from 'react';
import {Steps} from '@cmds/steps';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';

const StepsExamples = () => (
    <React.Fragment>
        <Spacing childrenSize="base">
            <Steps step={1} status="completed" title="Your domain">
                <div>@ripcurl.com.au</div>
            </Steps>
            <p className="doc-small-text">Default example</p>
        </Spacing>
        <CodeBlock>{`<Steps />`}</CodeBlock>
    </React.Fragment>
);

export {StepsExamples};
