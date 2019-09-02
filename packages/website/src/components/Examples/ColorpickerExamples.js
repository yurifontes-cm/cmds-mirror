import React from 'react';
import { Colorpicker } from '@cmds/colorpicker';
import {CodeBlock} from '~components/CodeBlock';

const ColorpickerExamples = () => (
    <React.Fragment>
        <div className="c-example">
            <div className="c-example-content cmds-spacing--auto-large">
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
                                {`<Colorpicker />`}
                            </CodeBlock>
                        </div>
                    </div>
                    <div className="cmds-grid--doc doc--no-style">
                        <Colorpicker />
                    </div>
                </div>
            </div>
        </div>
    </React.Fragment>
);

export { ColorpickerExamples };
