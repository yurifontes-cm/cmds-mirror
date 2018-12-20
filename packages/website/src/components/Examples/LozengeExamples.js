import React from 'react';
import {Lozenge} from '@cmds/lozenge';
import {CodeBlockExample} from '~components/CodeBlock';

const LozengeExamples = () => (
    <React.Fragment>
        <CodeBlockExample
            codeString={`<Lozenge>Developer</Lozenge>`}
            id="lozenge-default"
            title="Default"
        >
            <Lozenge>Developer</Lozenge>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-small cmds-grid--v-center">
    <div className="cmds-grid__item">
        <h2 className="cmds-heading-title">This is the history of CMDS</h2>
    </div>
    <div className="cmds-grid__item">
        <Lozenge>Editor</Lozenge>
    </div>
</div>`}
            id="lozenge-text"
            title="Alongside text"
        >
            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-small cmds-grid--v-center">
                <div className="cmds-grid__item">
                    <h2 className="cmds-heading-title">This is the history of CMDS</h2>
                </div>
                <div className="cmds-grid__item">
                    <Lozenge>Editor</Lozenge>
                </div>
            </div>
        </CodeBlockExample>
    </React.Fragment>
);

export {LozengeExamples};
