import React from 'react';
import {Lozenge} from '@cmds/lozenge';
import {Spacing} from '@cmds/spacing';
import {Codeblock} from '@cmds/codeblock';

const LozengeExamples = () => (
    <React.Fragment>
        <Spacing childrenSize="large">
            <Spacing childrenSize="base">
                <h3 className="doc-h3">Default</h3>
                <Lozenge>Developer</Lozenge>
                <Codeblock>
{`<Lozenge>Developer</Lozenge>`}
                </Codeblock>
            </Spacing>
            <Spacing childrenSize="base">
                <h3 className="doc-h3">Dark appearance</h3>
                <Lozenge appearance="dark">New tier</Lozenge>
                <Codeblock>
{`<Lozenge appearance="dark">Developer</Lozenge>`}
                </Codeblock>
            </Spacing>
        </Spacing>
    </React.Fragment>
);

export {LozengeExamples};
