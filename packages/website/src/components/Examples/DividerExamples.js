import React from 'react';
import {Divider} from '@cmds/divider';
import {CodeBlockExample} from '~components/CodeBlock';

const DividerExamples = () => (
    <React.Fragment>
        <CodeBlockExample
            codeString={`<Divider />`}
            id="divider-default"
            title="Default"
        >
            Below this is a divider
            <Divider />
            Above this is a divider
        </CodeBlockExample>
    </React.Fragment>
);

export {DividerExamples};
