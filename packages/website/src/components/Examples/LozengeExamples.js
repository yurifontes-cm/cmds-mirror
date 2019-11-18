import React from 'react';
import {Lozenge} from '@cmds/lozenge';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';

const LozengeExamples = () => (
    <React.Fragment>
        <Spacing childrenSize="large">
            <Spacing childrenSize="base">
                <h3 className="doc-h3">Default</h3>
                <Lozenge>Developer</Lozenge>
                <CodeBlock>
{`<Lozenge>Developer</Lozenge>`}
                </CodeBlock>
            </Spacing>
            <Spacing childrenSize="base">
                <h3 className="doc-h3">Dark appearance</h3>
                <Lozenge appearance="dark">New tier</Lozenge>
                <CodeBlock>
{`<Lozenge appearance="dark">Developer</Lozenge>`}
                </CodeBlock>
            </Spacing>
        </Spacing>
    </React.Fragment>
);

export {LozengeExamples};
