import React from 'react';
import {Spinner} from '../src/Spinner';
import {CodeBlock} from '../../website/src/components/CodeBlock';

const DefaultSpinner = () => (
    <div>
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
                        {`<Spinner align="center" />`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Spinner align="center" />
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="large" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Large</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="large">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Spinner align="center" size="large" />`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Spinner align="center" size="large" />
            </div>
        </div>
    </div>
);

export {DefaultSpinner};
