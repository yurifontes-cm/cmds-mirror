import React from 'react';
import {Divider} from '../src/Divider';
import {CodeBlock} from '../../website/src/components/CodeBlock';

const DividerExamples = () => (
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
                        {`<Divider />`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc doc--no-style">
                Below this is a divider
                <Divider />
                Above this is a divider
            </div>
        </div>
    </React.Fragment>
);

export {DividerExamples};
