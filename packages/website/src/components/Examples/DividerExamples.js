import React from 'react';
import {Divider} from '@cmds/divider';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';

const DividerExamples = () => (
    <React.Fragment>
        <Spacing insideVerticalSize="base">
            Below this is a divider. The default size for a Divider is <code>2x-large</code>.
            <Divider />
            Above this is a divider.
        </Spacing>
        <CodeBlock>
{`<Divider />`}
        </CodeBlock>
    </React.Fragment>
);

export {DividerExamples};
