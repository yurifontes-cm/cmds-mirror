import React from 'react';
import {Textarea} from '../src/Textarea';
import {CodeBlock} from '../../website/src/components/CodeBlock';

const TextareaExamples = () => (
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
                        {`<Textarea label="Describe your ideal component" />`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc doc--no-style">
                <Textarea />
            </div>
        </div>
    </React.Fragment>
);

export {TextareaExamples};
