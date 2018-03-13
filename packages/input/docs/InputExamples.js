import React from 'react';
import {Input} from '../../input/src';
import {CodeBlock} from '../../website/src/components/CodeBlock';

const InputExamples = () => (
    <React.Fragment>
        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="default" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Default</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="default">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Input label="First name" required />`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Input label="First name" required />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="placeholder" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Standard with placeholder</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="placeholder">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Input
    label="Last name"
    placeholder="Smith"
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Input
                    label="Last name"
                    placeholder="Smith"
                />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="error" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Standard with error</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="error">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Input
    errorMessage="Uh oh! Spaghettio"
    isInvalid={true}
    label="Middle name"
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Input
                    errorMessage="Uh oh! Spaghettio"
                    isInvalid={true}
                    label="Middle name"
                />
            </div>
        </div>
    </React.Fragment>
);

export {InputExamples};
