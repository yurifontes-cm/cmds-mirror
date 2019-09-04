import React from 'react';
import {Lozenge} from '@cmds/lozenge';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';

const LozengeExamples = () => (
    <React.Fragment>
        <Spacing insideVerticalSize="small">
            <Spacing childrenSize="base">
                <Lozenge>Developer</Lozenge>
                <CodeBlock>
{`<Lozenge>Developer</Lozenge>`}
                </CodeBlock>
            </Spacing>
        </Spacing>
    </React.Fragment>
);

export {LozengeExamples};
