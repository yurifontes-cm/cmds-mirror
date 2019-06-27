import React from 'react';
import {Divider} from '@cmds/divider';
import {CodeBlock} from '~components/CodeBlock';

const DividerExamples = () => (
    <React.Fragment>
        Below this is a divider. The default size for a Divider is <code>2x-large</code>.
        <Divider />
        Above this is a divider.
        <CodeBlock>
{`<Divider />`}
        </CodeBlock>
    </React.Fragment>
);

export {DividerExamples};
